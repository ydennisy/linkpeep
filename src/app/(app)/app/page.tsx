"use client";

import { SearchBar } from "./search/components/search-bar";

export default function Page() {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="w-full max-w-2xl md:mx-w-[66vw]">
        <SearchBar initialQuery="" size="large" />
      </div>
    </div>
  );
}
