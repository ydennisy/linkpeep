import "server-only";
import * as z from "zod";
import Exa from "exa-js";
import { GoogleGenAI } from "@google/genai";

const EXA_API_KEY = process.env.EXA_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const exa = new Exa(EXA_API_KEY);
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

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

  const a = answerSchema.parse(JSON.parse(response.text));
  return a.answer;
}

async function exaSearch(query: string) {
  const result = await exa.search(query, { numResults: 5 });
  return result;
}

export async function search(query: string) {
  const exaResults = await exaSearch(query);
  const results = [];
  for (const result of exaResults.results) {
    const { id, title, text, url, publishedDate } = result;
    const answer = await getAnswer(query, { title, text });
    results.push({ id, title, text, url, publishedDate, answer });
  }
  return results;
}
