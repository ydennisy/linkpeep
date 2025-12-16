import { db, schema } from '@/db';
import { search } from '@/app/(app)/app/search/search';

async function main() {
  const exampleQueries = await db.select().from(schema.exampleQueries);

  for (const example of exampleQueries) {
    const results = await search(example.query, { userId: null });

    for (const result of results) {
      await db.insert(schema.exampleQueryResults).values({
        exampleId: example.id,
        createddAt: new Date(),
        url: result.url,
        title: result.title,
        publishedDate: result.publishedDate ?? null,
        answer: result.answer,
      });
    }
  }

  console.log(
    `Generated snapshots for ${exampleQueries.length} query examples`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
