'use server';

import { eq, sql } from 'drizzle-orm';
import { db, schema } from '@/db';
import { requireSession } from '@/lib/session';
import { sendRequestMoreCreditsEmail } from '@/lib/notifications';

export type RequestMoreCreditsState = {
  success?: string;
  error?: string;
};

export async function requestMoreCredits(
  _prevState: RequestMoreCreditsState
): Promise<RequestMoreCreditsState> {
  try {
    void _prevState;
    const session = await requireSession();

    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(schema.queriesTable)
      .where(eq(schema.queriesTable.userId, session.user.id));

    await sendRequestMoreCreditsEmail({
      userId: session.user.id,
      userEmail: session.user.email,
      totalQueries: count,
    });

    return {
      success: 'Request sent. We will email you once more credits are granted.',
    };
  } catch (error) {
    console.error('Request more credits failed:', error);
    return {
      error:
        'Could not send your request right now. Please try again in a moment.',
    };
  }
}
