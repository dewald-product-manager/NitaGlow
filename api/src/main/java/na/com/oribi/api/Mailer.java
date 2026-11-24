package na.com.oribi.api;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Base64;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.SSLSocketFactory;

/**
 * Emails each enquiry to the Oribi inbox (accounts@oribi.com.na unless {@code MAIL_TO} says
 * otherwise). Plain SMTP with STARTTLS or SSL and AUTH LOGIN, using only the JDK.
 * Reply-To is set to the visitor, so answering the email answers the enquiry.
 */
final class Mailer {

    private static final Logger LOG = Logger.getLogger(Mailer.class.getName());
    private static final int TIMEOUT_MS = 15_000;

    private final Config.Mail mail;

    Mailer(Config.Mail mail) {
        this.mail = mail;
    }

    boolean enabled() {
        return mail != null && mail.enabled();
    }

    /** Sends in the background; the visitor never waits on the mail server. */
    void sendAsync(String id, String receivedAt, Enquiry enquiry) {
        if (!enabled()) return;
        Thread.ofVirtual().name("mail-" + id).start(() -> {
            for (int attempt = 1; attempt <= 3; attempt++) {
                try {
                    send(id, receivedAt, enquiry);
                    return;
                } catch (Exception e) {
                    LOG.log(Level.WARNING, "Email failed for enquiry " + id + " (attempt " + attempt + ")", e);
                }
                try {
                    Thread.sleep(2000L * attempt * attempt);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return;
                }
            }
            LOG.severe("Email gave up for enquiry " + id + "; it is still saved in the enquiry file.");
        });
    }

    void send(String id, String receivedAt, Enquiry enquiry) throws IOException {
        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(mail.host(), mail.port()), TIMEOUT_MS);
            socket.setSoTimeout(TIMEOUT_MS);
            Socket initial = "ssl".equals(mail.security()) ? secure(socket, mail.host(), mail.port()) : socket;
            try (Session s = new Session(initial)) {
                s.expect(220);
                s.ehlo();
                if ("starttls".equals(mail.security())) {
                    s.command("STARTTLS", 220);
                    s.upgrade(secure(socket, mail.host(), mail.port()));
                    s.ehlo();
                }
                if (mail.user() != null) {
                    s.command("AUTH LOGIN", 334);
                    s.command(b64(mail.user()), 334);
                    s.command(b64(mail.password() == null ? "" : mail.password()), 235);
                }
                s.command("MAIL FROM:<" + address(mail.from()) + ">", 250);
                s.command("RCPT TO:<" + address(recipient(enquiry)) + ">", 250, 251);
                s.command("DATA", 354);
                s.data(message(id, receivedAt, enquiry));
                s.expect(250);
                s.command("QUIT", 221);
            }
        }
    }

    private static SSLSocket secure(Socket socket, String host, int port) throws IOException {
        SSLSocket tls = (SSLSocket) ((SSLSocketFactory) SSLSocketFactory.getDefault())
                .createSocket(socket, host, port, true);
        try {
            tls.setSoTimeout(TIMEOUT_MS);
            var parameters = tls.getSSLParameters();
            parameters.setEndpointIdentificationAlgorithm("HTTPS");
            tls.setSSLParameters(parameters);
            tls.startHandshake();
            return tls;
        } catch (IOException | RuntimeException e) {
            try {
                tls.close();
            } catch (IOException closeError) {
                e.addSuppressed(closeError);
            }
            throw e;
        }
    }

    /** Buyers and off-takers go to sales; every other enquiry goes to the general inbox. */
    String recipient(Enquiry e) {
        return "Off-taker".equals(e.type()) ? mail.salesTo() : mail.to();
    }

    String message(String id, String receivedAt, Enquiry e) {
        String subject = "Website enquiry: " + e.name() + (e.organisation().isEmpty() ? "" : ", " + e.organisation());
        StringBuilder body = new StringBuilder();
        body.append(e.summary()).append("\n\n");
        for (Map.Entry<String, Object> f : e.toMap().entrySet()) {
            String v = String.valueOf(f.getValue());
            if (v.isEmpty() || "message".equals(f.getKey())) continue;
            body.append(label(f.getKey())).append(": ").append(v).append('\n');
        }
        if (!e.message().isEmpty()) body.append("\nMessage:\n").append(e.message()).append('\n');
        body.append("\nReference ").append(id).append(", received ").append(receivedAt).append('\n');

        String domain = mail.from().contains("@") ? mail.from().substring(mail.from().indexOf('@') + 1) : "oribi.com.na";
        StringBuilder m = new StringBuilder();
        m.append("Date: ").append(DateTimeFormatter.RFC_1123_DATE_TIME.format(ZonedDateTime.now())).append("\r\n");
        m.append("From: Oribi website <").append(address(mail.from())).append(">\r\n");
        m.append("To: <").append(address(recipient(e))).append(">\r\n");
        m.append("Reply-To: ").append(encode(e.name())).append(" <").append(address(e.email())).append(">\r\n");
        m.append("Subject: ").append(encode(subject)).append("\r\n");
        m.append("Message-ID: <").append(UUID.randomUUID()).append('@').append(domain).append(">\r\n");
        m.append("MIME-Version: 1.0\r\n");
        m.append("Content-Type: text/plain; charset=UTF-8\r\n");
        m.append("Content-Transfer-Encoding: base64\r\n\r\n");
        String encoded = Base64.getMimeEncoder(76, "\r\n".getBytes(StandardCharsets.US_ASCII))
                .encodeToString(body.toString().replace("\n", "\r\n").getBytes(StandardCharsets.UTF_8));
        m.append(encoded).append("\r\n");
        return m.toString();
    }

    private static String label(String key) {
        return switch (key) {
            case "type" -> "I am";
            case "region" -> "Interested in";
            case "size" -> "Indicative size";
            default -> key.substring(0, 1).toUpperCase(Locale.ROOT) + key.substring(1);
        };
    }

    /** Strips anything that could end a header or an address. */
    static String address(String v) {
        return v.replaceAll("[\\r\\n<>\"\\s,;]", "");
    }

    /** RFC 2047 encoded word, so names and subjects can carry any character safely. */
    static String encode(String v) {
        String clean = v.replaceAll("[\\r\\n]", " ");
        return "=?UTF-8?B?" + b64(clean) + "?=";
    }

    private static String b64(String v) {
        return Base64.getEncoder().encodeToString(v.getBytes(StandardCharsets.UTF_8));
    }

    /** One SMTP conversation. */
    private static final class Session implements AutoCloseable {
        private Socket socket;
        private BufferedReader in;
        private OutputStream out;

        Session(Socket socket) throws IOException {
            upgrade(socket);
        }

        void upgrade(Socket next) throws IOException {
            socket = next;
            in = new BufferedReader(new InputStreamReader(next.getInputStream(), StandardCharsets.US_ASCII));
            out = next.getOutputStream();
        }

        void ehlo() throws IOException {
            command("EHLO oribi.com.na", 250);
        }

        void command(String line, int... ok) throws IOException {
            out.write((line + "\r\n").getBytes(StandardCharsets.UTF_8));
            out.flush();
            expect(ok);
        }

        /** Sends the message body with dot-stuffing and the closing dot. */
        void data(String message) throws IOException {
            StringBuilder sb = new StringBuilder();
            for (String l : message.split("\r\n", -1)) {
                sb.append(l.startsWith(".") ? "." + l : l).append("\r\n");
            }
            sb.append(".\r\n");
            out.write(sb.toString().getBytes(StandardCharsets.UTF_8));
            out.flush();
        }

        void expect(int... ok) throws IOException {
            String line;
            int code;
            do {
                line = in.readLine();
                if (line == null || line.length() < 3) throw new IOException("Mail server closed the connection");
                code = Integer.parseInt(line.substring(0, 3));
            } while (line.length() > 3 && line.charAt(3) == '-');
            for (int c : ok) if (c == code) return;
            throw new IOException("Mail server replied: " + line);
        }

        @Override
        public void close() throws IOException {
            socket.close();
        }
    }
}
