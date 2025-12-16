import { headers } from 'next/headers';
import { search } from '../search';
import { auth } from '@/lib/auth';
import { Container } from '@/components/container';
import { SearchResultList } from '@/components/search-result-list';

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
      <Container size="md" className="py-10">
        <div className="text-sm text-muted-foreground">
          No results for{' '}
          <span className="font-medium text-foreground">“{q}”</span>.
        </div>
      </Container>
    );
  }

  return (
    <Container size="md" className="py-4">
      <SearchResultList results={results} className="max-w-none" />
    </Container>
  );
}
