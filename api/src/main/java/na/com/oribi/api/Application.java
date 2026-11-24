package na.com.oribi.api;

import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.logging.Logger;

/** Entry point for the Oribi website API. */
public final class Application {

    private static final Logger LOG = Logger.getLogger(Application.class.getName());

    private final HttpServer server;
    private final ScheduledExecutorService housekeeping;

    private Application(HttpServer server, ScheduledExecutorService housekeeping) {
        this.server = server;
        this.housekeeping = housekeeping;
    }

    public static void main(String[] args) throws IOException {
        System.setProperty("java.util.logging.SimpleFormatter.format", "%1$tFT%1$tT%1$tz %4$s %3$s: %5$s%6$s%n");
        hardenServer();
        Config config = Config.fromEnv();
        Application app = start(config);
        Runtime.getRuntime().addShutdownHook(new Thread(app::stop, "shutdown"));
        LOG.info("Listening on port " + app.port() + ", allowed origins " + config.allowedOrigins()
                + ", webhook " + (config.notifyWebhookUrl() == null ? "off" : "on")
                + ", email " + (config.mail().enabled() ? "to " + config.mail().to() : "off"));
    }

    /** Connection limits for the JDK server, which has none by default (slow-client and connection-flood defence). */
    private static void hardenServer() {
        System.setProperty("sun.net.httpserver.maxReqTime", "15");   // seconds to receive a full request
        System.setProperty("sun.net.httpserver.maxRspTime", "30");   // seconds to send a response
        System.setProperty("sun.net.httpserver.idleInterval", "30"); // seconds before an idle connection closes
        System.setProperty("sun.net.httpserver.maxIdleConnections", "200");
        System.setProperty("sun.net.httpserver.maxReqHeaders", "50");
    }

    /** Starts the server; a port of 0 picks a free port, which tests rely on. */
    static Application start(Config config) throws IOException {
        return start(config, new TurnstileVerifier(config.turnstileSecret(), config.allowedOrigins()));
    }

    static Application start(Config config, TurnstileVerifier turnstile) throws IOException {
        RateLimiter limiter = new RateLimiter(config.rateLimitRequests(), config.rateLimitWindow());
        EnquiryStore store = new EnquiryStore(config.dataDir());
        Notifier notifier = new Notifier(config.notifyWebhookUrl(), config.notifyWebhookToken());
        Mailer mailer = new Mailer(config.mail());

        HttpServer server = HttpServer.create(new InetSocketAddress(config.port()), 0);
        EnquiryHandler enquiries = new EnquiryHandler(config, limiter, store, notifier, mailer, turnstile);
        server.createContext("/api/enquiries", enquiries);
        server.createContext("/health", ex -> {
            try {
                Http.json(ex, 200, Map.of("status", "ok"));
            } finally {
                ex.close();
            }
        });
        server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
        server.start();

        ScheduledExecutorService housekeeping = Executors.newSingleThreadScheduledExecutor(r -> {
            Thread t = new Thread(r, "housekeeping");
            t.setDaemon(true);
            return t;
        });
        housekeeping.scheduleAtFixedRate(() -> {
            limiter.prune();
            enquiries.prune();
        }, 5, 5, TimeUnit.MINUTES);
        return new Application(server, housekeeping);
    }

    int port() {
        return server.getAddress().getPort();
    }

    void stop() {
        housekeeping.shutdownNow();
        server.stop(2);
    }
}
