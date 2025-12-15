import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const queriesTable = sqliteTable("queries", {
  id: text().primaryKey(),
  userId: text("user_id").notNull(),
  query: text().notNull(),
});
