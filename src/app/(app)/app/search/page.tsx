import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { Container } from '@/components/container';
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
      <Container size="md" className="py-6">
        <SearchBar initialQuery={query} />
      </Container>

      <Suspense key={query} fallback={<SearchLoading />}>
        <SearchResults q={query} />
      </Suspense>
    </div>
  );
}
