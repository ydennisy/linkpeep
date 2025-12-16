import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

export const queriesTable = sqliteTable('queries', {
  id: text().primaryKey(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  userId: text('user_id').notNull(),
  query: text().notNull(),
});

export const exampleQueries = sqliteTable('example_queries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(),
  query: text('query').notNull(),
});

export const exampleQueriesRelations = relations(
  exampleQueries,
  ({ many }) => ({
    exampleQueryResults: many(exampleQueryResults),
  })
);

export const exampleQueryResults = sqliteTable('example_query_results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  createddAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  exampleId: integer('example_id').notNull(),
  url: text('url').notNull(),
  title: text('title').notNull(),
  publishedDate: text('published_date'),
  answer: text('answer').notNull(),
});

export const exampleQueryResultsRelations = relations(
  exampleQueryResults,
  ({ one }) => ({
    author: one(exampleQueries, {
      fields: [exampleQueryResults.exampleId],
      references: [exampleQueries.id],
    }),
  })
);
