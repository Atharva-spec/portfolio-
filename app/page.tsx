"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import PortfolioStory from "./PortfolioStory";
import Icon from "./Icon";
import TypingDust from "./TypingDust";
import { topics, projects, type TopicId } from "./portfolio-data";

type Theme = "paper" | "red" | "dark" | "blue";
type ChatMessage = { role: "user" | "assistant"; content: string };

const themeOrder: Theme[] = ["paper", "red", "dark", "blue"];
const themeNames: Record<Theme, string> = { paper: "smoke gray and black", red: "red and black", dark: "black and white", blue: "blue and white" };
const themeColors: Record<Theme, string> = { paper: "#b8b8b6", red: "#e7473f", dark: "#050505", blue: "#124b91" };
const rolePhrases = ["I build AI products.", "I manage context windows.", "I connect tools with MCP.", "I engineer prompts.", "I test end to end.", "I ship production features."];
const detailSections: Record<TopicId, string> = {
  hybrid: "hybrid", plealine: "plealine", privacy: "privacy", skills: "skills", green: "green",
  profile: "profile", experience: "experience", stack: "toolkit", toolkit: "toolkit",
  verification: "hybrid", access: "plealine", shipping: "experience",
  education: "profile", confidence: "hybrid", citations: "hybrid", retrieval: "hybrid",
  collaboration: "plealine", interests: "profile", location: "profile",
  context: "toolkit", prompting: "toolkit", testing: "toolkit", open: "connect",
};

function demoAnswer(question: string) {
  const query = question.toLowerCase();
  if (/plealine|legal|voice assistant|collaborat/.test(query)) {
    return "I built the document retrieval part of plealine in collaboration. My collaborator built its voice assistant. The product brings firm documents and call records into one searchable workflow.";
  }
  if (/rag|hybrid|retriev|rrf|pgvector|citation/.test(query)) {
    return "My Hybrid RAG combines PostgreSQL full-text search and pgvector. Reciprocal Rank Fusion merges the results, a cross-encoder reranks passages, and confidence gating can withhold an answer when the evidence is weak.";
  }
  if (/context|prompt|mcp|e2e|end.to.end|test/.test(query)) {
    return "Beyond retrieval, I work on context window management, prompt engineering, MCP connections, and end-to-end testing. I focus on giving systems relevant information and checking the full user flow.";
  }
  if (/mumbai green|green pulse|green map|green pressure|aqi/.test(query)) {
    return "Mumbai Green Pulse maps AQI and estimates development pressure on green space around a chosen point. Its frontend can use sample data or a Node and MySQL backend.";
  }
  if (/open to work|hiring|job|opportunit|product manager|software engineer/.test(query)) {
    return "I’m actively looking for Software Engineer and Product Manager opportunities. You can reach me through the Connect section.";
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
  const [responding, setResponding] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [dockHidden, setDockHidden] = useState(false);
  const [layoutReady, setLayoutReady] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fieldRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const askInputRef = useRef<HTMLTextAreaElement>(null);
  const responseTimerRef = useRef<number | null>(null);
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

  useEffect(() => () => {
    if (responseTimerRef.current !== null) window.clearTimeout(responseTimerRef.current);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      if (!motionPreference.matches) timer = window.setInterval(() => setPhraseIndex((index) => (index + 1) % rolePhrases.length), 3200);
    };
    update();
    motionPreference.addEventListener("change", update);
    return () => { window.clearInterval(timer); motionPreference.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    let previousY = window.scrollY;
    const updateDock = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY === previousY) return;
      setDockHidden(currentY > 0 && currentY > previousY);
      previousY = currentY;
    };
    window.addEventListener("scroll", updateDock, { passive: true });
    return () => window.removeEventListener("scroll", updateDock);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && active !== "ask" && !dialog.open) dialog.showModal();
    if ((!active || active === "ask") && dialog.open) dialog.close();
    if (active === "ask") window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [active]);

  useLayoutEffect(() => {
    const field = fieldRef.current;
    const widget = field?.querySelector<HTMLElement>(".typing-dust");
    if (!field || !widget) return;
    const labels = Array.from(field.querySelectorAll<HTMLButtonElement>(".topic"));
    let scheduled = 0;
    let disposed = false;

    const place = () => {
      const fieldBox = field.getBoundingClientRect();
      if (fieldBox.width <= 800) {
        labels.forEach((label) => { label.style.removeProperty("--layout-x"); label.style.removeProperty("--layout-y"); label.style.removeProperty("visibility"); });
        setLayoutReady(true);
        return;
      }
      const widgetBox = widget.getBoundingClientRect();
      const taken = [{ left: widgetBox.left - fieldBox.left - 22, top: widgetBox.top - fieldBox.top - 22, right: widgetBox.right - fieldBox.left + 22, bottom: widgetBox.bottom - fieldBox.top + 22 }];
      const sizes = labels.map((label) => ({ width: label.offsetWidth + 36, height: label.offsetHeight + 36, visible: getComputedStyle(label).display !== "none" }));
      const radiusLimit = Math.hypot(fieldBox.width, fieldBox.height);

      labels.forEach((label, index) => {
        if (!sizes[index].visible) return;
        const { width, height } = sizes[index];
        const targetX = topics[index].x * fieldBox.width / 100;
        const targetY = topics[index].y * fieldBox.height / 100;
        let found: { x: number; y: number } | null = null;
        for (let radius = 0; radius <= radiusLimit && !found; radius += 28) {
          const steps = radius ? 16 : 1;
          for (let step = 0; step < steps; step++) {
            const angle = step * Math.PI * 2 / steps + index * .7;
            const x = Math.max(width / 2, Math.min(fieldBox.width - width / 2, targetX + radius * Math.cos(angle)));
            const y = Math.max(height / 2, Math.min(fieldBox.height - height / 2, targetY + radius * Math.sin(angle)));
            const box = { left: x - width / 2, top: y - height / 2, right: x + width / 2, bottom: y + height / 2 };
            if (taken.every((other) => box.right <= other.left || box.left >= other.right || box.bottom <= other.top || box.top >= other.bottom)) {
              found = { x, y };
              taken.push(box);
              break;
            }
          }
        }
        label.style.visibility = found ? "" : "hidden";
        if (found) {
          label.style.setProperty("--layout-x", `${found.x}px`);
          label.style.setProperty("--layout-y", `${found.y}px`);
        }
      });
      setLayoutReady(true);
    };

    const observer = new ResizeObserver(() => { cancelAnimationFrame(scheduled); scheduled = requestAnimationFrame(place); });
    observer.observe(field);
    observer.observe(widget);
    document.fonts.ready.then(() => { if (!disposed && field.isConnected) place(); });
    place();
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(scheduled); };
  }, []);

  function openAsk() {
    dialogRef.current?.close();
    setActive(null);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    window.requestAnimationFrame(() => askInputRef.current?.focus({ preventScroll: true }));
  }

  function askQuestion(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setActive("ask");
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setResponding(true);
    setQuestion("");
    responseTimerRef.current = window.setTimeout(() => {
      setMessages((current) => [...current, { role: "assistant", content: demoAnswer(trimmed) }]);
      setResponding(false);
      responseTimerRef.current = null;
    }, 450);
  }

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (responding) return;
    askQuestion(question);
  }

  function nextTheme() {
    setTheme((current) => themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length]);
  }

  function diveDeeper(id: TopicId) {
    const sectionId = detailSections[id];
    dialogRef.current?.close();
    setActive(null);
    window.requestAnimationFrame(() => {
      const section = document.getElementById(`section-${sectionId}`);
      section?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
      section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }

  return (
    <div className="site" id="top">
      <header className="topbar">
        <button className="wordmark" type="button" onClick={() => setActive("profile")} aria-label="Open Atharva's profile">
          <span>Atharva Sharma</span><span className="role" key={phraseIndex}>{rolePhrases[phraseIndex]}</span>
        </button>
        <div className="top-actions">
          <button className="icon-button theme-button" type="button" onClick={nextTheme} aria-label={`Change theme. Current theme is ${themeNames[theme]}.`} title={`Theme: ${themeNames[theme]}`}>
            <Icon name="theme" />
          </button>
        </div>
      </header>

      <main className="site-main">
      <section ref={fieldRef} className={`field${layoutReady ? " field-layout-ready" : ""}${active === "ask" ? " field-chat-open" : ""}${motionPaused ? " motion-paused" : ""}`} aria-label="Explore Atharva’s portfolio">
        <div className="orbit" aria-hidden="true" />
        <div className="topic-cloud">
          {topics.map((topic, index) => (
            <button
              key={topic.id}
              type="button"
              className={`topic${topic.weight ? " topic-major" : ""} topic-${topic.id}`}
              aria-haspopup="dialog"
              style={{
                "--x": `${topic.x}%`,
                "--y": `${topic.y}%`,
                "--chat-x": `calc(50% ${index % 2 ? "+" : "-"} min(320px, 28%) ${index % 2 ? "+" : "-"} ${8 + ((topic.x * 13 + topic.y * 7) % 9) * 9}px)`,
                "--chat-y": `${7 + Math.floor(index / 2) * 9.7 + (((topic.x * 3 + topic.y * 5) % 5) - 2) * .5}%`,
                "--chat-translate": index % 2 ? "0%" : "-100%",
                "--chat-align": index % 2 ? "left" : "right",
                "--chat-justify": index % 2 ? "flex-start" : "flex-end",
                "--delay": `${-((topic.x * 7 + topic.y * 3) % 17)}s`,
                "--duration": `${11 + ((topic.x + topic.y * 2) % 11)}s`,
                "--drift-x": `${(topic.x + topic.y) % 2 ? 7 + topic.x % 6 : -(7 + topic.x % 6)}px`,
                "--drift-y": `${(topic.x * 3 + topic.y) % 2 ? 7 + topic.y % 6 : -(7 + topic.y % 6)}px`,
                "--drift-back-x": `${(topic.x + topic.y) % 2 ? -(7 + topic.y % 6) : 7 + topic.y % 6}px`,
                "--drift-back-y": `${(topic.x * 3 + topic.y) % 2 ? -(7 + topic.x % 6) : 7 + topic.x % 6}px`,
              } as CSSProperties}
              onClick={() => setActive(topic.id)}
            >
              {topic.label}
            </button>
          ))}
        </div>

        <h1 className="sr-only">Atharva Sharma · Software Engineer</h1>

        <TypingDust theme={theme} inputRef={askInputRef} onAsk={askQuestion} />
        <button className="motion-toggle" type="button" onClick={() => setMotionPaused((paused) => !paused)} aria-label={motionPaused ? "Resume bubble motion" : "Pause bubble motion"} aria-pressed={motionPaused} title={motionPaused ? "Resume motion" : "Pause motion"}>
          <Icon name={motionPaused ? "play" : "pause"} />
        </button>
        {active === "ask" && (
          <section className="chat-panel chat-shell field-chat-panel" aria-label="Ask Atharva">
            <div className="chat-window-top">
              <button className="chat-close" type="button" onClick={() => setActive(null)} aria-label="Back to portfolio" title="Back to portfolio"><Icon name="arrowLeft" /></button>
              <div className="chat-identity"><span className="chat-avatar" aria-hidden="true">A</span><span><strong>Ask Atharva</strong><small>Portfolio assistant · demo</small></span></div>
              <span className="chat-options"><Icon name="more" /></span>
            </div>
            <div className="chat-conversation" aria-live="polite">
              {messages.length === 0 ? <div className="chat-welcome"><span className="message-role">ATHARVA · DEMO</span><p>Hi. Ask about my projects, experience, or tech stack. The live assistant will answer using Hybrid RAG, the retrieval system I built.</p><small>Try “How does Hybrid RAG work?”</small></div> : messages.map((message, index) => <div key={`${message.role}-${index}`} className={`message message-${message.role}`}><span className="message-role">{message.role === "user" ? "YOU" : "ATHARVA · DEMO"}</span><p>{message.content}</p></div>)}
              {responding && <div className="message message-assistant message-pending" aria-label="Atharva is thinking"><span className="message-role">ATHARVA · DEMO</span><p>Thinking…</p></div>}
            </div>
            <form className="chat-form" onSubmit={submitQuestion}>
              <label className="sr-only" htmlFor="ask-question">Ask a question about Atharva</label>
              <input ref={inputRef} id="ask-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Message Atharva…" autoComplete="off" disabled={responding} />
              <button type="submit" disabled={!question.trim() || responding} aria-label="Send message"><Icon name="send" /></button>
            </form>
            <p className="chat-note">Preview answers use sample data. Hybrid RAG will power the live version.</p>
          </section>
        )}
      </section>

      <div className="bottombar">
        <span className="location"><Icon name="pin" /> Mumbai, IN{mumbaiTime && <> · <time>{mumbaiTime} IST</time></>}</span>
        <button className="text-button ask-link" type="button" onClick={openAsk}><Icon name="arrowUpRight" /> Ask</button>
      </div>

      <PortfolioStory onAsk={openAsk} />
      </main>

      <nav className={`dock${dockHidden ? " dock-hidden" : ""}`} aria-label="Portfolio sections">
        <a className="dock-item" href="#top" aria-label="Top" data-label="Top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z" /></svg></a>
        <details className="dock-projects"><summary className="dock-item" aria-label="Choose a project" data-label="Projects"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg></summary><div className="dock-project-list">{projects.map((project) => <a key={project.id} href={`#section-${project.id}`} onClick={(event) => { const details = event.currentTarget.closest("details"); if (details) details.open = false; }}>{project.label}</a>)}</div></details>
        <a className="dock-item" href="#section-profile" aria-label="About" data-label="About"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3-7 8-7s8 3 8 7" /></svg></a>
        <a className="dock-item" href="#section-experience" aria-label="Experience" data-label="Work"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></svg></a>
        <a className="dock-item" href="#section-toolkit" aria-label="Skills" data-label="Skills"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" /></svg></a>
        <button className="dock-item dock-ask" type="button" onClick={openAsk} aria-label="Ask Atharva" data-label="Ask"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4.2A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8 11.5h8" /></svg></button>
        <a className="dock-item" href="#section-connect" aria-label="Connect" data-label="Connect"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></a>
      </nav>

      <dialog
        ref={dialogRef}
        className="detail-dialog"
        aria-labelledby="dialog-title"
        onClose={() => setActive(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setActive(null); }}
      >
          <div className="dialog-shell">
            <div className="dialog-top"><span><span className="status-dot" />ATHARVA / FIELD GUIDE</span><button className="close-button" type="button" onClick={() => setActive(null)} aria-label="Close dialog"><Icon name="close" /></button></div>
            <div className="dialog-screen">
              {activeTopic ? (
                <article className="topic-detail"><p className="eyebrow">{activeTopic.category}</p><h2 id="dialog-title">{activeTopic.label}</h2><p className="detail-summary">{activeTopic.summary}</p><p className="detail-copy">{activeTopic.detail}</p><button className="inline-ask" type="button" onClick={() => diveDeeper(activeTopic.id)}>Dive deeper <Icon name="arrowDown" /></button></article>
              ) : null}
            </div>
            <div className="dialog-bottom"><span className="dialog-counter">{activeTopic?.category.toUpperCase()}</span><button type="button" className="pill-button" onClick={() => setActive(null)}>CLOSE</button></div>
          </div>
      </dialog>
    </div>
  );
}
