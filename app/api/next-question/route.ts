import { NextResponse } from "next/server";
import { groq, GROQ_MODEL } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { answers, questionNumber } = await req.json();

    if (!answers || typeof questionNumber !== "number") {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // Keep prompt lean — no catalog dump needed for question generation
    const systemPrompt = `You are an AWS solutions advisor running an adaptive 10-question quiz to identify which AWS services best match the user's needs.

Rules:
- Ask ONE clear question at a time
- Provide exactly 4 short answer options
- Each question builds on previous answers to narrow the user's profile
- Never repeat a question already asked
- Cover: role/background, use case, scale, technical level, budget, and pain points
- Keep language conversational, not jargon-heavy

Respond ONLY in this exact JSON format:
{"question":"...","options":["...","...","...","..."],"reasoning":"..."}`;

    const userMessage = `Question #${questionNumber}/10\nPrevious answers: ${JSON.stringify(answers)}\n\nGenerate the next question.`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      model: GROQ_MODEL,
      temperature: 0.7,
      max_tokens: 300,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content || "";
    try {
      const parsed = JSON.parse(content.replace(/```json/gi, "").replace(/```/gi, "").trim());
      return NextResponse.json(parsed);
    } catch {
      console.error("Failed to parse Groq response:", content);
      return NextResponse.json({ error: "Failed to parse question data" }, { status: 500 });
    }

  } catch (error) {
    console.error("Error in next-question route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
