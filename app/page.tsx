"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import PortfolioStory from "./PortfolioStory";
import { topics, projects, type TopicId } from "./portfolio-data";

type Theme = "paper" | "red" | "dark";
type ChatMessage = { role: "user" | "assistant"; content: string };

const themeOrder: Theme[] = ["paper", "red", "dark"];
const themeNames: Record<Theme, string> = { paper: "white and black", red: "red and black", dark: "black and white" };
const themeColors: Record<Theme, string> = { paper: "#f8f8f5", red: "#e7473f", dark: "#050505" };

function demoAnswer(question: string) {
  const query = question.toLowerCase();
  if (/plealine|legal|voice assistant|collaborat/.test(query)) {
    return "I built the document retrieval part of plealine in collaboration. My collaborator built its voice assistant. The product brings firm documents and call records into one searchable workflow.";
  }
  if (/rag|hybrid|retriev|rrf|pgvector|citation/.test(query)) {
    return "My Hybrid RAG combines PostgreSQL full-text search and pgvector. Reciprocal Rank Fusion merges the results, a cross-encoder reranks passages, and confidence gating can withhold an answer when the evidence is weak.";
  }
  if (/mumbai green|green pulse|green map|green pressure|aqi/.test(query)) {
    return "Mumbai Green Pulse maps AQI and estimates development pressure on green space around a chosen point. Its frontend can use sample data or a Node and MySQL backend.";
  }
  if (/project|built|portfolio|work/.test(query)) {
    return "My projects are Hybrid RAG, plealine, Image Privacy Shield, Skill Connect, and Mumbai Green Pulse. Ask about any one of them for a short overview.";
  }
  if (/intern|reasoning|experience|react native/.test(query)) {
    return "I interned at The Reasoning Company, where I worked on a React Native mobile app and collaborated with the product team to implement features.";
  }
  if (/stack|technology|tech/.test(query)) {
    return "For Hybrid RAG, my stack includes FastAPI, PostgreSQL, and pgvector. I also worked with React Native during my internship.";
  }
  return "This frontend demo can answer a few portfolio topics. Try Hybrid RAG, plealine, projects, tech stack, or my internship. The full portfolio RAG will be connected in the next phase.";
}

export default function Home() {
  const [active, setActive] = useState<TopicId | "ask" | null>(null);
  const [theme, setTheme] = useState<Theme>("paper");
  const [mumbaiTime, setMumbaiTime] = useState("");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeTopic = useMemo(() => topics.find((topic) => topic.id === active) ?? null, [active]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  }, [theme]);

  useEffect(() => {
    const update = () => setMumbaiTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
    if (active === "ask") window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [active]);

  function openAsk() {
    setQuestion("");
    setMessages([]);
    setActive("ask");
  }

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: "user", content: trimmed }, { role: "assistant", content: demoAnswer(trimmed) }]);
    setQuestion("");
  }

  function nextTheme() {
    setTheme((current) => themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length]);
  }

  function diveDeeper(id: TopicId) {
    setActive(null);
    window.setTimeout(() => document.getElementById(`section-${id === "stack" ? "toolkit" : id}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), 0);
  }

  return (
    <div className="site">
      <header className="topbar">
        <button className="wordmark" type="button" onClick={() => setActive("profile")} aria-label="Open Atharva's profile">
          <span>Atharva Sharma</span><span className="role">Software Engineer</span>
        </button>
        <div className="top-actions">
          <button className="icon-button theme-button" type="button" onClick={nextTheme} aria-label={`Change theme. Current theme is ${themeNames[theme]}.`} title={`Theme: ${themeNames[theme]}`}>
            <span className="theme-symbol" aria-hidden="true">◐</span>
          </button>
        </div>
      </header>

      <main className="field" id="top" aria-label="Explore Atharva’s portfolio">
        <div className="orbit" aria-hidden="true" />
        <div className="topic-cloud">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className={`topic${topic.weight ? " topic-major" : ""} topic-${topic.id}`}
              style={{
                "--x": `${topic.x}%`,
                "--y": `${topic.y}%`,
                "--delay": `${-((topic.x * 7 + topic.y * 3) % 17)}s`,
                "--duration": `${11 + ((topic.x + topic.y * 2) % 11)}s`,
                "--drift-x": `${(topic.x + topic.y) % 2 ? 8 + topic.x % 11 : -(8 + topic.x % 11)}px`,
                "--drift-y": `${(topic.x * 3 + topic.y) % 2 ? 8 + topic.y % 10 : -(8 + topic.y % 10)}px`,
                "--drift-back-x": `${(topic.x + topic.y) % 2 ? -(7 + topic.y % 12) : 7 + topic.y % 12}px`,
                "--drift-back-y": `${(topic.x * 3 + topic.y) % 2 ? -(7 + topic.x % 10) : 7 + topic.x % 10}px`,
              } as CSSProperties}
              onClick={() => setActive(topic.id)}
            >
              {topic.label}
            </button>
          ))}
        </div>

        <button className="ask-launcher" type="button" onClick={openAsk} aria-label="Open the Ask Atharva chat">
          <span className="launcher-mark" aria-hidden="true">✳</span>
          <span className="launcher-copy"><strong>Ask</strong><small>Ask about my work</small></span>
          <span className="launcher-arrow" aria-hidden="true">↗</span>
        </button>
      </main>

      <footer className="bottombar">
        <span className="location"><span aria-hidden="true">◎</span> Mumbai, IN{mumbaiTime && <> · <time>{mumbaiTime} IST</time></>}</span>
        <button className="text-button ask-link" type="button" onClick={openAsk}><span aria-hidden="true">↗</span> Ask</button>
      </footer>

      <nav className="dock" aria-label="Portfolio sections">
        <a className="dock-item" href="#top" aria-label="Top" data-label="Top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z" /></svg></a>
        <details className="dock-projects"><summary className="dock-item" aria-label="Choose a project" data-label="Projects"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg></summary><div className="dock-project-list">{projects.map((project) => <a key={project.id} href={`#section-${project.id}`} onClick={(event) => { const details = event.currentTarget.closest("details"); if (details) details.open = false; }}>{project.label}</a>)}</div></details>
        <a className="dock-item" href="#section-profile" aria-label="About" data-label="About"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3-7 8-7s8 3 8 7" /></svg></a>
        <a className="dock-item" href="#section-experience" aria-label="Experience" data-label="Experience"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></svg></a>
        <a className="dock-item" href="#section-toolkit" aria-label="Skills" data-label="Skills"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" /></svg></a>
        <button className="dock-item dock-ask" type="button" onClick={openAsk} aria-label="Ask Atharva" data-label="Ask"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4.2A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8 11.5h8" /></svg></button>
        <a className="dock-item" href="#section-connect" aria-label="Connect" data-label="Connect"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></a>
      </nav>

      <PortfolioStory onAsk={openAsk} />

      <dialog
        ref={dialogRef}
        className={`detail-dialog${active === "ask" ? " ask-dialog" : ""}`}
        aria-labelledby="dialog-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget || (active === "ask" && event.target instanceof Element && !event.target.closest(".chat-panel"))) setActive(null);
        }}
      >
        {active === "ask" ? (
          <>
          <div className="chat-window">
            <section className="chat-panel dialog-chat-shell" aria-label="Ask Atharva">
              <div className="chat-window-top">
                <button className="chat-close" type="button" onClick={() => setActive(null)} aria-label="Back to portfolio" title="Back to portfolio">←</button>
                <div className="chat-identity"><span className="chat-avatar" aria-hidden="true">A</span><span><strong id="dialog-title">Ask Atharva</strong><small>Portfolio assistant · demo</small></span></div>
                <span className="chat-options" aria-hidden="true">···</span>
              </div>
              <div className="chat-conversation" aria-live="polite">
                {messages.length === 0 ? <div className="chat-welcome"><span className="message-role">ATHARVA · DEMO</span><p>Hi. Ask about my projects, experience, or tech stack. The live assistant will answer using Hybrid RAG, the retrieval system I built.</p><small>Try “How does Hybrid RAG work?”</small></div> : messages.map((message, index) => <div key={`${message.role}-${index}`} className={`message message-${message.role}`}><span className="message-role">{message.role === "user" ? "YOU" : "ATHARVA · DEMO"}</span><p>{message.content}</p></div>)}
              </div>
              <form className="chat-form" onSubmit={submitQuestion}>
                <label className="sr-only" htmlFor="ask-question">Ask a question about Atharva</label>
                <input ref={inputRef} id="ask-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Message Atharva…" autoComplete="off" />
                <button type="submit" disabled={!question.trim()} aria-label="Send message">↗</button>
              </form>
              <p className="chat-note">Preview answers use sample data. Hybrid RAG will power the live version.</p>
            </section>
          </div>
          </>
        ) : (
          <div className="dialog-shell">
            <div className="dialog-top"><span><span className="status-dot" />ATHARVA / FIELD GUIDE</span><button className="close-button" type="button" onClick={() => setActive(null)} aria-label="Close dialog">×</button></div>
            <div className="dialog-screen">
              {activeTopic ? (
                <article className="topic-detail"><p className="eyebrow">{activeTopic.category}</p><h2 id="dialog-title">{activeTopic.label}</h2><p className="detail-summary">{activeTopic.summary}</p><p className="detail-copy">{activeTopic.detail}</p>{["hybrid", "plealine", "privacy", "skills", "green", "profile", "experience", "stack", "toolkit"].includes(activeTopic.id) && <button className="inline-ask" type="button" onClick={() => diveDeeper(activeTopic.id)}>Dive deeper <span>↓</span></button>}</article>
              ) : null}
            </div>
            <div className="dialog-bottom"><span className="dialog-counter">{activeTopic?.category.toUpperCase()}</span><button type="button" className="pill-button" onClick={() => setActive(null)}>CLOSE</button></div>
          </div>
        )}
      </dialog>
    </div>
  );
}
