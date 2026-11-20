package na.com.oribi.api;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.logging.Level;
import java.util.logging.Logger;

/** Verifies single-use Cloudflare Turnstile tokens before accepting enquiries. */
final class TurnstileVerifier {

    private static final Logger LOG = Logger.getLogger(TurnstileVerifier.class.getName());
    private static final URI SITEVERIFY = URI.create("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    private static final int MAX_RESPONSE_BYTES = 8 * 1024;

    enum Result {
        VERIFIED,
        REJECTED,
        UNAVAILABLE
    }

    private final String secret;
    private final Set<String> allowedHosts;
    private final URI verifyUri;
    private final HttpClient client;

    TurnstileVerifier(String secret, Set<String> allowedOrigins) {
        this(secret, allowedOrigins, SITEVERIFY);
    }

    TurnstileVerifier(String secret, Set<String> allowedOrigins, URI verifyUri) {
        this.secret = secret;
        this.allowedHosts = allowedOrigins.stream()
                .map(URI::create)
                .map(URI::getHost)
                .filter(host -> host != null)
                .map(host -> host.toLowerCase(Locale.ROOT))
                .collect(Collectors.toUnmodifiableSet());
        this.verifyUri = verifyUri;
        this.client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
        if (secret != null && allowedHosts.isEmpty()) {
            throw new IllegalArgumentException("ALLOWED_ORIGINS must contain a hostname when Turnstile is enabled");
        }
    }

    Result verify(String token, String remoteIp) {
        if (secret == null) return Result.VERIFIED;
        if (token == null || token.isBlank()) return Result.REJECTED;

        Map<String, String> fields = new LinkedHashMap<>();
        fields.put("secret", secret);
        fields.put("response", token);
        if (remoteIp != null && !remoteIp.isBlank()) fields.put("remoteip", remoteIp);
        String form = fields.entrySet().stream()
                .map(e -> encode(e.getKey()) + "=" + encode(e.getValue()))
                .collect(Collectors.joining("&"));
        HttpRequest request = HttpRequest.newBuilder(verifyUri)
                .timeout(Duration.ofSeconds(5))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(form))
                .build();

        try {
            HttpResponse<java.io.InputStream> response = client.send(request, HttpResponse.BodyHandlers.ofInputStream());
            try (var body = response.body()) {
                if (response.statusCode() != 200) {
                    LOG.warning("Turnstile verification returned HTTP " + response.statusCode());
                    return Result.UNAVAILABLE;
                }
                byte[] bytes = body.readNBytes(MAX_RESPONSE_BYTES + 1);
                if (bytes.length > MAX_RESPONSE_BYTES) {
                    LOG.warning("Turnstile verification response exceeded the size limit");
                    return Result.UNAVAILABLE;
                }
                Map<String, String> result = Json.parseFlatObjectIgnoringNestedValues(
                        new String(bytes, StandardCharsets.UTF_8));
                if (!"true".equals(result.get("success"))) return Result.REJECTED;
                String hostname = result.get("hostname");
                String action = result.get("action");
                if (hostname == null || !allowedHosts.contains(hostname.toLowerCase(Locale.ROOT))
                        || !"enquiry".equals(action)) {
                    return Result.REJECTED;
                }
                return Result.VERIFIED;
            }
        } catch (IOException e) {
            LOG.log(Level.WARNING, "Turnstile verification could not reach Cloudflare", e);
            return Result.UNAVAILABLE;
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            LOG.log(Level.WARNING, "Turnstile verification was interrupted", e);
            return Result.UNAVAILABLE;
        } catch (Json.ParseException e) {
            LOG.log(Level.WARNING, "Turnstile returned an invalid verification response", e);
            return Result.UNAVAILABLE;
        }
    }

    private static String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}
