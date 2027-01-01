"use client";

import { useEffect, useRef, useState } from "react";

export default function CenterOrb({ reaction }: { reaction: number }) {
  const orbRef = useRef<HTMLButtonElement>(null);
  const blinkTimer = useRef<number | undefined>(undefined);
  const smileTimer = useRef<number | undefined>(undefined);
  const [expression, setExpression] = useState<"idle" | "blink" | "smile">("idle");

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;
    const horizontal = orb.querySelector<SVGPathElement>(".orb-axis-x");
    const vertical = orb.querySelector<SVGPathElement>(".orb-axis-y");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = { x: 0, y: 0 };
    let position = { x: 0, y: 0 };

    const render = () => {
      const box = orb.getBoundingClientRect();
      const yaw = position.x * .62;
      const pitch = position.y * .62;
      const normal = [Math.sin(yaw), Math.sin(pitch) * Math.cos(yaw), Math.cos(pitch) * Math.cos(yaw)];
      const right = [Math.cos(yaw), -Math.sin(pitch) * Math.sin(yaw), -Math.cos(pitch) * Math.sin(yaw)];
      const down = [0, Math.cos(pitch), -Math.sin(pitch)];
      const axis = (tangent: number[]) => {
        const middle = Math.atan2(tangent[2], normal[2]);
        return Array.from({ length: 25 }, (_, index) => {
          const angle = middle - Math.PI / 2 + index * Math.PI / 24;
          const x = 120 + 104 * (normal[0] * Math.cos(angle) + tangent[0] * Math.sin(angle));
          const y = 120 + 104 * (normal[1] * Math.cos(angle) + tangent[1] * Math.sin(angle));
          return `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
        }).join(" ");
      };
      orb.style.setProperty("--look-x", `${normal[0] * 104 * box.width / 240}px`);
      orb.style.setProperty("--look-y", `${normal[1] * 104 * box.height / 240}px`);
      orb.style.setProperty("--face-scale", `${Math.min(1, (98 - 104 * Math.hypot(normal[0], normal[1])) / 53)}`);
      horizontal?.setAttribute("d", axis(right));
      vertical?.setAttribute("d", axis(down));
    };
    const draw = () => {
      position.x += (target.x - position.x) * .18;
      position.y += (target.y - position.y) * .18;
      render();
      if (Math.hypot(target.x - position.x, target.y - position.y) > .001) frame = requestAnimationFrame(draw);
      else frame = 0;
    };
    const move = (event: PointerEvent) => {
      if (motion.matches) return;
      const box = orb.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) / (window.innerWidth * .32);
      const y = (event.clientY - box.top - box.height / 2) / (window.innerHeight * .32);
      const distance = Math.max(1, Math.hypot(x, y));
      target = { x: x / distance, y: y / distance };
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target = { x: 0, y: 0 };
      position = { x: 0, y: 0 };
      render();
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

  useEffect(() => {
    if (!reaction) return;
    window.clearTimeout(blinkTimer.current);
    window.clearTimeout(smileTimer.current);
    setExpression("blink");
    blinkTimer.current = window.setTimeout(() => setExpression("idle"), 260);
  }, [reaction]);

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
            <pattern id="orb-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="currentColor" strokeWidth=".8" /></pattern>
          </defs>
          <circle className="orb-shell" cx="120" cy="120" r="108" />
          <g clipPath="url(#orb-clip)">
            <g className="orb-guides">
              <path className="orb-axis-x" d="M16 120 Q120 120 224 120" />
              <path className="orb-axis-y" d="M120 16 Q120 120 120 224" />
            </g>
          </g>
          <g clipPath="url(#orb-clip)"><g className="orb-face">
            <g className="orb-open-eyes">
              {[77, 139].map((x) => <g key={x}>
                <rect x={x} y="94" width="24" height="46" rx="10" />
                {[x, x + 24].flatMap((side) => [105, 117, 129].map((y) => <circle key={`${side}-${y}`} cx={side} cy={y} r="2" />))}
                {[x + 8, x + 16].flatMap((point) => [94, 140].map((y) => <rect className="orb-point" key={`${point}-${y}`} x={point - 1.8} y={y - 1.8} width="3.6" height="3.6" />))}
              </g>)}
            </g>
            <g className="orb-smile-eyes"><path d="M77 118q12-14 24 0" /><path d="M139 118q12-14 24 0" /></g>
            <path className="orb-smile-mouth" d="M104 153q16 13 32 0" />
          </g></g>
        </svg>
      </button>
    </div>
  );
}
