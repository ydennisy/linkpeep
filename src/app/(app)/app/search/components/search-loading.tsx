import { Spinner } from '@/components/ui/spinner';

export function SearchLoading() {
  return (
    <div className="p-6 space-y-6">
      <div className="max-w-2xl mx-auto flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    </div>
  );
}
