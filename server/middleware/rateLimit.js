/**
 * Fixed-window limiter kept in memory. On Vercel each function instance has
 * its own memory, so there it slows abuse down but is not a hard global cap.
 */
export function createRateLimit({ limit, windowMs, now = Date.now }) {
  const hits = new Map();
  return function allow(key) {
    const time = now();
    for (const [other, entry] of hits) if (entry.resetAt <= time) hits.delete(other);
    const entry = hits.get(key) || { count: 0, resetAt: time + windowMs };
    entry.count += 1;
    hits.set(key, entry);
    return entry.count <= limit;
  };
}
