# GrowAI + Careers — Setup Notes (updated Grow Karoo project)

This update adds **only** new features to the existing Grow Karoo website.
The original pages, design, routes and data files are unchanged except for:

- `src/data/site.ts` — Careers added to `NAV` (navbar + mobile menu).
- `src/pages/Careers.tsx` — rewritten: only **Business Development Executive** is open.
- `src/components/GrowAI.tsx` + `src/lib/growai.ts` — new GrowAI chatbot (above the WhatsApp button).
- `src/components/Layout.tsx` / `Floating.tsx` — GrowAI mounted; back-to-top moved above it.
- `api/growai.js` — OPTIONAL server endpoint for live AI (see below).

---

## 1. Careers page (`/careers`)

- Only role open: **Business Development Executive (Freelance Growth Partner)**.
- **15% commission per completed project.** Examples on the page use real
  package prices from the website (Starter Website ₹14,999 → ₹2,250;
  Business Website ₹29,999 → ₹4,500; MVP App ₹49,999 → ₹7,500; all rounded).
  There is also an interactive commission calculator.
- Locations: **Lucknow, Kanpur, Raebareli, Lalganj, UP, India.**
- All other department roles are shown as **closed** (no apply button).
- **Apply Now form:** full name, WhatsApp/mobile, email, city/location,
  background and "about yourself" — on submit it opens WhatsApp to the
  website's number **+91 95326 82449** (`src/lib/format.ts` → `wa()`) with
  every form detail in the message. No backend or resume upload needed.

## 2. GrowAI chatbot — two modes

### Mode A (default): official site-data mode — no backend needed

`src/components/GrowAI.tsx` + `src/lib/growai.ts` answer questions locally
from the website's own data files (`src/data/services*`, `company.ts`,
`faq.ts`, `site.ts`): all 10 services, listed package prices, growth
stacks, add-ons, timelines, process, contact and careers facts.

- Works on **any static hosting** (Vercel, Netlify, any static server).
- **No API key, no server, no cost.**
- If a question is not in the website data, GrowAI says so and points to
  WhatsApp — it never invents prices or claims.

### Mode B (optional): live free open-source AI via backend

For natural-language AI answers, deploy the included server endpoint
`api/growai.js` at **`/api/growai`** (same origin as the site).

- **Vercel (zero-config):** push this project to Vercel — files in `/api`
  become serverless functions automatically. The existing `vercel.json`
  SPA rewrite is unchanged.
- **Any other Node host:** mount `api/growai.js` as a POST handler at
  `/api/growai` (it is a plain `(req, res)` handler).
- **Static-only hosting** (no functions): Mode B cannot run there — keep
  Mode A, or add the endpoint on a small serverless/Node host and point
  the site to it.

#### Environment variables (SERVER ONLY — never `VITE_*`, never in the browser)

| Variable | Required | Notes |
| --- | --- | --- |
| `OPENROUTER_API_KEY` (or `GROWAI_API_KEY`) | Yes, for OpenRouter | Create a free key at openrouter.ai. Server env only. |
| `GROWAI_PROVIDER` | No | `openrouter` (default) or `ollama`. |
| `GROWAI_MODEL` | No | Default `openrouter/free` (free-model router). Free lineup/limits change — check OpenRouter. Or pin a specific `:free` model id. For Ollama: your local model, e.g. `llama3.1`. |
| `OLLAMA_HOST` | Only for Ollama | Base URL reachable **from the server** running `api/growai.js`, e.g. `http://127.0.0.1:11434` when running locally. Note: a Vercel function cannot reach Ollama on your home PC — Ollama must run on a server the function can reach (your own VPS / same machine with `vercel dev`). |

See `.env.example`. **Never** prefix the key with `VITE_` — Vite would bake
it into the browser bundle.

#### How grounding works

The browser sends only public website data (built in
`buildGrowAIContext()`) + the chat messages to `/api/growai`. The server
instructs the model to answer **only** from that data and to refuse to
invent prices/claims. If the key is missing, `/api/growai` returns
`503 { configured: false }` and the chatbot automatically stays in Mode A.

#### Local development with the endpoint

```bash
npm install
vercel dev        # runs Vite + /api/growai together (needs Vercel CLI)
# or: npm run dev # frontend only — GrowAI uses Mode A locally
```

### Production hardening (optional)

Add rate limiting / a captcha (e.g. Cloudflare Turnstile) on `/api/growai`
before heavy public promotion, and rotate the key from the provider
dashboard if it is ever mistyped into client code.

## 3. ZIP download

The deployed site serves this project as
`/downloads/growkaroo-updated.zip` (linked from the Careers page and the
GrowAI "How AI works" panel). It contains the full updated source
(including this file and `.env.example`), excluding `node_modules`,
`dist`, `.git` and the pre-built ZIP itself.
