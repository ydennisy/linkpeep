"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

export function SearchBar({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = React.useState(initialQuery);

  // If user navigates and q changes, keep input in sync.
  React.useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function submit() {
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <InputGroup>
      <InputGroupInput
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        }}
        placeholder="Search..."
      />
      <InputGroupAddon
        role="button"
        tabIndex={0}
        onClick={(e) => {
          e.preventDefault();
          submit();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            submit();
          }
        }}
        className="cursor-pointer"
        aria-label="Search"
      >
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
