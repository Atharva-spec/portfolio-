# Atharva Sharma Portfolio

Next.js portfolio. The landing-page Ask card and its entry points are temporarily hidden. A cursor-tracking face occupies the reserved center, and the floating topics stay outside its area. The curated chat code remains in the project with 62 answers and 349 stored question phrasings; it does not call an LLM or the RAG API.

## Run locally

Run `npm install` and `npm run dev`. Use `npm run build` to check the production build.

## Later RAG integration

The prepared profile source and patch are in [`rag/`](rag/), and the server route is staged at [`app/api/ask/route.ts`](app/api/ask/route.ts). They remain inactive. The setup and deployment steps for that phase are recorded in [`PLAN.md`](PLAN.md).
