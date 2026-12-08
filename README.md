# Lavanya Dasari Portfolio

Personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Portfolio content is maintained in `src/data/data.tsx`.

## Portfolio assistant

The assistant answers common portfolio questions from preset responses first, so those matches do not use an AI API call. Other questions use the public portfolio data in `src/data/data.tsx` and fall back to OpenAI when configured. AI fallback is capped at five questions per visitor per UTC day. It uses Upstash Redis when configured; otherwise, it uses an in-memory best-effort counter that can reset across Vercel instances or restarts. OpenAI's project/key spending limit remains the stronger cost control.

To enable AI fallback locally, copy `.env.example` to `.env.local` and add `OPENAI_API_KEY`. Add it to the Vercel project for Preview and Production deployments. Upstash is optional; if you configure it, add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from your database for a shared counter, and set `ASSISTANT_RATE_LIMIT_SALT` to a private random value (for example, generate one with `openssl rand -hex 32`). Keep secrets server-side; do not use a `NEXT_PUBLIC_` prefix or commit `.env.local`.
