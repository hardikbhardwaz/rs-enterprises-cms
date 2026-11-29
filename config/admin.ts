import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET')!,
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
      allowedOrigins: ['https://staging.rsesolution.com', 'http://localhost:3000'],
      async handler(uid, { documentId, locale, status }) {
        const clientUrl = 'https://staging.rsesolution.com';
        if (uid === 'api::product.product') {
          return `${clientUrl}/editor`;
        }
        if (uid === 'api::solution.solution') {
          return `${clientUrl}/editor`;
        }
        return `${clientUrl}/editor`;
      },
    },
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
    docLinks: env.bool('FLAG_DOC_LINKS', true),
  },
});

export default config;
