import { NextResponse } from "next/server";

const ALLOWED_TONES = ["Flirty", "Funny", "Romantic", "Casual"];

export async function POST(request) {
  try {
    console.log("API HIT");
    const body = await request.json().catch(() => null);
    const message = body?.message?.toString().trim();
    const tone = body?.tone?.toString().trim();

    console.log("Message:", message);
    console.log("Tone:", tone);

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    if (!tone || !ALLOWED_TONES.includes(tone)) {
      return NextResponse.json(
        { error: `Tone must be one of: ${ALLOWED_TONES.join(", ")}.` },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.log("USING FALLBACK MODE");
      const mock = "Hey, that's interesting 😄 tell me more!";
      return NextResponse.json({ reply: mock, mock: true });
    }

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const userPrompt = `
You are a confident, natural texter.

Reply to this message in a ${tone} way:
"${message}"

Rules:
- Sound human, not AI
- No generic lines like "that's interesting"
- Keep it short and engaging
- Match the vibe of the message
- Add personality if flirty

Examples:
"hey how are you" →
"Better now that you texted 😉 what about you?"

ONLY return the reply.
`;

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: userPrompt }],
        temperature: 0.8,
        max_tokens: 120,
      }),
    });

    if (!openaiRes.ok) {
      const errText = await openaiRes.text();
      let detail = errText;
      try {
        const parsed = JSON.parse(errText);
        detail = parsed?.error?.message || errText;
      } catch {
        // keep raw text
      }
      return NextResponse.json(
        { error: `OpenAI request failed: ${detail}` },
        { status: openaiRes.status }
      );
    }

    const data = await openaiRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "OpenAI returned no reply." },
        { status: 502 }
      );
    }

    console.log("AI RESPONSE:", reply);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[api/generate] error:", err);
    return NextResponse.json(
      { error: err?.message || "Unknown server error." },
      { status: 500 }
    );
  }
}
