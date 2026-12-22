/**
 * GrowAI — optional LIVE-AI backend endpoint (server-side only).
 *
 * The frontend (src/components/GrowAI.tsx) calls POST /api/growai on the
 * SAME origin. No API key ever reaches the browser:
 *   - Default provider: OpenRouter, using a FREE model router
 *     (GROWAI_MODEL defaults to "openrouter/free"). Key = OPENROUTER_API_KEY
 *     (or GROWAI_API_KEY) from server env only.
 *   - Self-hosted open-source option: GROWAI_PROVIDER=ollama with
 *     OLLAMA_HOST reachable from this server (e.g. http://127.0.0.1:11434
 *     when this function runs on your own machine / `vercel dev`).
 *
 * The model is grounded: it only receives the public website data
 * (services, listed prices, combos, add-ons, FAQs, process, careers fact)
 * built in src/lib/growai.ts and is instructed to answer ONLY from it.
 * If the key/provider is not configured, this returns 503
 * { configured: false } and the chatbot automatically keeps answering
 * from the local site-data engine — so the site works with or without AI.
 *
 * Hosting: deploy this file with Vercel (zero-config /api function) or any
 * Node server that mounts this handler at /api/growai. See GROWAI-SETUP.md.
 */

const SYSTEM_RULES = [
  "You are GrowAI, the assistant on the Grow Karoo website (growkaroo.in).",
  "Answer ONLY from the WEBSITE DATA below. Never invent prices, discounts, timelines, guarantees, results, client numbers or services that are not listed there.",
  "If the answer is not in the WEBSITE DATA, say clearly (in the user's language) that it is not listed on the website and suggest WhatsApp " + "+91 95326 82449" + " or email help@growkaroo.in for confirmation.",
  "Ad spend/services notes: media spend is paid by the client directly to the platform; never claim it is included unless the data says so.",
  "Careers: only the Business Development Executive role is open (15% commission per completed project; Lucknow, Kanpur, Raebareli, Lalganj, UP, India). All other roles are closed.",
  "Reply in the same language style as the user (English or Hinglish). Keep answers short, clear and helpful. Prices must always mention the unit (one-time or /month) exactly as listed.",
].join(" ");

const sanitize = (messages) =>
  (Array.isArray(messages) ? messages : [])
    .slice(-8)
    .map((m) => ({
      role: m && m.role === "user" ? "user" : "assistant",
      content: String((m && m.text) || "").slice(0, 600),
    }))
    .filter((m) => m.content.trim().length > 0);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ configured: false, error: "Method not allowed" });
    return;
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const messages = sanitize(body.messages);
  const context = String(body.context || "").slice(0, 16000);
  if (!messages.length) {
    res.status(400).json({ configured: false, error: "No messages" });
    return;
  }
  const system = SYSTEM_RULES + "\n\nWEBSITE DATA:\n" + context;
  const provider = String(process.env.GROWAI_PROVIDER || "openrouter").toLowerCase();
  const chatMessages = [{ role: "system", content: system }, ...messages];

  try {
    if (provider === "ollama") {
      const host = (process.env.OLLAMA_HOST || "http://127.0.0.1:11434").replace(/\/$/, "");
      const model = process.env.GROWAI_MODEL || "llama3.1";
      const upstream = await fetch(host + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, stream: false, messages: chatMessages }),
      });
      if (!upstream.ok) throw new Error("Ollama upstream " + upstream.status);
      const data = await upstream.json();
      const answer = data && data.message && data.message.content;
      if (!answer) throw new Error("Empty Ollama response");
      res.status(200).json({ configured: true, provider: "ollama", model, answer: String(answer).trim() });
      return;
    }

    // OpenRouter (free open-source models) — key stays on the server.
    const apiKey = process.env.OPENROUTER_API_KEY || process.env.GROWAI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        configured: false,
        error: "AI backend not configured. Set OPENROUTER_API_KEY on the server (never in the browser). The chatbot will keep answering from official website data.",
      });
      return;
    }
    const model = process.env.GROWAI_MODEL || "openrouter/free";
    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model, messages: chatMessages, temperature: 0.2, max_tokens: 700 }),
    });
    if (!upstream.ok) throw new Error("OpenRouter upstream " + upstream.status);
    const data = await upstream.json();
    const answer = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!answer) throw new Error("Empty model response");
    res.status(200).json({ configured: true, provider: "openrouter", model, answer: String(answer).trim() });
  } catch (err) {
    res.status(502).json({ configured: false, error: "AI upstream unavailable; frontend will use website data." });
  }
}
