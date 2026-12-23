import { useEffect, useRef, type CSSProperties } from "react";

/** Shared roughening filter. Gives every line a slightly imperfect, pen-drawn edge. */
export function SketchDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <filter id="sketch-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

function radialHatch(cx: number, cy: number, r0: number, r1: number, count: number): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    const x1 = cx + Math.cos(a) * r1;
    const y1 = cy + Math.sin(a) * r1;
    d += `M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  return d;
}

const IRIS_HATCH = radialHatch(80, 50, 15, 21.5, 40);

/**
 * An ink eye that follows the pointer. The pupil moves through a ref with
 * no React state updates, and tracking is disabled for touch devices and
 * users who prefer reduced motion.
 */
export function EyeSketch({ className, style }: { className?: string; style?: CSSProperties }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const pupil = pupilRef.current;
    if (!svg || !pupil) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canHover.matches || reduce.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const onMove = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(dist / 480, 1);
      x = (dx / dist) * strength * 11;
      y = (dy / dist) * strength * 11;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          pupil.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
        });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 160 100"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g
        filter="url(#sketch-rough)"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 50 C40 6, 120 6, 152 50 C120 94, 40 94, 8 50 Z" />
        <path d="M16 50 C46 24, 114 24, 144 50" strokeWidth={1.5} opacity={0.8} />
        <path d="M48 27 L42 14 M70 19 L67 5 M92 19 L95 5 M114 27 L120 14" strokeWidth={2} />
        <circle cx={80} cy={50} r={24} stroke="#5B0F18" />
        <path d={IRIS_HATCH} stroke="#5B0F18" strokeWidth={1} opacity={0.75} />
        <g ref={pupilRef}>
          <circle cx={80} cy={50} r={9} fill="currentColor" stroke="none" />
          <circle cx={76} cy={46} r={2.4} stroke="none" style={{ fill: "var(--paper)" }} />
        </g>
      </g>
    </svg>
  );
}

/** A small hand-drawn three-layer network, with burgundy marking one path through it. */
export function NetworkSketch({ className }: { className?: string }) {
  const layers = [
    { x: 50, ys: [40, 100, 160, 220] },
    { x: 180, ys: [20, 75, 130, 185, 240] },
    { x: 310, ys: [95, 175] },
  ];

  const nodes = layers.map((layer, li) =>
    layer.ys.map((y, ni) => ({
      x: layer.x + Math.sin((li + 1) * (ni + 3) * 7.31) * 1.6,
      y: y + Math.cos((li + 2) * (ni + 1) * 5.17) * 1.8,
    })),
  );

  const edges: { a: { x: number; y: number }; b: { x: number; y: number }; hot: boolean }[] = [];
  for (let li = 0; li < nodes.length - 1; li++) {
    nodes[li].forEach((a, ai) => {
      nodes[li + 1].forEach((b, bi) => {
        const hot = (li === 0 && ai === 1 && bi === 2) || (li === 1 && ai === 2 && bi === 0);
        edges.push({ a, b, hot });
      });
    });
  }

  return (
    <svg viewBox="0 0 360 290" className={className} aria-hidden="true" focusable="false">
      <g filter="url(#sketch-rough)" fill="none" strokeLinecap="round">
        {edges.map((e, i) => (
          <line
            key={i}
            x1={e.a.x}
            y1={e.a.y}
            x2={e.b.x}
            y2={e.b.y}
            stroke={e.hot ? "#5B0F18" : "currentColor"}
            strokeWidth={e.hot ? 2.4 : 1.1}
            opacity={e.hot ? 1 : 0.32}
          />
        ))}
        {nodes.flat().map((n, i) => {
          const isOutput = i >= 9 && i <= 10;
          const isHot = i === 1 || i === 6 || i === 9;
          return (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={11}
              strokeWidth={2}
              stroke={isHot ? "#5B0F18" : "currentColor"}
              style={{ fill: isOutput && i === 9 ? "#5B0F18" : "var(--paper)" }}
            />
          );
        })}
      </g>
      <g
        fontFamily="var(--font-hand)"
        fontStyle="italic"
        fontSize={24}
        fill="currentColor"
        textAnchor="middle"
      >
        <text x={50} y={270}>tokens</text>
        <text x={180} y={276}>embeddings</text>
        <text x={310} y={222}>label</text>
      </g>
    </svg>
  );
}

/** A tapered burgundy brushstroke that reveals itself from left to right on load. */
export function Brushstroke({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 60"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g className="brush-in">
        <path
          d="M10 34 C180 18, 420 10, 620 22 C760 30, 880 14, 992 26 C900 32, 760 40, 610 42 C430 46, 220 52, 14 40 Z"
          fill="currentColor"
        />
        <path
          d="M60 48 C300 42, 560 44, 800 38"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={0.7}
        />
      </g>
    </svg>
  );
}
