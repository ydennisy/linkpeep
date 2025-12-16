import { Container } from '@/components/container';
import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { requireSession } from '@/lib/session';
import { Settings } from 'lucide-react';
import Link from 'next/link';

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireSession();
  return (
    <>
      <header className="bg-background sticky top-0 border-b">
        <Container
          size="xl"
          className="flex h-16 shrink-0 items-center justify-between gap-2"
        >
          <Link href="/app/search" className="flex items-center gap-2">
            <Logo width={32} height={32} className="h-8 w-8" />
            <span className="text-lg font-semibold">aisearch</span>
          </Link>
          <div className="flex items-center gap-2">
            {session && (
              <Button
                asChild
                variant="outline"
                size="icon"
                className="relative rounded-full"
                aria-label="Open settings"
              >
                <Link href="/app/settings">
                  <Settings className="h-[1.2rem] w-[1.2rem]" />
                  <span className="sr-only">Open settings</span>
                </Link>
              </Button>
            )}
            <ThemeToggle />
          </div>
        </Container>
      </header>
      <Container size="lg" className="py-6">
        {children}
      </Container>
    </>
  );
}
