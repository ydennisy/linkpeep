import Link from 'next/link';
import { headers } from 'next/headers';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { search } from '../search';
import { auth } from '@/lib/auth';

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function formatDate(d: string | undefined) {
  if (!d) return undefined;
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(date);
}

export async function SearchResults({ q }: { q: string }) {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user.id;

  // Hard guard as this route must always be authed
  if (!userId) {
    // you can throw redirect("/login") in the parent layout already;
    // here, just render nothing or a soft message if needed
    console.error('No user ID!');
    return null;
  }

  const results = await search(q, { userId });

  if (!results.length) {
    return (
      <div className="max-w-2xl mx-auto py-10">
        <div className="text-sm text-muted-foreground">
          No results for{' '}
          <span className="font-medium text-foreground">“{q}”</span>.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ul className="space-y-2">
        {results.map((r) => (
          <li key={r.id}>
            <Card className="transition-colors hover:bg-muted/40">
              <Link
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base leading-snug line-clamp-2">
                    {r.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span className="font-medium">{formatDomain(r.url)}</span>
                    <span className="text-muted-foreground/60">•</span>
                    <time className="text-muted-foreground">
                      {formatDate(r.publishedDate)}
                    </time>
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0 space-y-4">
                  <div className="text-xs text-muted-foreground truncate">
                    {r.url}
                  </div>
                  <div
                    className="text-xs search-answer"
                    dangerouslySetInnerHTML={{ __html: r.answer }}
                  ></div>
                </CardContent>
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
