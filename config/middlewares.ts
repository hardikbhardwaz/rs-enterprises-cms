import type { Core } from '@strapi/strapi';

const isProd = process.env.NODE_ENV === 'production';

const defaultAllowedOrigins = [
  'https://www.rsesolution.com',
  'https://rsesolution.com',
  'https://cms.rsesolution.com',
  ...(isProd ? [] : ['http://localhost:3000', 'http://127.0.0.1:3000']),
];

const extraOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...defaultAllowedOrigins, ...extraOrigins]));

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'global::rate-limit',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io'],
          'media-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io'],
          upgradeInsecureRequests: isProd ? [] : null,
        },
      },
      referrerPolicy: {
        policy: 'strict-origin-when-cross-origin',
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: allowedOrigins,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
      credentials: true,
      keepHeaderOnError: true,
    },
  },
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
