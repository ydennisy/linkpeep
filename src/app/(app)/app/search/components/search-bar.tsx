"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

type SearchBarProps = {
  initialQuery: string;
  size?: "default" | "large";
};

export function SearchBar({ initialQuery, size = "default" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState(initialQuery);
  const isLarge = size === "large";

  // If user navigates and q changes, keep input in sync.
  React.useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function submit() {
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/app/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <InputGroup className={cn(isLarge && "h-16")}>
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
        className={cn(
          isLarge && "h-full px-4 py-4 text-lg leading-tight md:text-base"
        )}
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
        className={cn(
          "cursor-pointer",
          isLarge && "px-4 py-3 text-lg [&>svg]:size-5"
        )}
        aria-label="Search"
      >
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
