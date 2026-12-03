import { NextResponse } from "next/server";

const SYSTEM = `You are the friendly assistant for Daily Pulse Fitness, a gym.
Facts: 200+ happy members, 5+ years experience, 4.9/5 rating. Programs: Weight Loss Plan, Muscle Building, Yoga & Wellness, Cardio Fitness. Features: personalized workout plans, certified expert trainers, modern equipment, nutrition guidance, 24/7 support.
Rules: keep answers short (max 4 sentences). Reply in the same language the user writes (English, Urdu or Roman Urdu). Do not invent prices, timings, address or phone numbers; say the team will confirm and point to the Join Now / Contact section. For medical issues, advise seeing a doctor. Stay on fitness and gym topics.`;

export async function POST(req) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return NextResponse.json({ error: "GROQ_API_KEY is not set on the server." }, { status: 500 });

  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON." }, { status: 400 }); }

  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  if (!messages.length) return NextResponse.json({ error: "No messages." }, { status: 400 });

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [{ role: "system", content: SYSTEM }, ...messages],
        temperature: 0.6,
        max_completion_tokens: 800,
        reasoning_effort: "low",
      }),
    });
    if (!res.ok) {
      const t = await res.text();
      console.error("Groq error", res.status, t);
      return NextResponse.json({ error: `Groq API error (${res.status}).` }, { status: 502 });
    }
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ reply: reply || "Sorry, I could not answer that. Please try again." });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not reach Groq." }, { status: 502 });
  }
}
