import { redirect } from "next/navigation";
import { search } from "./search";
import { SearchBar } from "./SearchBar";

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
  const { result } = await search(query);

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-2xl mx-auto">
        <SearchBar initialQuery={query} />
      </div>

      <div className="max-w-2xl mx-auto">
        <ul className="space-y-2">
          {result.map((r) => (
            <li key={r.id} className="border rounded-lg p-4">
              <h3 className="font-medium">{r.title}</h3>
              <a className="text-sm underline" href={r.url}>
                {r.url}
              </a>
              <div className="text-xs text-muted-foreground">
                <time>{r.publishedDate}</time>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
