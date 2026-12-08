# Lavanya Dasari Portfolio

Personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Portfolio content is maintained in `src/data/data.tsx`.

## Portfolio assistant

The assistant answers common portfolio questions from preset responses first, so those matches do not use an AI API call. Other questions use the public portfolio data in `src/data/data.tsx` and fall back to OpenAI when an API key is configured. To enable AI fallback locally, copy `.env.example` to `.env.local` and add an OpenAI API key. Add the same `OPENAI_API_KEY` variable to the Vercel project for Preview and Production deployments. Keep this key server-side; do not use a `NEXT_PUBLIC_` prefix.
