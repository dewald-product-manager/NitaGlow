package na.com.oribi.api;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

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
            BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
            OutputStream out = s.getOutputStream();
            reply(out, "220 test ready");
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
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    private static void reply(OutputStream out, String text) throws java.io.IOException {
        out.write((text + "\r\n").getBytes(StandardCharsets.UTF_8));
        out.flush();
    }
}
