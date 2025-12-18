import { defineConfig } from 'drizzle-kit';
import { config } from '@/config';

const dbCredentials =
  config.nodeEnv === 'production'
    ? { url: config.databaseUrl, authToken: config.databaseAuthToken }
    : { url: config.databaseUrl };

export default defineConfig({
  out: './migrations',
  schema: ['./src/db/schema.ts', './src/db/auth-schema.ts'],
  dialect: 'turso',
  dbCredentials,
});
