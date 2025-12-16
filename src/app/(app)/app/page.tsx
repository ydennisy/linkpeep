'use client';

import { SearchBar } from './search/components/search-bar';

export default function Page() {
  return (
    <div
      className="grid place-items-center"
      style={{ minHeight: 'calc(100vh - 4rem)' }}
    >
      <div className="w-full max-w-2xl">
        <div className="space-y-3">
          <SearchBar initialQuery="" size="large" />
          <p className="text-center text-sm text-muted-foreground">
            Type whatever you want and hit enter
          </p>
        </div>
      </div>
    </div>
  );
}
