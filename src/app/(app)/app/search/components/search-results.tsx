import { headers } from 'next/headers';
import { search, MAX_SEARCHES_PER_USER } from '../search';
import { auth } from '@/lib/auth';
import { SearchResultList } from '@/components/search-result-list';
import { RequestMoreCredits } from '@/app/(app)/components/request-more-credits';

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

  const searchResponse = await search(q, { userId });

  if (searchResponse.status === 'limit') {
    return (
      <div className="py-4">
        <RequestMoreCredits
          variant="callout"
          limit={MAX_SEARCHES_PER_USER}
          used={searchResponse.used}
        />
      </div>
    );
  }

  const results = searchResponse.results;

  if (!results.length) {
    return (
      <div className="py-4">
        <div className="text-sm text-muted-foreground">
          No results for{' '}
          <span className="font-medium text-foreground">“{q}”</span>.
        </div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <SearchResultList results={results} />
    </div>
  );
}
