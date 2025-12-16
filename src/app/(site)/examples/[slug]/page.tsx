import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import { SearchResultList } from '@/components/search-result-list';

export const dynamic = 'force-static'; // can be static-ish if you want, but DB read is fine too.
export const revalidate = 3600; // optional: ISR

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const example = await db.query.exampleQueries.findFirst({
    where: eq(schema.exampleQueries.slug, slug),
  });
  if (!example) return notFound();

  const results = await db.query.exampleQueryResults.findMany({
    where: eq(schema.exampleQueryResults.exampleId, example.id),
  });
  if (results.length === 0) return notFound();

  const displayResults = results.map((result) => ({
    id: result.id,
    title: result.title,
    url: result.url,
    publishedDate: result.publishedDate,
    answer: result.answer,
  }));

  return (
    <main className="max-w-3xl mx-auto py-10 space-y-6">
      <header className="space-y-2">
        <div>
          <Link
            href="/examples"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to examples
          </Link>
        </div>
        {/* <div className="text-sm text-muted-foreground">Example query</div> */}
        <div className="font-mono text-xl">{example.query}</div>
      </header>

      <section className="space-y-3">
        {/* <div className="text-sm text-muted-foreground">Results</div> */}
        <SearchResultList results={displayResults} className="max-w-3xl" />
      </section>
    </main>
  );
}
