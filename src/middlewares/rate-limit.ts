import type { Core } from '@strapi/strapi';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

interface RateLimitRule {
  prefix: string;
  windowMs: number;
  max: number;
  label: string;
}

const RULES: RateLimitRule[] = [
  { prefix: '/admin/login', windowMs: 15 * 60 * 1000, max: 15, label: 'admin-auth' },
  { prefix: '/admin/forgot-password', windowMs: 15 * 60 * 1000, max: 10, label: 'admin-reset' },
  { prefix: '/admin/register', windowMs: 15 * 60 * 1000, max: 10, label: 'admin-register' },
  { prefix: '/api/auth/', windowMs: 15 * 60 * 1000, max: 20, label: 'api-auth' },
  { prefix: '/api/upload', windowMs: 15 * 60 * 1000, max: 60, label: 'api-upload' },
  { prefix: '/api/', windowMs: 60 * 1000, max: 300, label: 'api-general' },
];

const buckets = new Map<string, RateLimitBucket>();
let lastPrune = Date.now();

function pruneExpired(now: number): void {
  if (now - lastPrune < 60 * 1000) return;
  lastPrune = now;
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

/**
 * In-process sliding-window rate limiter for Strapi admin auth, upload, and API routes.
 */
export default (_config: unknown, _context: { strapi: Core.Strapi }) => {
  return async (ctx: any, next: () => Promise<void>) => {
    const reqPath: string = ctx.path || '';
    const rule = RULES.find((r) => reqPath.startsWith(r.prefix));
    if (!rule) {
      return next();
    }

    const now = Date.now();
    pruneExpired(now);

    const forwarded = ctx.request?.headers?.['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' && forwarded.split(',')[0]?.trim()) ||
      ctx.ip ||
      'unknown';

    const key = `${rule.label}:${clientIp}`;
    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + rule.windowMs };
      buckets.set(key, bucket);
    }

    bucket.count += 1;
    const remaining = Math.max(0, rule.max - bucket.count);
    ctx.set('X-RateLimit-Limit', String(rule.max));
    ctx.set('X-RateLimit-Remaining', String(remaining));

    if (bucket.count > rule.max) {
      const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      ctx.set('Retry-After', String(retryAfter));
      ctx.status = 429;
      ctx.body = {
        data: null,
        error: {
          status: 429,
          name: 'TooManyRequestsError',
          message: 'Too many requests. Please try again later.',
        },
      };
      return;
    }

    await next();
  };
};
