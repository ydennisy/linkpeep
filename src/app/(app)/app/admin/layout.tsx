import { redirect } from 'next/navigation';
import { requireSession } from '@/lib/session';

const adminEmails = (process.env.ADMIN_EMAILS ?? '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();

  const email = session.user?.email?.toLowerCase();
  const isAdmin = email && adminEmails.includes(email);
  if (!isAdmin) redirect('/app');

  return children;
}
