/**
 * KV-based rate limiter using Cloudflare KV with fixed-window approach.
 * Each window is tracked by a KV key with TTL for automatic cleanup.
 */

export interface RateLimitConfig {
  maxRequests: number;
  windowSeconds: number;
}

export const RATE_LIMITS: Record<string, RateLimitConfig> = {
  'public:contact': { maxRequests: 10, windowSeconds: 60 },
  'public:chat': { maxRequests: 10, windowSeconds: 60 },
  'agent:default': { maxRequests: 60, windowSeconds: 60 },
};

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfter?: number;
}

/**
 * Check rate limit for a given key using Cloudflare KV fixed-window approach.
 *
 * @param kv - Cloudflare KV namespace binding (RATE_LIMIT_KV)
 * @param key - Unique identifier for the rate limit subject, e.g. "ip:1.2.3.4:contact" or "token:abc:agent"
 * @param config - Rate limit configuration (maxRequests, windowSeconds)
 * @returns RateLimitResult indicating whether the request is allowed
 */
export async function checkRateLimit(
  kv: KVNamespace,
  key: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const now = Math.floor(Date.now() / 1000);
  const windowKey = `rl:${key}:${Math.floor(now / config.windowSeconds)}`;

  const current = parseInt(await kv.get(windowKey) ?? '0', 10);

  if (current >= config.maxRequests) {
    const retryAfter = config.windowSeconds - (now % config.windowSeconds);
    return { allowed: false, remaining: 0, retryAfter };
  }

  await kv.put(windowKey, String(current + 1), {
    expirationTtl: config.windowSeconds * 2,
  });

  return { allowed: true, remaining: config.maxRequests - current - 1 };
}
