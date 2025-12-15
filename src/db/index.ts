import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { config } from "@/config";
import * as schema from "./schema";
import * as authSchema from "./auth-schema";

const dbCredentials =
  config.tursoAuthToken && config.tursoAuthToken.length > 0
    ? { url: config.tursoDatabaseUrl, authToken: config.tursoAuthToken }
    : { url: config.tursoDatabaseUrl };

const client = createClient(dbCredentials);
const db = drizzle({ client, schema: { ...schema, ...authSchema } });

export { db, schema };
