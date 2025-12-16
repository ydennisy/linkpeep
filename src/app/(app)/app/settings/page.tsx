import { getCachedSession } from '@/lib/session';
import { db } from '@/db';
import * as schema from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

export default async function Page() {
  const session = await getCachedSession();

  const [{ count }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(schema.queriesTable)
    .where(eq(schema.queriesTable.userId, session!.user.id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-8">Settings</h1>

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
              <span className="text-muted-foreground">/ 10 searches</span>
            </div>
            <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${Math.min((count / 10) * 100, 100)}%` }}
              />
            </div>
            <button className="mt-4 text-sm text-primary hover:underline">
              Request more credits
            </button>
          </div>
        </section>

        {/* Actions Section */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Actions
          </h2>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-2.5 border rounded-lg hover:bg-accent transition-colors text-sm">
              Logout
            </button>
            <button className="w-full text-left px-4 py-2.5 border border-destructive/50 rounded-lg hover:bg-destructive/10 transition-colors text-sm text-destructive">
              Delete account
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
