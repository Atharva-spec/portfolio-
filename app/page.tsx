"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";

type Theme = "paper" | "red" | "dark";
type TopicId = "profile" | "hybrid" | "plealine" | "privacy" | "skills" | "experience" | "education" | "stack" | "collaboration" | "confidence" | "citations" | "retrieval" | "interests" | "location" | "projects";
type Topic = { id: TopicId; label: string; category: string; summary: string; detail: string; x: number; y: number; weight?: "major" };
type ChatMessage = { role: "user" | "assistant"; content: string };

const topics: Topic[] = [
  { id: "profile", label: "Who is Atharva?", category: "Profile", summary: "A software engineer in Mumbai studying Computer Engineering at the University of Mumbai.", detail: "I expect to graduate in 2028. I’m interested in retrieval systems, practical AI, backend engineering, and products that make evidence easy to check.", x: 16, y: 18 },
  { id: "hybrid", label: "Hybrid RAG", category: "Project · Retrieval", summary: "A document question-answering system built around hybrid search and grounded answers.", detail: "The retrieval pipeline pairs PostgreSQL full-text search with pgvector. Reciprocal Rank Fusion combines the ranked lists, a cross-encoder reranks passages, and confidence gating can withhold an answer when evidence is weak.", x: 50, y: 78, weight: "major" },
  { id: "plealine", label: "plealine", category: "Project · Collaboration", summary: "A legal document and call intelligence platform built collaboratively.", detail: "I built the document retrieval part of plealine. My collaborator built the voice assistant. The product brings searchable firm documents and call records together with access controls and cited answers.", x: 49, y: 19, weight: "major" },
  { id: "privacy", label: "Image Privacy Shield", category: "Project · Privacy", summary: "Inspect and remove image metadata before sharing a photo.", detail: "The tool lets a person review metadata attached to an image, remove that information, and download a cleaned copy. The image can stay in the browser during the process.", x: 84, y: 78, weight: "major" },
  { id: "skills", label: "Skill Connect", category: "Project · Community", summary: "A peer-to-peer skill exchange for finding a learning partner.", detail: "People can list skills, find peers, and arrange an exchange. The idea is to make it easier to trade a skill you can teach for one you want to learn.", x: 16, y: 79, weight: "major" },
  { id: "experience", label: "The Reasoning Company", category: "Experience", summary: "Internship work on a mobile app with a product team.", detail: "At The Reasoning Company, I worked on a React Native mobile app and collaborated with the product team to implement features.", x: 85, y: 44 },
  { id: "education", label: "Education", category: "University of Mumbai", summary: "Computer Engineering student, graduating in 2028.", detail: "I study Computer Engineering at the University of Mumbai.", x: 79, y: 23 },
  { id: "stack", label: "Tech stack", category: "Engineering", summary: "FastAPI, PostgreSQL, pgvector, React Native, and retrieval tooling.", detail: "For Hybrid RAG, I use FastAPI and PostgreSQL. pgvector supports vector similarity, while PostgreSQL full-text search finds passages that share words with a query.", x: 13, y: 42 },
  { id: "confidence", label: "Can AI say ‘I don’t know’?", category: "Confidence gating", summary: "A retrieval system should be able to withhold an answer when the evidence is weak.", detail: "Hybrid RAG checks the ranked passages before answering. When they do not support a confident answer, the system can decline instead of presenting a guess as fact.", x: 20, y: 62 },
  { id: "citations", label: "Where’s the proof?", category: "Citations", summary: "Answers should point back to the passages that support them.", detail: "Citations make a generated answer easier to verify. In document workflows, they let a reader return to the relevant source passage.", x: 84, y: 62 },
  { id: "retrieval", label: "Why hybrid search?", category: "Retrieval", summary: "Keyword and vector search handle different kinds of matches.", detail: "Keyword search is useful for exact names and phrases. Vector search can find related meaning when a question uses different words. Hybrid RAG combines both routes.", x: 32, y: 33 },
  { id: "collaboration", label: "Working together", category: "Collaboration", summary: "I’ve worked with a collaborator on plealine and with a product team during my internship.", detail: "On plealine, my work covered document retrieval and my collaborator built the voice assistant. At The Reasoning Company, I worked with the product team on mobile app features.", x: 67, y: 87 },
  { id: "interests", label: "What interests me?", category: "Interests", summary: "Retrieval systems, applied AI, backend engineering, and product development.", detail: "I’m interested in software that helps people find the right information and inspect the evidence behind an answer.", x: 19, y: 87 },
  { id: "location", label: "Mumbai, India", category: "Location", summary: "Based in Mumbai.", detail: "I’m based in Mumbai, India, and study at the University of Mumbai.", x: 67, y: 12 },
  { id: "projects", label: "Selected projects", category: "Projects", summary: "Four projects across retrieval, legal technology, privacy, and skill exchange.", detail: "Hybrid RAG · plealine · Image Privacy Shield · Skill Connect", x: 41, y: 90 },
];

const themeOrder: Theme[] = ["paper", "red", "dark"];
const themeNames: Record<Theme, string> = { paper: "white and black", red: "red and black", dark: "black and white" };
const themeColors: Record<Theme, string> = { paper: "#f8f8f5", red: "#e7473f", dark: "#050505" };
const projects = topics.filter((topic) => ["hybrid", "plealine", "privacy", "skills"].includes(topic.id));

function demoAnswer(question: string) {
  const query = question.toLowerCase();
  if (/plealine|legal|voice assistant|collaborat/.test(query)) {
    return "I built the document retrieval part of plealine in collaboration. My collaborator built its voice assistant. The product brings firm documents and call records into one searchable workflow.";
  }
  if (/rag|hybrid|retriev|rrf|pgvector|citation/.test(query)) {
    return "My Hybrid RAG combines PostgreSQL full-text search and pgvector. Reciprocal Rank Fusion merges the results, a cross-encoder reranks passages, and confidence gating can withhold an answer when the evidence is weak.";
  }
  if (/project|built|portfolio|work/.test(query)) {
    return "My projects are Hybrid RAG, plealine, Image Privacy Shield, and Skill Connect. Ask about any one of them for a short overview.";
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
  const [active, setActive] = useState<TopicId | "ask" | "index" | null>(null);
  const [theme, setTheme] = useState<Theme>("paper");
  const [paused, setPaused] = useState(false);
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
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setPaused(true);
    const onChange = (event: MediaQueryListEvent) => setPaused(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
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

  return (
    <div className={`site${paused ? " motion-paused" : ""}`}>
      <header className="topbar">
        <button className="wordmark" type="button" onClick={() => setActive("profile")} aria-label="Open Atharva's profile">
          <span>Atharva Sharma</span><span className="role">Software Engineer</span>
        </button>
        <div className="top-actions">
          <button className="icon-button theme-button" type="button" onClick={nextTheme} aria-label={`Change theme. Current theme is ${themeNames[theme]}.`} title={`Theme: ${themeNames[theme]}`}>
            <span className="theme-symbol" aria-hidden="true">◐</span><span className="theme-label">{themeNames[theme]}</span>
          </button>
          <button className="icon-button" type="button" onClick={() => setActive("index")} aria-label="Open portfolio index" title="Index">
            <span aria-hidden="true">☷</span><span className="theme-label">Index</span>
          </button>
        </div>
      </header>

      <main className="field" aria-label="Explore Atharva’s portfolio">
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
                "--delay": `${(topics.indexOf(topic) % 8) * -0.8}s`,
                "--duration": `${9 + (topics.indexOf(topic) % 5) * 2}s`,
                "--drift-x": `${(topics.indexOf(topic) % 2 ? 1 : -1) * (12 + (topics.indexOf(topic) % 4) * 4)}px`,
                "--drift-y": `${(topics.indexOf(topic) % 3 ? 1 : -1) * (9 + (topics.indexOf(topic) % 4) * 3)}px`,
                "--drift-back-x": `${(topics.indexOf(topic) % 2 ? -1 : 1) * (12 + (topics.indexOf(topic) % 4) * 4)}px`,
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
        <span className="location"><span aria-hidden="true">◎</span> Mumbai, IN</span>
        <div className="bottom-actions">
          <button className="text-button" type="button" onClick={() => setPaused((current) => !current)} aria-pressed={paused}>
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>{paused ? "Play motion" : "Pause motion"}
          </button>
          <button className="text-button ask-link" type="button" onClick={openAsk}><span aria-hidden="true">↗</span> Ask</button>
        </div>
      </footer>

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
          <div className="ask-reference-bg" aria-hidden="true">
            <div className="reference-plane">
              <p>Atharva Sharma is a software engineer in Mumbai.</p>
              <p>Interested in retrieval, practical AI, and useful products.</p>
              <p>Hybrid RAG · plealine · Image Privacy Shield · Skill Connect</p>
              <p>FastAPI · PostgreSQL · pgvector · React Native</p>
              <p>University of Mumbai — Computer Engineering — 2028</p>
            </div>
          </div>
          <div className="chat-window">
            <section className="chat-panel dialog-chat-shell" aria-label="Ask Atharva">
              <div className="chat-window-top">
                <button className="chat-close" type="button" onClick={() => setActive(null)} aria-label="Back to portfolio" title="Back to portfolio">←</button>
                <div className="chat-identity"><span className="chat-avatar" aria-hidden="true">A</span><span><strong id="dialog-title">Ask Atharva</strong><small>Portfolio assistant · demo</small></span></div>
                <span className="chat-options" aria-hidden="true">···</span>
              </div>
              <div className="chat-conversation" aria-live="polite">
                {messages.length === 0 ? <div className="chat-welcome"><span className="message-role">ATHARVA · DEMO</span><p>Hi. Ask about my projects, experience, or tech stack.</p><small>Try “How does Hybrid RAG work?”</small></div> : messages.map((message, index) => <div key={`${message.role}-${index}`} className={`message message-${message.role}`}><span className="message-role">{message.role === "user" ? "YOU" : "ATHARVA · DEMO"}</span><p>{message.content}</p></div>)}
              </div>
              <form className="chat-form" onSubmit={submitQuestion}>
                <label className="sr-only" htmlFor="ask-question">Ask a question about Atharva</label>
                <input ref={inputRef} id="ask-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Message Atharva…" autoComplete="off" />
                <button type="submit" disabled={!question.trim()} aria-label="Send message">↗</button>
              </form>
              <p className="chat-note">Demo replies use sample portfolio data. Hybrid RAG connection comes next.</p>
            </section>
          </div>
          </>
        ) : (
          <div className="dialog-shell">
            <div className="dialog-top"><span><span className="status-dot" />ATHARVA / FIELD GUIDE</span><button className="close-button" type="button" onClick={() => setActive(null)} aria-label="Close dialog">×</button></div>
            <div className="dialog-screen">
              {active === "index" ? (
                <section className="index-panel"><p className="eyebrow">ALL ENTRIES</p><h2 id="dialog-title">Index</h2><div className="index-list">{topics.map((topic) => <button type="button" key={topic.id} onClick={() => setActive(topic.id)}><span>{topic.label}</span><small>{topic.category}</small></button>)}</div></section>
              ) : activeTopic ? (
                <article className="topic-detail"><p className="eyebrow">{activeTopic.category}</p><h2 id="dialog-title">{activeTopic.label}</h2><p className="detail-summary">{activeTopic.summary}</p><p className="detail-copy">{activeTopic.detail}</p>{activeTopic.id === "projects" && <div className="project-links">{projects.map((project) => <button type="button" key={project.id} onClick={() => setActive(project.id)}>{project.label}<span>↗</span></button>)}</div>}{activeTopic.id === "hybrid" && <button className="inline-ask" type="button" onClick={openAsk}>Ask more about Hybrid RAG <span>↗</span></button>}</article>
              ) : null}
            </div>
            <div className="dialog-bottom"><button type="button" className="pill-button" onClick={() => setActive("index")}>INDEX</button><span className="dialog-counter">{active === "index" ? `${topics.length} ENTRIES` : activeTopic?.category.toUpperCase()}</span><button type="button" className="pill-button" onClick={() => setActive(null)}>CLOSE</button></div>
          </div>
        )}
      </dialog>
    </div>
  );
}
