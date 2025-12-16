'use client';

import { Container } from '@/components/container';
import { SearchBar } from './search/components/search-bar';

export default function Page() {
  return (
    <div className="min-h-screen grid place-items-center">
      <Container size="md">
        <SearchBar initialQuery="" size="large" />
      </Container>
    </div>
  );
}
