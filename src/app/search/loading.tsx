import { Spinner } from "@/components/ui/spinner";
import { SearchBar } from "./SearchBar";

export default async function Loading() {
  return (
    <div className="p-6 space-y-6">
      <div className="max-w-2xl mx-auto">
        <SearchBar initialQuery="" />
      </div>

      <div className="max-w-2xl mx-auto flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    </div>
  );
}
