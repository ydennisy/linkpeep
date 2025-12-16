import { ThemeToggle } from '@/components/theme-toggle';
import { requireSession } from '@/lib/session';

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireSession();
  return (
    <>
      <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-end">
        <ThemeToggle />
      </header>
      {children}
    </>
  );
}
