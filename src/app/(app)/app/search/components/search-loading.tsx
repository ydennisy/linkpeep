import { Container } from '@/components/container';
import { Spinner } from '@/components/ui/spinner';

export function SearchLoading() {
  return (
    <Container size="md" className="py-12 flex justify-center">
      <Spinner className="size-8" />
    </Container>
  );
}
