'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type SearchResultItem = {
  id?: string | number | null;
  title: string;
  url: string;
  publishedDate?: string | null;
  answer: string;
};

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function formatDate(d: string | undefined | null) {
  if (!d) return undefined;
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d ?? undefined;
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(date);
}

type SearchResultListProps = {
  results: SearchResultItem[];
  className?: string;
};

export function SearchResultList({
  results,
  className,
}: SearchResultListProps) {
  if (!results.length) return null;

  return (
    <div className={cn('max-w-2xl mx-auto', className)}>
      <ul className="space-y-2">
        {results.map((r, index) => (
          <li key={r.id ?? `${r.url}-${index}`}>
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
                  <CardDescription className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium break-all">{formatDomain(r.url)}</span>
                    {r.publishedDate && (
                      <>
                        <span className="text-muted-foreground/60">•</span>
                        <time className="text-muted-foreground">
                          {formatDate(r.publishedDate)}
                        </time>
                      </>
                    )}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0 space-y-4">
                  <div className="text-xs text-muted-foreground break-all">
                    {r.url}
                  </div>
                  <div
                    className="text-xs search-answer break-words"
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
