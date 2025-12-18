'use server';

import { eq } from 'drizzle-orm';
import { search } from '@/app/(app)/app/search/search';
import { db, schema } from '@/db';
import { getAdminSessionOrThrow } from '@/lib/admin';
import { generateSlug } from '@/lib/slug';

export type AdminSearchResult = {
  id: string;
  title: string;
  url: string;
  publishedDate?: string | null;
  answer: string;
};

export type AdminSearchState = {
  query: string;
  results: AdminSearchResult[];
  error?: string;
};

export async function runAdminSearch(
  _prevState: AdminSearchState,
  formData: FormData
): Promise<AdminSearchState> {
  const rawQuery = (formData.get('query') ?? '').toString().trim();
  if (!rawQuery) {
    return { query: '', results: [], error: 'Enter a query to search.' };
  }

  try {
    const session = await getAdminSessionOrThrow();
    const searchResponse = await search(rawQuery, {
      userId: session.user.id,
      skipLimit: true,
    });

    if (searchResponse.status !== 'ok') {
      return {
        query: rawQuery,
        results: [],
        error: 'Unable to run search right now. Please try again.',
      };
    }

    return { query: rawQuery, results: searchResponse.results };
  } catch (error) {
    console.error('Admin search failed:', error);
    return {
      query: rawQuery,
      results: [],
      error: 'Something went wrong while running the search.',
    };
  }
}

export type SaveExamplesResponse = {
  error?: string;
  success?: string;
};

export async function saveExampleQuery(
  formData: FormData
): Promise<SaveExamplesResponse> {
  try {
    await getAdminSessionOrThrow();
  } catch (error) {
    console.error('Admin save failed:', error);
    return { error: 'You are not authorized to save examples.' };
  }

  const normalizedSlug = generateSlug((formData.get('slug') ?? '').toString());
  const query = (formData.get('query') ?? '').toString().trim();
  const rawResults = (formData.get('results') ?? '').toString();

  if (!query) {
    return { error: 'Query is required before saving.' };
  }

  if (!normalizedSlug) {
    return { error: 'Slug cannot be empty.' };
  }

  let parsedResults: AdminSearchResult[];
  try {
    parsedResults = JSON.parse(rawResults) as AdminSearchResult[];
  } catch (error) {
    console.error('Failed to parse results payload:', error);
    return { error: 'Could not read search results payload.' };
  }

  if (!Array.isArray(parsedResults) || parsedResults.length === 0) {
    return { error: 'Run a search to generate results before saving.' };
  }

  try {
    const existing = await db
      .select({ id: schema.exampleQueries.id })
      .from(schema.exampleQueries)
      .where(eq(schema.exampleQueries.slug, normalizedSlug))
      .limit(1);

    let exampleId: number | undefined = existing[0]?.id;

    if (exampleId) {
      await db
        .update(schema.exampleQueries)
        .set({ query })
        .where(eq(schema.exampleQueries.id, exampleId));

      await db
        .delete(schema.exampleQueryResults)
        .where(eq(schema.exampleQueryResults.exampleId, exampleId));
    } else {
      await db.insert(schema.exampleQueries).values({
        slug: normalizedSlug,
        query,
      });

      const created = await db
        .select({ id: schema.exampleQueries.id })
        .from(schema.exampleQueries)
        .where(eq(schema.exampleQueries.slug, normalizedSlug))
        .limit(1);

      exampleId = created[0]?.id;
    }

    if (!exampleId) {
      return { error: 'Unable to determine example ID after saving.' };
    }

    await db.insert(schema.exampleQueryResults).values(
      parsedResults.map((result) => ({
        exampleId,
        createddAt: new Date(),
        url: result.url,
        title: result.title,
        publishedDate: result.publishedDate ?? null,
        answer: result.answer,
      }))
    );

    return {
      success: `Saved ${parsedResults.length} result${
        parsedResults.length === 1 ? '' : 's'
      } to "${normalizedSlug}".`,
    };
  } catch (error) {
    console.error('Failed to save example query:', error);
    return { error: 'Could not save the example query. Please try again.' };
  }
}
