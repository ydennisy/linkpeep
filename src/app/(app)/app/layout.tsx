import { ThemeToggle } from '@/components/theme-toggle';
import { Container } from '@/components/container';
import { requireSession } from '@/lib/session';

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireSession();
  return (
    <>
      <header className="bg-background sticky top-0 border-b">
        <Container
          size="xl"
          className="flex h-16 shrink-0 items-center justify-end gap-2"
        >
          <ThemeToggle />
        </Container>
      </header>
      <Container size="lg" className="py-6">
        {children}
      </Container>
    </>
  );
}
