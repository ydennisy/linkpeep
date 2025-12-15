import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';
import { auth } from '@/lib/auth';

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect('/login');
  }
  return (
    <>
      <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-end">
        <ThemeToggle />
      </header>
      {children}
    </>
  );
}
