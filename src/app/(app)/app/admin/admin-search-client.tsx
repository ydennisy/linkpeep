'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateSlug } from '@/lib/slug';
import {
  runAdminSearch,
  saveExampleQuery,
  type AdminSearchResult,
  type AdminSearchState,
  type SaveExamplesResponse,
} from './actions';

const initialSearchState: AdminSearchState = { query: '', results: [] };

function formatDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function formatDate(d: string | undefined | null) {
  if (!d) return undefined;
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d ?? undefined;
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(date);
}

export function AdminSearchClient() {
  const [query, setQuery] = React.useState('');
  const [slug, setSlug] = React.useState('');
  const [slugEdited, setSlugEdited] = React.useState(false);
  const [saveStatus, setSaveStatus] = React.useState<SaveExamplesResponse>();
  const [searchState, runSearchAction, isSearching] = React.useActionState(
    runAdminSearch,
    initialSearchState
  );
  const [isSaving, startSaving] = React.useTransition();

  React.useEffect(() => {
    if (!slugEdited) {
      setSlug(generateSlug(query));
    }
  }, [query, slugEdited]);

  React.useEffect(() => {
    if (searchState.query) {
      setQuery(searchState.query);
      if (!slugEdited) {
        setSlug(generateSlug(searchState.query));
      }
    }
  }, [searchState.query, slugEdited]);

  React.useEffect(() => {
    setSaveStatus(undefined);
  }, [searchState.results.length]);

  const handleSlugChange = (value: string) => {
    setSlugEdited(true);
    setSlug(generateSlug(value));
  };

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
    <div className="p-6 space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Admin search</h1>
        <p className="text-sm text-muted-foreground">
          Run a search, preview the answers, and snapshot them into the example tables.
        </p>
      </div>

      <form action={runSearchAction} className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="query">Search query</Label>
          <div className="flex flex-col gap-3 md:flex-row">
            <Input
              id="query"
              name="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What should we search for?"
              required
            />
            <Button
              type="submit"
              className="md:w-40"
              disabled={isSearching}
            >
              {isSearching ? 'Searching…' : 'Run search'}
            </Button>
          </div>
          {searchState.error && (
            <p className="text-sm text-destructive">{searchState.error}</p>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <Label htmlFor="slug">Slug</Label>
        <div className="flex flex-col gap-3 md:flex-row">
          <Input
            id="slug"
            value={slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            placeholder="auto-generated"
          />
          <Button
            type="button"
            variant="secondary"
            className="md:w-40"
            onClick={() => {
              setSlugEdited(false);
              setSlug(generateSlug(query));
            }}
          >
            Reset slug
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Automatically generated from the query (lowercase, dashes, no punctuation) —
          edit if you need to.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted-foreground">
          {results.length > 0 && searchState.query ? (
            <>Showing {results.length} result{results.length === 1 ? '' : 's'} for “{searchState.query}”.</>
          ) : (
            'Run a search to see results.'
          )}
        </div>
        <Button
          type="button"
          onClick={handleSave}
          disabled={
            isSaving ||
            isSearching ||
            !searchState.query ||
            !results.length
          }
        >
          {isSaving ? 'Saving…' : 'Save to examples'}
        </Button>
      </div>

      {saveStatus?.error && (
        <p className="text-sm text-destructive">{saveStatus.error}</p>
      )}
      {saveStatus?.success && (
        <p className="text-sm text-green-600">{saveStatus.success}</p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((r) => (
            <Card key={r.id} className="border-muted/60">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg leading-tight">{r.title}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <span className="font-medium">{formatDomain(r.url)}</span>
                  {r.publishedDate && (
                    <>
                      <span className="text-muted-foreground/60">•</span>
                      <time className="text-muted-foreground">
                        {formatDate(r.publishedDate)}
                      </time>
                    </>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs text-muted-foreground truncate">
                  {r.url}
                </div>
                <div
                  className="text-sm search-answer"
                  dangerouslySetInnerHTML={{ __html: r.answer }}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
