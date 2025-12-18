import Link from 'next/link';
import { eq, sql } from 'drizzle-orm';
import { getCachedSession } from '@/lib/session';
import { db } from '@/db';
import * as schema from '@/db/schema';
import { LogoutButton } from './logout-button';
import { DeleteAccountButton } from './delete-account-button';
import { isAdminEmail } from '@/lib/admin';
import { Badge } from '@/components/ui/badge';
import { RequestMoreCredits } from '@/app/(app)/components/request-more-credits';
import { MAX_SEARCHES_PER_USER } from '../search/search';

export default async function Page() {
  const session = await getCachedSession();
  const isAdmin = isAdminEmail(session?.user.email);

  const [{ count }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(schema.queriesTable)
    .where(eq(schema.queriesTable.userId, session!.user.id));

  const usagePercent = Math.min((count / MAX_SEARCHES_PER_USER) * 100, 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-2xl font-semibold">Settings</h1>
        {isAdmin && (
          <Link href="/app/admin">
            <Badge
              variant="secondary"
              className="text-xs cursor-pointer hover:bg-secondary/80 transition-colors"
            >
              Admin
            </Badge>
          </Link>
        )}
      </div>

      <div className="space-y-6">
        {/* Account Section */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Account
          </h2>
          <div className="border rounded-lg p-4 bg-card">
            <div className="text-sm text-muted-foreground">Email</div>
            <div className="font-mono text-sm mt-1">{session?.user.email}</div>
          </div>
        </section>

        {/* Usage Section */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Usage
          </h2>
          <div className="border rounded-lg p-4 bg-card">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold">{count}</span>
              <span className="text-muted-foreground">
                / {MAX_SEARCHES_PER_USER} searches
              </span>
            </div>
            <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <div className="mt-4">
              <RequestMoreCredits
                variant="inline"
                limit={MAX_SEARCHES_PER_USER}
                used={count}
              />
            </div>
          </div>
        </section>

        {/* Actions Section */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Actions
          </h2>
          <div className="space-y-2">
            <LogoutButton />
            <DeleteAccountButton />
          </div>
        </section>
      </div>
    </div>
  );
}
