import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { db, schema } from '@/db';
import { search } from '@/app/(app)/app/search/search';

async function main() {
  console.log('Cleaning up existing data...');

  await db.delete(schema.exampleQueryResults);
  await db.delete(schema.exampleQueries);

  console.log('Reading example queries from JSONL file...');

  const jsonlPath = join(process.cwd(), 'data', 'example-queries.jsonl');
  const fileContent = readFileSync(jsonlPath, 'utf-8');
  const lines = fileContent
    .trim()
    .split('\n')
    .filter((line) => line.trim());

  const queries = lines.map(
    (line) => JSON.parse(line) as { query: string; slug: string }
  );

  console.log(`Loading ${queries.length} example queries...`);

  for (const { query, slug } of queries) {
    await db.insert(schema.exampleQueries).values({
      query,
      slug,
    });
  }

  console.log('Generating search results for each query...');

  const exampleQueries = await db.select().from(schema.exampleQueries);

  for (const example of exampleQueries) {
    console.log(`Searching for: "${example.query}"`);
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

    console.log(`  ✓ Generated ${results.length} results`);
  }

  console.log(
    `\nCompleted! Generated snapshots for ${exampleQueries.length} query examples`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
