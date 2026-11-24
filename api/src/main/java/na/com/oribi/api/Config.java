package na.com.oribi.api;

import java.nio.file.Path;
import java.time.Duration;
import java.util.Arrays;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/** Runtime settings, read from environment variables. */
public record Config(
        int port,
        Set<String> allowedOrigins,
        Path dataDir,
        String notifyWebhookUrl,
        String notifyWebhookToken,
        boolean trustProxy,
        int rateLimitRequests,
        Duration rateLimitWindow,
        int maxBodyBytes,
        int globalRateLimitRequests,
        Duration globalRateLimitWindow,
        String turnstileSecret,
        Mail mail) {

    /** Outgoing email for enquiry notifications. Off while {@code host} is null. */
    public record Mail(String host, int port, String security, String user, String password, String from, String to, String salesTo) {
        boolean enabled() {
            return host != null;
        }
    }

    public static Config fromEnv() {
        return from(System.getenv());
    }

    static Config from(Map<String, String> env) {
        return new Config(
                intOf(env, "PORT", 8080),
                Arrays.stream(env.getOrDefault("ALLOWED_ORIGINS", "http://localhost:3000").split(","))
                        .map(String::trim)
                        .map(o -> o.endsWith("/") ? o.substring(0, o.length() - 1) : o)
                        .filter(o -> !o.isEmpty())
                        .collect(Collectors.toUnmodifiableSet()),
                Path.of(env.getOrDefault("DATA_DIR", "data")),
                httpsUrl(env, "NOTIFY_WEBHOOK_URL"),
                blankToNull(env.get("NOTIFY_WEBHOOK_TOKEN")),
                Boolean.parseBoolean(env.getOrDefault("TRUST_PROXY", "false")),
                intOf(env, "RATE_LIMIT_REQUESTS", 5),
                Duration.ofMinutes(intOf(env, "RATE_LIMIT_WINDOW_MINUTES", 10)),
                intOf(env, "MAX_BODY_BYTES", 16 * 1024),
                intOf(env, "GLOBAL_RATE_LIMIT_REQUESTS", 100),
                Duration.ofMinutes(intOf(env, "GLOBAL_RATE_LIMIT_WINDOW_MINUTES", 60)),
                blankToNull(env.get("TURNSTILE_SECRET_KEY")),
                mailOf(env));
    }

    private static Mail mailOf(Map<String, String> env) {
        String security = env.getOrDefault("SMTP_SECURITY", "starttls").trim().toLowerCase();
        if (!Set.of("starttls", "ssl", "none").contains(security)) {
            throw new IllegalArgumentException("SMTP_SECURITY must be starttls, ssl or none, got: " + security);
        }
        int fallbackPort = switch (security) {
            case "ssl" -> 465;
            case "none" -> 25;
            default -> 587;
        };
        String user = blankToNull(env.get("SMTP_USER"));
        String to = blankToNull(env.get("MAIL_TO"));
        String salesTo = blankToNull(env.get("MAIL_SALES_TO"));
        String from = blankToNull(env.get("MAIL_FROM"));
        return new Mail(
                blankToNull(env.get("SMTP_HOST")),
                intOf(env, "SMTP_PORT", fallbackPort),
                security,
                user,
                blankToNull(env.get("SMTP_PASSWORD")),
                from != null ? from : user != null ? user : "website@oribi.com.na",
                to != null ? to : "accounts@oribi.com.na",
                salesTo != null ? salesTo : "clifford.steyn@oribi.com.na");
    }

    private static int intOf(Map<String, String> env, String key, int fallback) {
        String v = env.get(key);
        if (v == null || v.isBlank()) return fallback;
        try {
            return Integer.parseInt(v.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(key + " must be a whole number, got: " + v);
        }
    }

    /** A webhook carries enquiry details and a bearer token, so it must use HTTPS. */
    private static String httpsUrl(Map<String, String> env, String key) {
        String v = blankToNull(env.get(key));
        if (v == null) return null;
        java.net.URI uri;
        try {
            uri = java.net.URI.create(v);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException(key + " is not a valid URL");
        }
        boolean local = "localhost".equals(uri.getHost()) || "127.0.0.1".equals(uri.getHost());
        boolean https = "https".equalsIgnoreCase(uri.getScheme());
        boolean localHttp = local && "http".equalsIgnoreCase(uri.getScheme());
        if (uri.getHost() == null || uri.getUserInfo() != null || (!https && !localHttp)) {
            throw new IllegalArgumentException(key + " must be an HTTPS URL (HTTP is allowed for localhost)");
        }
        return v;
    }

    private static String blankToNull(String v) {
        return v == null || v.isBlank() ? null : v.trim();
    }
}
