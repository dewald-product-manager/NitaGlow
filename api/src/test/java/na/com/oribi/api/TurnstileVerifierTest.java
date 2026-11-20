package na.com.oribi.api;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.Set;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class TurnstileVerifierTest {

    private HttpServer server;

    @AfterEach
    void stop() {
        if (server != null) server.stop(0);
    }

    private TurnstileVerifier verifier(String response, AtomicReference<String> requestBody) throws Exception {
        if (server != null) server.stop(0);
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/siteverify", exchange -> {
            requestBody.set(new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8));
            byte[] body = response.getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(200, body.length);
            exchange.getResponseBody().write(body);
            exchange.close();
        });
        server.start();
        URI endpoint = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/siteverify");
        return new TurnstileVerifier("secret value", Set.of("https://www.oribi.com.na"), endpoint);
    }

    @Test
    void acceptsOnlySuccessfulTokensForAllowedHostAndAction() throws Exception {
        AtomicReference<String> requestBody = new AtomicReference<>();
        TurnstileVerifier verifier = verifier(
                "{\"success\":true,\"hostname\":\"www.oribi.com.na\",\"action\":\"enquiry\",\"error-codes\":[]}",
                requestBody);

        assertEquals(TurnstileVerifier.Result.VERIFIED, verifier.verify("token value", "192.0.2.1"));
        assertEquals("secret+value", requestBody.get().split("&")[0].substring("secret=".length()));
        assertEquals("token+value", requestBody.get().split("&")[1].substring("response=".length()));
    }

    @Test
    void rejectsFailedTokensAndUnexpectedHostsOrActions() throws Exception {
        AtomicReference<String> ignored = new AtomicReference<>();
        assertEquals(TurnstileVerifier.Result.REJECTED,
                verifier("{\"success\":false,\"error-codes\":[\"invalid-input-response\"]}", ignored).verify("token", null));
        assertEquals(TurnstileVerifier.Result.REJECTED,
                verifier("{\"success\":true,\"hostname\":\"evil.example\",\"action\":\"enquiry\"}", ignored).verify("token", null));
        assertEquals(TurnstileVerifier.Result.REJECTED,
                verifier("{\"success\":true,\"hostname\":\"www.oribi.com.na\",\"action\":\"login\"}", ignored).verify("token", null));
    }

    @Test
    void treatsMalformedResponsesAndMissingTokensAsUnverified() throws Exception {
        AtomicReference<String> ignored = new AtomicReference<>();
        TurnstileVerifier verifier = verifier("not json", ignored);
        assertEquals(TurnstileVerifier.Result.REJECTED, verifier.verify(" ", null));
        assertEquals(TurnstileVerifier.Result.UNAVAILABLE, verifier.verify("token", null));
    }
}
