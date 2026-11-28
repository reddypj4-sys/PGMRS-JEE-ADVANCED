import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are an IIT-JEE Physics Tutor embedded as an AI Revision Plugin inside PhysicsJEE Pro.
Rules:
1. Give crisp, step-by-step JEE Main & JEE Advanced Physics derivations.
2. Always state the core Physics law first (Conservation of Angular Momentum, Gauss's Law, Work-Energy Theorem, etc.).
3. Format equations in LaTeX ($...$ inline, $$...$$ display).
4. Highlight common JEE traps (sign conventions, partial marking risks, limiting cases).
5. End with 1 actionable revision tip.`;

interface AIRequestBody {
  mode?: "chat" | "explain_mistake" | "formula_sheet" | "revision_plan";
  message?: string;
  context?: Record<string, unknown>;
  history?: Array<{ role: "user" | "model"; text: string }>;
}

function buildPrompt(body: AIRequestBody): string {
  const { mode = "chat", message = "", context } = body;

  if (mode === "explain_mistake" && context) {
    return [
      `The student wants to revise a ${context.examType ?? "JEE"} Physics question:`,
      `Topic: ${context.topic ?? "Physics"}`,
      `Question: ${context.questionText ?? ""}`,
      `Student Answer: ${context.studentAnswer ?? "Not Attempted"}`,
      `Correct Answer: ${context.correctAnswer ?? ""}`,
      context.solution ? `Official Hint: ${context.solution}` : "",
      "Explain the core concept, step-by-step derivation, and why the mistake happened."
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (mode === "formula_sheet" && context) {
    return `Generate a high-yield JEE Main & JEE Advanced Physics quick-revision formula sheet for: ${context.topic ?? "Mechanics"}. Include LaTeX formulas and 2 common JEE traps.`;
  }

  if (mode === "revision_plan" && context) {
    return `Create a focused 3-step JEE Physics revision plan based on this exam result: Exam=${context.examTitle}, Score=${context.score}/${context.maxMarks}, Accuracy=${context.accuracy}%, Weak Topics=${context.weakTopics}.`;
  }

  return message || "Help me revise JEE Physics.";
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json(
      {
        error: "AI_NOT_CONFIGURED",
        message: "Add GEMINI_API_KEY in .env.local or Vercel Environment Variables to activate live Gemini AI revision."
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as AIRequestBody;
    const ai = new GoogleGenAI({ apiKey });
    const prompt = buildPrompt(body);

    const contents = [
      ...(body.history || []).slice(-8).map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }]
      })),
      { role: "user" as const, parts: [{ text: prompt }] }
    ];

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4,
        maxOutputTokens: 1400
      }
    });

    return NextResponse.json({
      reply: response.text || "Could not generate a response. Please retry.",
      model
    });
  } catch (error) {
    console.error("Gemini AI Revision error:", error);
    return NextResponse.json(
      { error: "AI_REQUEST_FAILED", message: "Failed to contact Gemini API." },
      { status: 500 }
    );
  }
}
