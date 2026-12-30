# Atharva Sharma Portfolio

Next.js portfolio with a local Ask interface. It currently returns 62 curated answers across the profile, five featured projects, and landing-page topics. There are 349 stored question phrasings. The matcher ignores case, punctuation, and word order, recognizes short versus in-depth requests for a project's overview, and gives a polite fallback for questions it cannot match. The chat does not call an LLM or the RAG API in this phase.

## Run locally

Run `npm install` and `npm run dev`. Use `npm run build` to check the production build.

## Later RAG integration

The prepared profile source and patch are in [`rag/`](rag/), and the server route is staged at [`app/api/ask/route.ts`](app/api/ask/route.ts). They are not connected to the visible chat yet. The setup and deployment steps for that phase are recorded in [`PLAN.md`](PLAN.md).
