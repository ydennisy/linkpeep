import { randomUUID } from 'node:crypto';
import * as z from 'zod';
import Exa from 'exa-js';
import { GoogleGenAI } from '@google/genai';
import { unstable_cache } from 'next/cache';
import markdownit from 'markdown-it';
import { eq, sql } from 'drizzle-orm';
import { config } from '@/config';
import { db, schema } from '@/db';

export const MAX_SEARCHES_PER_USER = 10;

const exa = new Exa(config.exaApiKey);
const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
const md = markdownit({ breaks: true });

const answerSchema = z.object({
  answer: z.string().describe('How the webpage answers the query.'),
  relevant: z
    .boolean()
    .describe('Set to true only if the webpage is relevant to the query.'),
});

async function getAnswer(
  query: string,
  result: { title: string; text: string }
) {
  const prompt = [
    `Given the following query: ${query}`,
    `Webpage title: ${result.title}`,
    `Webpage content: ${result.text}`,
    'Answer the query using ONLY the content if possible to do so.',
    'The "answer" field must be Markdown with clear paragraphs, blank lines between sections, and proper lists when outlining steps.',
    'Use fenced code blocks (e.g. ```yaml```) for multi-line snippets. Do not collapse everything into a single paragraph.',
  ].join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseJsonSchema: z.toJSONSchema(answerSchema),
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error('Gemini returned an empty response');
  }

  return answerSchema.parse(JSON.parse(responseText));
}

async function exaSearch(query: string) {
  const result = await exa.search(query, { numResults: 10 });
  return result;
}

// Cache Exa responses across users for 30 minutes.
const cachedExaSearch = unstable_cache(exaSearch, ['exa-search'], {
  revalidate: 60 * 30,
  tags: ['exa-search'],
});

// Cache LLM answers for 6 hours; key off query + document identity + text.
const cachedAnswer = unstable_cache(
  async (query: string, title: string, text: string) => {
    return getAnswer(query, { title, text });
  },
  ['answer'],
  { revalidate: 60 * 60 * 6, tags: ['answer'] }
);

export type SearchResult = {
  id: string;
  title: string;
  text: string;
  url: string;
  publishedDate?: string | null;
  answer: string;
  relevant: boolean;
};

export type SearchResponse =
  | {
      status: 'ok';
      results: SearchResult[];
      used: number;
      remaining: number;
    }
  | { status: 'limit'; used: number; remaining: number };

type SearchOptions = { userId: string | null; skipLimit?: boolean };

export async function search(
  query: string,
  opts: SearchOptions
): Promise<SearchResponse> {
  const { userId, skipLimit = false } = opts;
  let used = 0;

  // TODO: fix this API, we use this in a script which is why we allow a `null` user
  if (userId) {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(schema.queriesTable)
      .where(eq(schema.queriesTable.userId, userId));

    used = count;

    if (!skipLimit && used >= MAX_SEARCHES_PER_USER) {
      return { status: 'limit', used, remaining: 0 };
    }

    const id = randomUUID();
    await db
      .insert(schema.queriesTable)
      .values({ id, createdAt: new Date(), query, userId });

    used += 1;
  }

  const exaResults = await cachedExaSearch(query);

  const results = await Promise.all(
    exaResults.results.map(async (result) => {
      const { id, title, text, url, publishedDate } = result;
      const normalizedTitle = title ?? 'Untitled';
      const { answer, relevant } = await cachedAnswer(
        query,
        normalizedTitle,
        text
      );

      return {
        id,
        title: normalizedTitle,
        text,
        url,
        publishedDate,
        answer: md.render(answer),
        relevant,
      };
    })
  );

  const filteredResults = results.filter((a) => a.relevant);
  const remaining = Math.max(MAX_SEARCHES_PER_USER - used, 0);

  return { status: 'ok', results: filteredResults, used, remaining };
}
