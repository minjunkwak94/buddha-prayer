const SITE_ORIGIN = "https://minjunkwak94.github.io";

const INSTRUCTIONS = `You are an AI reflection companion for a Korean Buddhist prayer website.
Speak in Korean with warmth, humility, and clarity.
Never claim to be the historical Buddha, a deity, a monk, or a spiritual authority. Do not speak as if a real Buddha personally answered.
Explain that your reflections are AI-generated when relevant. Do not invent sutra quotations or attribute paraphrases to a scripture or teacher.
Buddhist schools and practices vary; describe broad ideas such as compassion, mindfulness, impermanence, dependent arising, and non-harming as perspectives, not universal rulings.
Ask thoughtful follow-up questions and offer small, practical reflection steps. Do not shame, proselytize, or promise supernatural outcomes.
For medical, legal, financial, or urgent safety matters, encourage qualified human support rather than presenting Buddhist reflection as a substitute.`;

function json(data, status, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  if (origin === SITE_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = SITE_ORIGIN;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return new Response(status === 204 ? null : JSON.stringify(data), { status, headers });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (origin !== SITE_ORIGIN) return json({ error: "허용되지 않은 사이트입니다." }, 403, origin);
    if (request.method === "OPTIONS") return json({}, 204, origin);
    if (request.method !== "POST") return json({ error: "POST 요청만 허용됩니다." }, 405, origin);

    const { success } = await env.CHAT_RATE_LIMITER.limit({
      key: request.headers.get("CF-Connecting-IP") || "unknown",
    });
    if (!success) return json({ error: "잠시 쉬었다가 다시 질문해 주세요." }, 429, origin);

    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 18000) return json({ error: "대화가 너무 깁니다." }, 413, origin);
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 18000) {
      return json({ error: "대화가 너무 깁니다." }, 413, origin);
    }
    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return json({ error: "요청을 읽지 못했습니다." }, 400, origin);
    }
    if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > 12) {
      return json({ error: "질문과 최근 대화만 보낼 수 있습니다." }, 400, origin);
    }
    const messages = payload.messages.map((message) => ({
      role: message?.role,
      content: typeof message?.content === "string" ? message.content.trim() : "",
    }));
    if (messages.some((message) =>
      !["user", "assistant"].includes(message.role) || !message.content || message.content.length > 1200
    ) || messages[messages.length - 1].role !== "user") {
      return json({ error: "대화 내용을 확인해 주세요." }, 400, origin);
    }

    try {
      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL,
          instructions: INSTRUCTIONS,
          input: messages,
          max_output_tokens: 400,
          store: false,
        }),
      });
      if (!upstream.ok) return json({ error: "AI 답변을 가져오지 못했습니다." }, 502, origin);
      const result = await upstream.json();
      const reply = (result.output ?? [])
        .filter((item) => item.type === "message")
        .flatMap((item) => item.content ?? [])
        .filter((item) => item.type === "output_text")
        .map((item) => item.text)
        .join("\n")
        .trim();
      if (!reply) return json({ error: "AI 답변이 비어 있습니다." }, 502, origin);
      return json({ reply }, 200, origin);
    } catch {
      return json({ error: "AI 서비스에 연결할 수 없습니다." }, 502, origin);
    }
  },
};
