import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { auth } from '@/lib/auth';

// Cache the session lookup for the lifetime of a single request so nested
// layouts/components don't re-hit the auth endpoint.
export const getCachedSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function requireSession() {
  const session = await getCachedSession();
  if (!session) redirect('/login');
  return session;
}
