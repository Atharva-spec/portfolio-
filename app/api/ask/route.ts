import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const profileSource = "atharva-portfolio-profile.md";
const visitorCookie = "portfolio_rag_session";
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let serviceCookie: string | null = null;
let loginInFlight: Promise<string> | null = null;

async function login(apiUrl: URL, username: string, password: string): Promise<string> {
  const response = await fetch(new URL("/v1/auth/login", apiUrl), {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-RAG-Request": "1" },
    body: JSON.stringify({ username, password }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("RAG login failed");
  const cookie = response.headers.get("set-cookie")?.split(";", 1)[0];
  if (!cookie?.startsWith("rag_session=")) throw new Error("RAG login returned no session");
  return cookie;
}

async function getServiceCookie(apiUrl: URL, username: string, password: string): Promise<string> {
  if (serviceCookie) return serviceCookie;
  loginInFlight ??= login(apiUrl, username, password).finally(() => { loginInFlight = null; });
  serviceCookie = await loginInFlight;
  return serviceCookie;
}

export async function POST(request: NextRequest) {
  const api = process.env.RAG_API_URL;
  const username = process.env.RAG_PORTFOLIO_USERNAME;
  const password = process.env.RAG_PORTFOLIO_PASSWORD;
  if (!api || !username || !password || (process.env.NODE_ENV === "production" && process.env.RAG_PUBLIC_ENABLED !== "true")) {
    return NextResponse.json({ error: "The portfolio assistant is not available yet." }, { status: 503 });
  }

  const length = Number(request.headers.get("content-length"));
  if (length > 4096) return NextResponse.json({ error: "Question is too long." }, { status: 413 });
  let question: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing body");
    const decoder = new TextDecoder();
    let body = "";
    let bytes = 0;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        return NextResponse.json({ error: "Question is too long." }, { status: 413 });
      }
      body += decoder.decode(chunk.value, { stream: true });
    }
    question = JSON.parse(body + decoder.decode()).question;
  } catch {
    return NextResponse.json({ error: "Send a question as JSON." }, { status: 400 });
  }
  if (typeof question !== "string" || !question.trim() || question.length > 1000) {
    return NextResponse.json({ error: "Question must be between 1 and 1000 characters." }, { status: 400 });
  }

  let apiUrl: URL;
  try {
    apiUrl = new URL(api);
    if (!["http:", "https:"].includes(apiUrl.protocol)) throw new Error("Invalid RAG URL");
    if (process.env.NODE_ENV === "production" && apiUrl.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(apiUrl.hostname)) {
      throw new Error("RAG API must use HTTPS outside loopback");
    }
  } catch {
    return NextResponse.json({ error: "The portfolio assistant is not configured." }, { status: 503 });
  }

  const existingSession = request.cookies.get(visitorCookie)?.value;
  const sessionId = existingSession && uuidPattern.test(existingSession) ? existingSession : randomUUID();
  const payload = { question: question.trim(), session_id: sessionId, selected_docs: [profileSource], use_cache: false, portfolio_mode: true };

  try {
    const query = (cookie: string) => fetch(new URL("/v1/query", apiUrl), {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-RAG-Request": "1", Cookie: cookie },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(45_000),
    });
    let cookie = await getServiceCookie(apiUrl, username, password);
    let upstream = await query(cookie);
    if (upstream.status === 401) {
      if (serviceCookie === cookie) serviceCookie = null;
      cookie = await getServiceCookie(apiUrl, username, password);
      upstream = await query(cookie);
    }
    if (!upstream.ok) throw new Error(`RAG query failed: ${upstream.status}`);

    const data: unknown = await upstream.json();
    if (!data || typeof data !== "object" || !("answer" in data) || typeof data.answer !== "string") {
      throw new Error("RAG query returned no answer");
    }
    const rawCitations = "citations" in data && Array.isArray(data.citations) ? data.citations : [];
    const citations = rawCitations.flatMap((item: unknown) => {
      if (!item || typeof item !== "object" || !("index" in item) || !("exact_quote" in item)
        || typeof item.index !== "number" || typeof item.exact_quote !== "string") return [];
      return [{ index: item.index, quote: item.exact_quote.slice(0, 800) }];
    }).slice(0, 5);
    const response = NextResponse.json({ answer: data.answer, citations }, { headers: { "Cache-Control": "no-store" } });
    if (sessionId !== existingSession) response.cookies.set(visitorCookie, sessionId, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/api/ask", maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "The portfolio assistant is temporarily unavailable." }, { status: 502 });
  }
}
