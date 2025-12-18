import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { config } from '@/config';
import * as schema from './schema';
import * as authSchema from './auth-schema';

const dbCredentials =
  config.nodeEnv === 'production'
    ? { url: config.databaseUrl, authToken: config.databaseAuthToken }
    : { url: config.databaseUrl };

const client = createClient(dbCredentials);
const db = drizzle({ client, schema: { ...schema, ...authSchema } });

export { db, schema };
