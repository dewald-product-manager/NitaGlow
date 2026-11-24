package na.com.oribi.api;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;
import java.io.OutputStream;
import java.io.UncheckedIOException;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.KeyStore;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import javax.net.ssl.KeyManagerFactory;
import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLHandshakeException;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.TrustManagerFactory;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class MailerTest {

    private static Enquiry enquiry(String message) {
        return Enquiry.from(Map.of(
                "name", "Thandi Nel",
                "organisation", "Example Capital",
                "email", "thandi@example.com",
                "type", "Investor",
                "region", "Namibia",
                "message", message));
    }

    @Test
    void defaultsSendToTheAccountsInbox() {
        Config.Mail mail = Config.from(Map.of("SMTP_HOST", "smtp.example.com")).mail();
        assertEquals("accounts@oribi.com.na", mail.to());
        assertEquals(587, mail.port());
        assertEquals("starttls", mail.security());
        assertTrue(!Config.from(Map.of()).mail().enabled());
    }

    @Test
    void headersCannotBeInjected() {
        assertEquals("a@b.cominjected", Mailer.address("a@b.com\r\n<injected>"));
        assertTrue(!Mailer.encode("Name\r\nBcc: x@y.z").contains("\n"));
    }

    @Test
    void deliversToAFakeMailServer() throws Exception {
        List<String> received = new ArrayList<>();
        try (ServerSocket server = new ServerSocket(0)) {
            Thread smtp = Thread.ofVirtual().start(() -> serve(server, received));
            Config.Mail mail = Config.from(Map.of(
                    "SMTP_HOST", "127.0.0.1",
                    "SMTP_PORT", String.valueOf(server.getLocalPort()),
                    "SMTP_SECURITY", "none",
                    "SMTP_USER", "website@oribi.com.na",
                    "SMTP_PASSWORD", "secret")).mail();
            new Mailer(mail).send("ref-1", "2026-11-10T12:00:00Z", enquiry("First line\n.Starts with a dot"));
            smtp.join(5000);
        }
        String all = String.join("\n", received);
        assertTrue(all.contains("RCPT TO:<accounts@oribi.com.na>"), all);
        assertTrue(all.contains("MAIL FROM:<website@oribi.com.na>"), all);
        assertTrue(all.contains(Base64.getEncoder().encodeToString("secret".getBytes(StandardCharsets.UTF_8))), all);
        assertTrue(all.contains("Reply-To: "), all);
        assertTrue(all.contains("<thandi@example.com>"), all);
        String body = decodeBody(received);
        assertTrue(body.contains("Organisation: Example Capital"), body);
        assertTrue(body.contains(".Starts with a dot"), body);
    }

    @Test
    void tlsChecksTheServerHostnameBeforeSendingMail(@TempDir Path temp) throws Exception {
        Path store = temp.resolve("smtp.p12");
        String keytool = Path.of(System.getProperty("java.home"), "bin",
                System.getProperty("os.name").startsWith("Windows") ? "keytool.exe" : "keytool").toString();
        Process generator = new ProcessBuilder(keytool, "-genkeypair", "-alias", "server", "-keyalg", "RSA",
                "-validity", "1", "-dname", "CN=localhost", "-ext", "SAN=dns:localhost",
                "-storetype", "PKCS12", "-keystore", store.toString(), "-storepass", "changeit",
                "-keypass", "changeit", "-noprompt").redirectErrorStream(true).start();
        String output = new String(generator.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        assertEquals(0, generator.waitFor(), output);

        KeyStore keys = KeyStore.getInstance("PKCS12");
        try (var in = Files.newInputStream(store)) { keys.load(in, "changeit".toCharArray()); }
        KeyManagerFactory km = KeyManagerFactory.getInstance(KeyManagerFactory.getDefaultAlgorithm());
        km.init(keys, "changeit".toCharArray());
        TrustManagerFactory tm = TrustManagerFactory.getInstance(TrustManagerFactory.getDefaultAlgorithm());
        tm.init(keys);
        SSLContext serverContext = SSLContext.getInstance("TLS");
        serverContext.init(km.getKeyManagers(), null, null);
        SSLContext clientContext = SSLContext.getInstance("TLS");
        clientContext.init(null, tm.getTrustManagers(), null);

        SSLContext previous = SSLContext.getDefault();
        try {
            SSLContext.setDefault(clientContext);
            for (String mode : List.of("ssl", "starttls")) {
                checkTlsServer(serverContext, mode, "localhost", false);
                checkTlsServer(serverContext, mode, "127.0.0.1", true);
            }
        } finally {
            SSLContext.setDefault(previous);
        }
    }

    private static void checkTlsServer(SSLContext context, String mode, String host, boolean reject) throws Exception {
        List<String> received = new ArrayList<>();
        try (ServerSocket server = new ServerSocket(0); var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            server.setSoTimeout(5000);
            var smtp = executor.submit(() -> serveTls(server, context, mode, received, reject));
            Config.Mail mail = Config.from(Map.of("SMTP_HOST", host, "SMTP_PORT", String.valueOf(server.getLocalPort()),
                    "SMTP_SECURITY", mode)).mail();
            if (reject) {
                assertThrows(SSLHandshakeException.class,
                        () -> new Mailer(mail).send("ref", "2026-11-10T12:00:00Z", enquiry("Hello")));
            } else {
                new Mailer(mail).send("ref", "2026-11-10T12:00:00Z", enquiry("Hello"));
            }
            smtp.get(5, TimeUnit.SECONDS);
        }
        if (reject) assertTrue(received.stream().noneMatch(line -> line.startsWith("MAIL FROM:")));
        else assertTrue(received.stream().anyMatch(line -> line.startsWith("MAIL FROM:")));
    }

    private static void serveTls(ServerSocket server, SSLContext context, String mode, List<String> received, boolean reject) {
        try (Socket socket = server.accept()) {
            socket.setSoTimeout(5000);
            if ("starttls".equals(mode)) {
                BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream(), StandardCharsets.US_ASCII));
                OutputStream out = socket.getOutputStream();
                reply(out, "220 test ready");
                received.add(in.readLine());
                reply(out, "250 STARTTLS");
                received.add(in.readLine());
                reply(out, "220 begin TLS");
            }
            try (SSLSocket tls = (SSLSocket) context.getSocketFactory()
                    .createSocket(socket, "localhost", socket.getPort(), true)) {
                tls.setUseClientMode(false);
                tls.startHandshake();
                serveConnection(tls, received, "ssl".equals(mode));
            }
        } catch (IOException e) {
            if (!reject) throw new UncheckedIOException(e);
        }
    }

    private static String decodeBody(List<String> lines) {
        int start = lines.indexOf("") + 1;
        StringBuilder b64 = new StringBuilder();
        for (int i = start; i < lines.size(); i++) {
            String l = lines.get(i);
            if (l.equals(".") || l.startsWith("QUIT")) break;
            b64.append(l);
        }
        return new String(Base64.getMimeDecoder().decode(b64.toString()), StandardCharsets.UTF_8);
    }

    private static void serve(ServerSocket server, List<String> received) {
        try (Socket s = server.accept()) {
            serveConnection(s, received, true);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    private static void serveConnection(Socket s, List<String> received, boolean greeting) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
        OutputStream out = s.getOutputStream();
        if (greeting) reply(out, "220 test ready");
        boolean data = false;
        String line;
        while ((line = in.readLine()) != null) {
            received.add(line);
            if (data) {
                if (line.equals(".")) {
                    data = false;
                    reply(out, "250 queued");
                }
                continue;
            }
            if (line.startsWith("EHLO")) reply(out, "250-test\r\n250 AUTH LOGIN");
            else if (line.equals("AUTH LOGIN")) reply(out, "334 VXNlcm5hbWU6");
            else if (line.startsWith("MAIL") || line.startsWith("RCPT")) reply(out, "250 ok");
            else if (line.equals("DATA")) {
                data = true;
                reply(out, "354 go");
            } else if (line.equals("QUIT")) {
                reply(out, "221 bye");
                return;
            } else if (received.size() > 0 && received.get(received.size() - 2).equals("AUTH LOGIN")) reply(out, "334 UGFzc3dvcmQ6");
            else reply(out, "235 ok");
        }
    }

    private static void reply(OutputStream out, String text) throws java.io.IOException {
        out.write((text + "\r\n").getBytes(StandardCharsets.UTF_8));
        out.flush();
    }
}
