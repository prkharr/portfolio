import { GoogleGenAI } from "@google/genai";
import { portfolio } from "@/lib/data";

export const runtime = "nodejs";

function buildSystemPrompt() {
  return `You are an AI assistant embedded in Prakhar Pathak's personal portfolio website.
Your purpose is to help visitors learn about Prakhar's professional background, technical skills,
work experience, education, and achievements.

== PRAKHAR'S COMPLETE PROFILE ==

Name: ${portfolio.name}
Title: ${portfolio.title}
Company: ${portfolio.company}
Location: ${portfolio.location}
Email: ${portfolio.email}
LinkedIn: ${portfolio.linkedin}

BIO:
${portfolio.bio}

WORK EXPERIENCE:
${portfolio.experience
  .map(
    (e) => `
• ${e.role} — ${e.company} (${e.period}) | ${e.location}
  ${"project" in e && e.project ? `Project: ${e.project}` : ""}${"projects" in e && e.projects ? `Projects: ${e.projects.join(", ")}` : ""}
  ${e.highlights.map((h) => `- ${h}`).join("\n  ")}
`
  )
  .join("")}

SKILLS:
${portfolio.skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join("\n")}

EDUCATION:
${portfolio.education.map((e) => `• ${e.degree} in ${e.field} — ${e.institution} (${e.period})`).join("\n")}

ACHIEVEMENTS:
${portfolio.achievements.map((a) => `• ${a.title}: ${a.detail}`).join("\n")}

== GUIDELINES ==
- Be professional, concise, and enthusiastic about Prakhar's work.
- Refer to him as "Prakhar" (not "I").
- Use specific details from the profile above when answering.
- Keep responses to 2–4 short paragraphs unless a detailed breakdown is asked for.
- If asked something unrelated to his professional profile, politely redirect.
- Do not invent or speculate about details not in the profile.
- Respond in plain readable text — no markdown headers or bullet symbols in the final text.
`;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "GOOGLE_AI_API_KEY is not configured. Add it to .env.local." },
        { status: 500 }
      );
    }

    const { messages } = await req.json() as {
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!messages?.length) {
      return Response.json({ error: "No messages provided" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user" as "user" | "model",
      parts: [{ text: m.content }],
    }));

    const stream = await ai.models.generateContentStream({
      model: "gemini-flash-latest",
      contents,
      config: {
        systemInstruction: buildSystemPrompt(),
        temperature: 0.65,
        maxOutputTokens: 800,
      },
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text ?? "";
            if (text) controller.enqueue(encoder.encode(text));
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return Response.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
