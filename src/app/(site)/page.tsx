import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Container size="md" className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">aisearch</h1>
          <p className="text-xl text-muted-foreground">
            An AI powered search app, without the chat.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground">
          <p>
            Apps like ChatGPT have replaced traditional search for many people
            and use cases. Their ability to execute multiple queries and
            customize the contents of search results provide a clear improvement
            over traditional search apps since less time is spent clicking
            around links.
          </p>

          <div className="space-y-2">
            <p className="font-medium text-foreground">In short:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>
                Results are better - LLMs excel at taking intent and creating
                search phrases
              </li>
              <li>
                Results are summarized and made relevant based on your intent
              </li>
            </ul>
          </div>

          <p>
            However sometimes you just want the search results without too much
            LLM intelligence and yapping layered in. This is where{' '}
            <code className="text-foreground">aisearch</code> comes in - we use
            AI to generate quality queries and fetch results, but show you the
            results themselves and how each one helps you answer your query.
          </p>
        </div>

        <div className="flex gap-4 pt-4">
          <Button asChild size="lg">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/examples">See Examples</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
