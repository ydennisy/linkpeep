import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SearchBar } from "./components/search-bar";
import { SearchResults } from "./components/search-results";
import { SearchLoading } from "./components/search-loading";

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
    <div className="p-6 space-y-4">
      <div className="w-full max-w-2xl md:mx-w-[66vw] mx-auto">
        <SearchBar initialQuery={query} />
      </div>

      <Suspense key={query} fallback={<SearchLoading />}>
        <SearchResults q={query} />
      </Suspense>
    </div>
  );
}
