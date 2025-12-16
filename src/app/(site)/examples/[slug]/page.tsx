import { notFound } from 'next/navigation';
import { eq, desc } from 'drizzle-orm';
import { db, schema } from '@/db';

export const dynamic = 'force-static'; // can be static-ish if you want, but DB read is fine too.
export const revalidate = 3600; // optional: ISR

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = await db.query.exampleQueries.findFirst({
    where: eq(schema.exampleQueries.slug, slug),
  });
  if (!example) return notFound();

  const results = await db.query.exampleQueryResults.findMany({
    where: eq(schema.exampleQueryResults.exampleId, example.id),
  });
  if (results.length === 0) return notFound();

  return (
    <main className="max-w-3xl mx-auto py-10 space-y-6">
      <header className="space-y-2">
        <div className="text-sm text-muted-foreground">Example query</div>
        <div className="font-mono text-sm">{example.query}</div>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Results</h2>
        <ul className="space-y-2">
          {results.map((r, i) => (
            <li key={r.id ?? i} className="border rounded-lg p-4">
              <div className="font-medium">{r.title}</div>
              <a
                className="text-sm underline"
                href={r.url}
                rel="noopener noreferrer"
              >
                {r.url}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
