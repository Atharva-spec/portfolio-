"use client";

import { useEffect, useRef, useState } from "react";

export default function CenterOrb() {
  const orbRef = useRef<HTMLButtonElement>(null);
  const blinkTimer = useRef<number | undefined>(undefined);
  const smileTimer = useRef<number | undefined>(undefined);
  const [expression, setExpression] = useState<"idle" | "blink" | "smile">("idle");

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer = { x: 0, y: 0 };

    const draw = () => {
      frame = 0;
      if (motion.matches) return;
      const box = orb.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (pointer.x - box.left - box.width / 2) / (window.innerWidth * .32)));
      const y = Math.max(-1, Math.min(1, (pointer.y - box.top - box.height / 2) / (window.innerHeight * .32)));
      orb.style.setProperty("--look-x", `${x * 25}px`);
      orb.style.setProperty("--look-y", `${y * 19}px`);
      orb.style.setProperty("--axis-turn", `${x * 8}deg`);
    };
    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const name of ["--look-x", "--look-y", "--axis-turn"]) orb.style.removeProperty(name);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(blinkTimer.current);
      window.clearTimeout(smileTimer.current);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  const smile = () => {
    window.clearTimeout(blinkTimer.current);
    window.clearTimeout(smileTimer.current);
    setExpression("blink");
    blinkTimer.current = window.setTimeout(() => {
      setExpression("smile");
      smileTimer.current = window.setTimeout(() => setExpression("idle"), 700);
    }, 220);
  };

  return (
    <div className="center-reserve">
      <button ref={orbRef} className={`center-orb center-orb-${expression}`} type="button" onClick={smile} aria-label="Interactive face. Move the pointer to make it look around, or click to make it blink and smile">
        <svg viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <clipPath id="orb-clip"><circle cx="120" cy="120" r="104" /></clipPath>
            <pattern id="orb-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v7" stroke="currentColor" strokeWidth="1" opacity=".3" /></pattern>
          </defs>
          <circle className="orb-shell" cx="120" cy="120" r="108" />
          <g clipPath="url(#orb-clip)">
            <g className="orb-guides">
              <path d="M12 120C68 92 172 148 228 120" />
              <path d="M120 12C92 68 148 172 120 228" />
            </g>
          </g>
          <g className="orb-face">
            <g className="orb-open-eyes">
              <rect x="71" y="91" width="31" height="59" rx="15.5" fill="url(#orb-hatch)" />
              <rect x="138" y="91" width="31" height="59" rx="15.5" fill="url(#orb-hatch)" />
              <rect x="71" y="91" width="31" height="59" rx="15.5" />
              <rect x="138" y="91" width="31" height="59" rx="15.5" />
              <circle cx="86.5" cy="91" r="2.5" /><circle cx="86.5" cy="150" r="2.5" />
              <circle cx="153.5" cy="91" r="2.5" /><circle cx="153.5" cy="150" r="2.5" />
            </g>
            <g className="orb-smile-eyes"><path d="M70 116q16-19 33 0" /><path d="M137 116q16-19 33 0" /></g>
            <path className="orb-smile-mouth" d="M100 157q20 17 40 0" />
          </g>
        </svg>
      </button>
    </div>
  );
}
