import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { SearchBar } from './components/search-bar';
import { SearchResults } from './components/search-results';
import { SearchLoading } from './components/search-loading';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = Array.isArray(q) ? q[0] : q;
  if (!query) {
    return redirect('/');
  }

  return (
    <div className="space-y-4">
      <div className="max-w-2xl mx-auto pt-4">
        <SearchBar initialQuery={query} />
      </div>

      <Suspense key={query} fallback={<SearchLoading />}>
        <SearchResults q={query} />
      </Suspense>
    </div>
  );
}
