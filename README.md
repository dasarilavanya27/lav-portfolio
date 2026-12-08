# Lavanya Dasari Portfolio

Personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Portfolio content is maintained in `src/data/data.tsx`.

## Portfolio assistant

The assistant answers common portfolio questions from preset responses first, so those matches do not use an AI API call. Other questions use the public portfolio data in `src/data/data.tsx` and fall back to OpenAI when configured. AI fallback is capped at five questions per visitor per UTC day. The counter uses Upstash Redis shared across Vercel instances; if its configuration is missing or unavailable, unmatched questions fail closed and preset answers remain available.

To enable AI fallback locally, copy `.env.example` to `.env.local` and configure `OPENAI_API_KEY`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` from your Upstash Redis database. Set `ASSISTANT_RATE_LIMIT_SALT` to a private random value (for example, generate one with `openssl rand -hex 32`). Add these variables to the Vercel project for Preview and Production deployments, then redeploy. Keep all of them server-side; do not use a `NEXT_PUBLIC_` prefix or commit `.env.local`.
