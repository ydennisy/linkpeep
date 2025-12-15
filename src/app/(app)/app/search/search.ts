import "server-only";
import { randomUUID } from "node:crypto";
import * as z from "zod";
import Exa from "exa-js";
import { GoogleGenAI } from "@google/genai";
import { config } from "@/config";
import { db, schema } from "@/db";

const exa = new Exa(config.exaApiKey);
const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });

const answerSchema = z.object({
  answer: z.string().describe("How the webpage answers the query."),
  relevant: z
    .boolean()
    .describe("Set to true only if the webpage is relevant to the query."),
});

async function getAnswer(
  query: string,
  result: { title: string; text: string }
) {
  const prompt =
    `Given the following query: ${query}` +
    `And this webpage title: ${result.title}` +
    `and webpage content: ${result.text}` +
    "Answer the query using ONLY the content if possible to do so.";

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(answerSchema),
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error("Gemini returned an empty response");
  }

  return answerSchema.parse(JSON.parse(responseText));
}

async function exaSearch(query: string) {
  const result = await exa.search(query, { numResults: 5 });
  return result;
}

export async function search(query: string, opts: { userId: string }) {
  const id = randomUUID();
  await db
    .insert(schema.queriesTable)
    .values({ id, query, userId: opts.userId });
  const exaResults = await exaSearch(query);

  const results = await Promise.all(
    exaResults.results.map(async (result) => {
      const { id, title, text, url, publishedDate } = result;
      const normalizedTitle = title ?? "Untitled";
      const { answer, relevant } = await getAnswer(query, {
        title: normalizedTitle,
        text,
      });

      return {
        id,
        title: normalizedTitle,
        text,
        url,
        publishedDate,
        answer,
        relevant,
      };
    })
  );

  return results.filter((a) => a.relevant);
}
