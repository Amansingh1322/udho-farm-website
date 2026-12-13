/**
 * Fixed-window, in-memory rate limiter.
 *
 * Good enough for a single server or a warm serverless instance. For
 * multi-region deployments, swap in a shared store (e.g. Upstash Redis)
 * behind the same interface.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function check(key: string, now: number = Date.now()) {
    const entry = hits.get(key)

    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      if (hits.size > 5_000) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
      }
      return { allowed: true, remaining: limit - 1, retryAfterMs: 0 }
    }

    if (entry.count >= limit) {
      return { allowed: false, remaining: 0, retryAfterMs: entry.resetAt - now }
    }

    entry.count += 1
    return { allowed: true, remaining: limit - entry.count, retryAfterMs: 0 }
  }
}
