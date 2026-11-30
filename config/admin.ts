import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => {
  const isProd = env('NODE_ENV', 'development') === 'production';
  const clientUrl = env('CLIENT_URL', 'https://www.rsesolution.com');
  const previewOrigins = env.array('ADMIN_PREVIEW_ORIGINS', [
    'https://www.rsesolution.com',
    'https://rsesolution.com',
    ...(isProd ? [] : ['http://localhost:3000']),
  ]);

  return {
    auth: {
      secret: env('ADMIN_JWT_SECRET')!,
      cookie: {
        sameSite: 'lax',
      },
    },
    rateLimit: {
      enabled: true,
      interval: 5 * 60 * 1000,
      max: 10,
    },
    apiToken: {
      salt: env('API_TOKEN_SALT')!,
    },
    transfer: {
      token: {
        salt: env('TRANSFER_TOKEN_SALT')!,
      },
    },
    secrets: {
      encryptionKey: env('ENCRYPTION_KEY')!,
    },
    preview: {
      enabled: true,
      config: {
        allowedOrigins: previewOrigins,
        async handler(uid) {
          if (uid === 'api::product.product' || uid === 'api::solution.solution') {
            return `${clientUrl}/editor`;
          }
          return `${clientUrl}/editor`;
        },
      },
    },
    flags: {
      nps: env.bool('FLAG_NPS', false),
      promoteEE: env.bool('FLAG_PROMOTE_EE', false),
      docLinks: env.bool('FLAG_DOC_LINKS', false),
    },
  };
};

export default config;
