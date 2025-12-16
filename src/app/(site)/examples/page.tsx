import Link from 'next/link';
import { db, schema } from '@/db';
import { desc } from 'drizzle-orm';
import { ChevronRight } from 'lucide-react';

export const dynamic = 'force-static';
export const revalidate = 3600; // optional: ISR

export default async function Page() {
  const examples = await db
    .select()
    .from(schema.exampleQueries)
    .orderBy(desc(schema.exampleQueries.id));

  return (
    <div className="min-h-screen space-y-6">
      <header className="space-y-4">
        <div className="">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to home
          </Link>
        </div>
        <p className="text-sm">
          Explore the example search queries to see the style of results
          returned by the application, and please{' '}
          <Link href="/sign-up" className="underline hover:text-foreground/80">
            sign up
          </Link>{' '}
          to run your own searches.
        </p>
      </header>

      {examples.length === 0 ? (
        <div className="py-8">
          <p className="text-sm text-muted-foreground">
            No example queries available yet.
          </p>
        </div>
      ) : (
        <div className="space-y-1">
          {examples.map((example) => (
            <Link
              key={example.id}
              href={`/examples/${example.slug}`}
              className="group flex items-center justify-between py-3 px-4 -mx-4 rounded-md hover:bg-muted/50 transition-colors"
            >
              <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                {example.query}
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
