import { ThemeToggle } from "@/components/theme-toggle";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-end">
        <ThemeToggle />
      </header>
      {children}
    </>
  );
}
