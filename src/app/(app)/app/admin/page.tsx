'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SearchResultList } from '@/components/search-result-list';
import { generateSlug } from '@/lib/slug';
import { CheckCircle2, XCircle } from 'lucide-react';
import {
  runAdminSearch,
  saveExampleQuery,
  type AdminSearchResult,
  type AdminSearchState,
  type SaveExamplesResponse,
} from './actions';

const initialSearchState: AdminSearchState = { query: '', results: [] };

export default function Page() {
  const [query, setQuery] = React.useState('');
  const [slug, setSlug] = React.useState('');
  const [saveStatus, setSaveStatus] = React.useState<SaveExamplesResponse>();
  const [searchState, runSearchAction, isSearching] = React.useActionState(
    runAdminSearch,
    initialSearchState
  );
  const [isSaving, startSaving] = React.useTransition();

  React.useEffect(() => {
    setSlug(generateSlug(query));
  }, [query]);

  React.useEffect(() => {
    setSaveStatus(undefined);
  }, [searchState.results.length]);

  const handleSave = () => {
    const trimmedQuery = searchState.query.trim();
    const normalizedSlug = generateSlug(slug);

    if (!trimmedQuery) {
      setSaveStatus({ error: 'Run a search first.' });
      return;
    }

    if (!normalizedSlug) {
      setSaveStatus({ error: 'Slug cannot be empty.' });
      setSlug(normalizedSlug);
      return;
    }

    if (!searchState.results.length) {
      setSaveStatus({ error: 'No results to save yet.' });
      return;
    }

    setSlug(normalizedSlug);
    startSaving(async () => {
      const formData = new FormData();
      formData.append('query', trimmedQuery);
      formData.append('slug', normalizedSlug);
      formData.append('results', JSON.stringify(searchState.results));

      const response = await saveExampleQuery(formData);
      setSaveStatus(response);
    });
  };

  const results = searchState.results as AdminSearchResult[];

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Run a search query, preview the results, and save them as example queries for the marketing website.
      </p>

      <form action={runSearchAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="query" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Search Query
          </Label>
          <div className="flex gap-2">
            <Input
              id="query"
              name="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter search query..."
              className="font-mono"
              required
            />
            <Button type="submit" disabled={isSearching}>
              {isSearching ? 'Searching…' : 'Search'}
            </Button>
          </div>
          {searchState.error && (
            <p className="text-sm text-destructive">{searchState.error}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            URL Slug
          </Label>
          <Input
            id="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="auto-generated-from-query"
            className="font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Auto-generated from query. Edit to customize URL path.
          </p>
        </div>
      </form>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted-foreground">
          {results.length > 0 && searchState.query ? (
            <>
              Showing {results.length} result{results.length === 1 ? '' : 's'}{' '}
              for “{searchState.query}”.
            </>
          ) : (
            'Run a search to see results.'
          )}
        </div>
        <Button
          type="button"
          onClick={handleSave}
          disabled={
            isSaving || isSearching || !searchState.query || !results.length
          }
        >
          {isSaving ? 'Saving…' : 'Save to examples'}
        </Button>
      </div>

      {saveStatus?.error && (
        <Alert variant="destructive">
          <XCircle />
          <AlertDescription>{saveStatus.error}</AlertDescription>
        </Alert>
      )}
      {saveStatus?.success && (
        <Alert>
          <CheckCircle2 className="text-green-600" />
          <AlertDescription className="text-green-600">
            {saveStatus.success}
          </AlertDescription>
        </Alert>
      )}

      {results.length > 0 && (
        <SearchResultList results={results} className="w-full max-w-none" />
      )}
    </div>
  );
}
