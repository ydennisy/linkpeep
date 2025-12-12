import { defineConfig } from "drizzle-kit";
import { config } from "@/config";

const env = process.env.NODE_ENV;
const isLocal = env === "development";
const dbCredentials = isLocal
  ? { url: config.tursoDatabaseUrl }
  : {
      url: config.tursoDatabaseUrl,
      authToken: config.tursoAuthToken,
    };

export default defineConfig({
  out: "./migrations",
  schema: ["./src/db/schema.ts", "./src/db/auth-schema.ts"],
  dialect: "turso",
  dbCredentials,
});
