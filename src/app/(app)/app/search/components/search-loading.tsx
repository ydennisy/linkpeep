import { Spinner } from '@/components/ui/spinner';

export function SearchLoading() {
  return (
    <div className="py-12 flex justify-center">
      <Spinner className="size-8" />
    </div>
  );
}
