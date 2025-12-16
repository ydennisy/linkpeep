import { redirect } from 'next/navigation';
import { requireSession } from '@/lib/session';
import { isAdminEmail } from '@/lib/admin';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();

  const email = session.user?.email;
  const isAdmin = isAdminEmail(email);
  if (!isAdmin) redirect('/app');

  return children;
}
