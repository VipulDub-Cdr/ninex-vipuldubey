import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.warn("GROQ_API_KEY environment variable is not set.");
}

export const groq = new Groq({
  apiKey: apiKey || "dummy-key",
});
export const GROQ_MODEL = "llama-3.1-8b-instant";
