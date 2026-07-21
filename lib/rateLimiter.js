// Sliding-window in-memory rate limiter. No external dependencies —
// good enough for a single-process app.
export function createRateLimiter({ windowMs = 60_000, maxRequests = 30 } = {}) {
  const hits = new Map();

  // Drop stale entries so the map doesn't grow forever
  const cleanup = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [key, timestamps] of hits) {
      const recent = timestamps.filter(t => t > cutoff);
      if (recent.length === 0) hits.delete(key);
      else hits.set(key, recent);
    }
  }, windowMs);
  cleanup.unref?.();

  return function rateLimiter(req, res, next) {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;

    const recent = (hits.get(key) || []).filter(t => t > cutoff);
    if (recent.length >= maxRequests) {
      const retryAfterSec = Math.ceil((recent[0] + windowMs - now) / 1000);
      res.set('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        error: 'Too many requests. The satire machine needs to cool down.',
        retryAfterSeconds: retryAfterSec
      });
    }

    recent.push(now);
    hits.set(key, recent);
    next();
  };
}
