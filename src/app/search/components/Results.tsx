import { search } from "../search";

export async function Results({ q }: { q: string }) {
  const { result } = await search(q);

  return (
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
  );
}
