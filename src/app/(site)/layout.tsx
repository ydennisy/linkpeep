import { ThemeToggle } from '@/components/theme-toggle';
import { Container } from '@/components/container';
import { Logo } from '@/components/logo';
import Link from 'next/link';

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="bg-background sticky top-0 border-b">
        <Container
          size="xl"
          className="flex h-16 shrink-0 items-center justify-between gap-2"
        >
          <Link href="/" className="flex items-center gap-2">
            <Logo width={32} height={32} className="h-8 w-8" />
            <span className="text-lg font-semibold">linkpeep</span>
          </Link>
          <ThemeToggle />
        </Container>
      </header>
      <Container size="lg" className="py-6">
        {children}
      </Container>
    </>
  );
}
