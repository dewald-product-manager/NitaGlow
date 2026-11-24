package na.com.oribi.api;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.stream.IntStream;
import org.junit.jupiter.api.Test;

class RateLimiterTest {

    /** A clock the test can move forward by hand. */
    static final class ManualClock extends Clock {
        long now = 1_000_000L;

        @Override
        public ZoneOffset getZone() {
            return ZoneOffset.UTC;
        }

        @Override
        public Clock withZone(java.time.ZoneId zone) {
            return this;
        }

        @Override
        public Instant instant() {
            return Instant.ofEpochMilli(now);
        }
    }

    @Test
    void allowsUpToTheLimitThenBlocksUntilTheWindowPasses() {
        ManualClock clock = new ManualClock();
        RateLimiter limiter = new RateLimiter(2, Duration.ofMinutes(1), clock);
        assertTrue(limiter.tryAcquire("a"));
        assertTrue(limiter.tryAcquire("a"));
        assertFalse(limiter.tryAcquire("a"));
        assertTrue(limiter.tryAcquire("b"));
        assertEquals(60, limiter.retryAfterSeconds("a"));
        clock.now += 60_000;
        assertTrue(limiter.tryAcquire("a"));
    }

    @Test
    void capsClientKeysAndRecoversAfterExpiredEntriesArePruned() {
        ManualClock clock = new ManualClock();
        RateLimiter limiter = new RateLimiter(2, Duration.ofMinutes(1), clock, 2);
        assertTrue(limiter.tryAcquire("a"));
        assertTrue(limiter.tryAcquire("b"));
        assertFalse(limiter.tryAcquire("c"));
        assertEquals(60, limiter.retryAfterSeconds("c"));
        clock.now += 60_000;
        limiter.prune();
        assertTrue(limiter.tryAcquire("c"));
    }

    @Test
    void concurrentAttemptsCannotExceedTheLimit() throws Exception {
        RateLimiter limiter = new RateLimiter(5, Duration.ofMinutes(1));
        CountDownLatch start = new CountDownLatch(1);
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            var attempts = IntStream.range(0, 40).mapToObj(i -> executor.submit(() -> {
                start.await();
                return limiter.tryAcquire("same-client");
            })).toList();
            start.countDown();
            int accepted = 0;
            for (Future<Boolean> attempt : attempts) if (attempt.get()) accepted++;
            assertEquals(5, accepted);
        }
    }
}
