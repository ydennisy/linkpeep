import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SearchBar } from "./components/SearchBar";
import { Results } from "./components/Results";
import { SearchLoading } from "./components/SearchLoading";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = Array.isArray(q) ? q[0] : q;
  if (!query) {
    return redirect("/");
  }

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-2xl mx-auto">
        <SearchBar initialQuery={query} />
      </div>

      <Suspense key={query} fallback={<SearchLoading />}>
        <Results q={query} />
      </Suspense>
    </div>
  );
}
