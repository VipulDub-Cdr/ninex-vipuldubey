import { NextResponse } from "next/server";
import { groq, GROQ_MODEL } from "@/lib/groq";
import { awsCatalog } from "@/lib/catalog";

export async function POST(req: Request) {
  try {
    const { answers } = await req.json();

    if (!answers || !Array.isArray(answers)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // Send only id+name+category to reduce token usage (~80% smaller than full catalog)
    const catalogSummary = awsCatalog.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
    }));

    const systemPrompt = `You are a senior AWS solutions architect. Based on a user's 10-question quiz answers, recommend 3 AWS services that best match their needs.

AWS Service Catalog (id, name, category):
${JSON.stringify(catalogSummary)}

Quiz answers:
${JSON.stringify(answers)}

Rules:
- Recommend exactly 3 services from the catalog
- Map each recommendation directly to the user's stated answers
- Assign a fit score 0-100
- Include one actionable "getting started" tip per service

Respond ONLY in this exact JSON:
{"persona":"2-3 word role label","summary":"2 sentences about what they need","recommendations":[{"serviceId":"catalog id","serviceName":"name","fitScore":90,"whyItFits":"reason","gettingStarted":"first step"}]}`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "system", content: systemPrompt }],
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 600,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content || "";
    try {
      const parsed = JSON.parse(content.replace(/```json/gi, "").replace(/```/gi, "").trim());
      return NextResponse.json(parsed);
    } catch {
      console.error("Failed to parse Groq response:", content);
      return NextResponse.json({ error: "Failed to parse recommendation data" }, { status: 500 });
    }

  } catch (error) {
    console.error("Error in recommend route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
