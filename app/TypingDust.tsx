"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type RefObject } from "react";

type DustElement = HTMLElement & {
  render: (frame: { seconds: number; level: number }) => void;
};

const modes = [
  { label: "Glyph", variant: "ascii" },
  { label: "Dot", variant: "dots" },
  { label: "Tile", variant: "tiles" },
] as const;

export default function TypingDust({ theme, inputRef, onAsk }: { theme: string; inputRef: RefObject<HTMLTextAreaElement | null>; onAsk: (question: string) => void }) {
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<(typeof modes)[number]["variant"]>("ascii");
  const mountRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<DustElement | null>(null);
  const questionRef = useRef("");
  const firstKeyAt = useRef(0);
  const lastKeyAt = useRef(0);
  const lastFrameAt = useRef(0);
  const levelRef = useRef(.08);
  const animationRef = useRef(0);

  useEffect(() => {
    if (!ready || !mountRef.current) return;
    const dust = document.createElement("typing-particles") as DustElement;
    dust.style.setProperty("--dust-surface", "var(--panel)");
    dust.setAttribute("accent-color", theme === "dark" || theme === "blue" ? "#00ffff" : "#008f9c");
    mountRef.current.append(dust);
    dustRef.current = dust;
    const frame = requestAnimationFrame(() => dust.render({ seconds: 0, level: .08 }));
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(animationRef.current); dust.remove(); dustRef.current = null; };
  }, [ready]);

  useEffect(() => {
    const dust = dustRef.current;
    if (!dust) return;
    dust.setAttribute("variant", mode);
    dust.setAttribute("accent-color", theme === "dark" || theme === "blue" ? "#00ffff" : "#008f9c");
  }, [ready, mode, theme]);

  const draw = (now: number) => {
    const dust = dustRef.current;
    if (!dust) return;
    const age = Math.max(0, now - lastKeyAt.current);
    const elapsed = firstKeyAt.current ? (now - firstKeyAt.current) / 1000 : 0;
    const target = age < 500 && questionRef.current ? .88 : .08;
    levelRef.current += (target - levelRef.current) * Math.min(1, (now - lastFrameAt.current) / 120);
    dust.render({ seconds: elapsed, level: levelRef.current });
    lastFrameAt.current = now;
    animationRef.current = age < 500 || Math.abs(levelRef.current - .08) > .01 ? requestAnimationFrame(draw) : 0;
  };

  return <div className="typing-dust" aria-label="Ask Atharva">
    <Script src="/vendor/typing-particles.js" strategy="afterInteractive" onReady={() => setReady(true)} />
    <div className="dust-modes" role="group" aria-label="Animation style">
      {modes.map(({ label, variant }) => <button key={variant} type="button" className="dust-mode" aria-pressed={mode === variant} onClick={() => setMode(variant)}>
        {variant === "ascii" ? <span className="dust-mode-glyph" aria-hidden="true">Aa</span> : <svg viewBox="0 0 18 18" aria-hidden="true">{variant === "dots" ? [3, 9, 15].flatMap((x) => [3, 9, 15].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />)) : [2, 10].flatMap((x) => [2, 10].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx=".8" />))}</svg>}
        {label}
      </button>)}
    </div>
    <div className="dust-card">
      <div className="dust-mount" ref={mountRef} aria-hidden="true" />
      <label className="sr-only" htmlFor="landing-question">Ask Atharva a question</label>
      <textarea
        ref={inputRef}
        id="landing-question"
        className="dust-input"
        rows={2}
        wrap="soft"
        maxLength={1000}
        onChange={(event) => {
          questionRef.current = event.currentTarget.value;
          lastKeyAt.current = performance.now();
          if (!animationRef.current) lastFrameAt.current = lastKeyAt.current;
          if (!firstKeyAt.current) firstKeyAt.current = lastKeyAt.current;
          if (!questionRef.current) firstKeyAt.current = 0;
          cancelAnimationFrame(animationRef.current);
          animationRef.current = requestAnimationFrame(draw);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          onAsk(event.currentTarget.value);
          event.currentTarget.value = "";
          questionRef.current = "";
          firstKeyAt.current = 0;
        }}
        placeholder="Ask Atharva…"
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  </div>;
}
