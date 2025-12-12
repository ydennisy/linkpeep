import "server-only";
import Exa from "exa-js";

const EXA_API_KEY = process.env.EXA_API_KEY;

const exa = new Exa(EXA_API_KEY);

async function exaSearch(query: string) {
  const result = await exa.search(query);
  return result;
}

export async function search(query: string) {
  const exaResults = await exaSearch(query);
  return { result: exaResults.results };
}
