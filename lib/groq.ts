import Groq from "groq-sdk";

// We create a single instance of the client.
// We must not expose this to the client-side code to avoid leaking the API key.
const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.warn("GROQ_API_KEY environment variable is not set.");
}

export const groq = new Groq({
  apiKey: apiKey || "dummy-key", // Fallback to avoid crashing on build, though requests will fail
});

// Use this model globally for the app
// llama-3.1-8b-instant: 500k TPD (vs 100k for 70b-versatile) — fast and sufficient for this task
export const GROQ_MODEL = "llama-3.1-8b-instant";
