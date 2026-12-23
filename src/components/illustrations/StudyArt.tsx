import type { CSSProperties } from "react";

const paper: CSSProperties = { fill: "var(--paper)" };

/** A pencil-and-ink laptop with a document stack behind it and a small graph on screen. */
export function LaptopSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 400" className={className} aria-hidden="true" focusable="false">
      <g
        filter="url(#sketch-rough)"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x={18} y={104} width={90} height={116} transform="rotate(-6 63 162)" style={paper} />
        <rect x={28} y={94} width={90} height={116} transform="rotate(-2 73 152)" style={paper} />
        <g transform="rotate(3 80 150)">
          <rect x={38} y={112} width={90} height={116} style={paper} />
          <path d="M52 130 H116 M52 144 H112 M52 158 H118 M52 172 H106 M52 186 H114 M52 200 H96" strokeWidth={1.4} />
        </g>

        <path d="M104 44 Q104 34 114 34 H342 Q352 34 352 44 V226 H104 Z" style={paper} />
        <path d="M118 52 H338 V212 H118 Z" strokeWidth={1.4} />

        <g stroke="#5B0F18" strokeWidth={2}>
          <path d="M150 112 L200 92 M150 112 L200 150 M200 92 L262 118 M200 150 L262 118 M200 150 L262 172" />
        </g>
        <circle cx={150} cy={112} r={8} style={paper} />
        <circle cx={200} cy={92} r={8} style={paper} />
        <circle cx={200} cy={150} r={8} style={paper} />
        <circle cx={262} cy={118} r={8} style={paper} />
        <circle cx={262} cy={172} r={8} style={paper} stroke="#5B0F18" />
        <path d="M136 192 H252 M136 204 H220" strokeWidth={1.8} />
        <circle cx={306} cy={146} r={22} style={paper} />
        <path d="M322 162 L340 180" strokeWidth={3} />

        <path d="M58 226 H398 L416 296 H40 Z" style={paper} />
        <path d="M184 226 Q196 238 226 238 H270 Q296 238 306 226" strokeWidth={1.4} />
        <path d="M120 252 H338 M100 268 H374 M90 284 H388" strokeWidth={1.2} opacity={0.6} />
      </g>
      <g fontFamily="var(--font-hand)" fontStyle="italic" fontSize={30} fill="currentColor">
        <text x={112} y={24}>documents in, answers out</text>
      </g>
    </svg>
  );
}

/** A hand-drawn envelope with a letter and a stamp, drawn in cream ink on burgundy. */
export function ContactSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 250" className={className} aria-hidden="true" focusable="false">
      <g
        filter="url(#sketch-rough)"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M74 88 V32 H246 V88" style={paper} />
        <path d="M92 52 H226 M92 66 H200 M92 80 H172" strokeWidth={1.6} />
        <path d="M24 88 H296 V216 H24 Z" style={paper} />
        <path d="M24 88 L160 172 L296 88" />
        <path d="M24 216 L118 146 M296 216 L202 146" strokeWidth={1.6} />
        <rect x={238} y={106} width={44} height={50} strokeWidth={1.8} />
        <path d="M244 116 L276 146 M244 130 L262 146 M250 110 L276 136" strokeWidth={1.2} />
      </g>
      <text
        x={38}
        y={244}
        fontFamily="var(--font-hand)"
        fontStyle="italic"
        fontSize={32}
        fill="currentColor"
      >
        write me a line
      </text>
    </svg>
  );
}
