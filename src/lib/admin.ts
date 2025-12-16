import { redirect } from 'next/navigation';
import { requireSession } from './session';

const adminEmails = (process.env.ADMIN_EMAILS ?? '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email: string | null | undefined) {
  if (!email) return false;
  return adminEmails.includes(email.toLowerCase());
}

export async function requireAdminSession({
  redirectTo = '/app',
}: { redirectTo?: string } = {}) {
  const session = await requireSession();
  if (!isAdminEmail(session.user?.email)) {
    redirect(redirectTo);
  }

  return session;
}

export async function getAdminSessionOrThrow() {
  const session = await requireSession();
  if (!isAdminEmail(session.user?.email)) {
    throw new Error('Not authorized');
  }

  return session;
}
