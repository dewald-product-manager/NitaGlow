package na.com.oribi.api;

import java.time.Clock;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;
import java.util.logging.Logger;

/** Sliding-window limit per client key, held in memory. */
final class RateLimiter {

    private static final Logger LOG = Logger.getLogger(RateLimiter.class.getName());
    private static final int MAX_KEYS = 10_000;
    private final int limit;
    private final long windowMillis;
    private final Clock clock;
    private final int maxKeys;
    private final Map<String, Deque<Long>> hits = new HashMap<>();
    private boolean capacityReported;

    RateLimiter(int limit, Duration window) {
        this(limit, window, Clock.systemUTC());
    }

    RateLimiter(int limit, Duration window, Clock clock) {
        this(limit, window, clock, MAX_KEYS);
    }

    RateLimiter(int limit, Duration window, Clock clock, int maxKeys) {
        if (limit < 1 || window.toMillis() < 1 || maxKeys < 1) {
            throw new IllegalArgumentException("Rate limit, window and key capacity must be positive");
        }
        this.limit = limit;
        this.windowMillis = window.toMillis();
        this.clock = clock;
        this.maxKeys = maxKeys;
    }

    /** Records an attempt and returns true when it is within the limit. */
    synchronized boolean tryAcquire(String key) {
        long now = clock.millis();
        Deque<Long> q = hits.get(key);
        if (q == null) {
            if (hits.size() >= maxKeys) {
                if (!capacityReported) {
                    LOG.warning("Enquiry rate limiter is at capacity; new client keys are temporarily blocked");
                    capacityReported = true;
                }
                return false;
            }
            q = new ArrayDeque<>();
            hits.put(key, q);
        }
        while (!q.isEmpty() && now - q.peekFirst() >= windowMillis) q.pollFirst();
        if (q.size() >= limit) return false;
        q.addLast(now);
        return true;
    }

    /** Seconds until the oldest attempt for this key leaves the window. */
    synchronized long retryAfterSeconds(String key) {
        Deque<Long> q = hits.get(key);
        if (q == null || q.isEmpty()) return Math.max(1, (windowMillis + 999) / 1000);
        long wait = windowMillis - (clock.millis() - q.peekFirst());
        return Math.max(1, (wait + 999) / 1000);
    }

    /** Drops keys with no recent attempts so memory stays bounded. */
    synchronized void prune() {
        long now = clock.millis();
        hits.entrySet().removeIf(e -> e.getValue().isEmpty() || now - e.getValue().peekLast() >= windowMillis);
        if (hits.size() < maxKeys) capacityReported = false;
    }
}
