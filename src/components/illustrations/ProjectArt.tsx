import type { CSSProperties, ReactNode } from "react";
import type { ProjectArtKey } from "@/types/content";

const INK = "#F8F1E7";
const PANEL = "#5B0F18";
const hand: CSSProperties = { fontFamily: "var(--font-hand)", fontStyle: "italic", fill: INK, stroke: "none" };
const fillPanel: CSSProperties = { fill: PANEL };

const frame = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Panel({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 600 420" className="block h-auto w-full" aria-hidden="true" focusable="false" data-art={label}>
      <rect width="600" height="420" style={fillPanel} />
      {children}
    </svg>
  );
}

/** Speech bubbles pass through a binary classifier, then a three-way classifier. */
function HateSpeechArt() {
  const bubbles = [0, 95, 190];
  const diagonals = Array.from({ length: 9 }, (_, k) => 190 + k * 10);
  const diagonals2 = Array.from({ length: 9 }, (_, k) => 310 + k * 10);
  return (
    <Panel label="hate-speech">
      <defs>
        <clipPath id="hs-clip-a">
          <rect x={190} y={130} width={72} height={120} />
        </clipPath>
        <clipPath id="hs-clip-b">
          <rect x={310} y={110} width={72} height={160} />
        </clipPath>
      </defs>
      <g filter="url(#sketch-rough)" {...frame}>
        {bubbles.map((dy, i) => (
          <g key={i} transform={`translate(0 ${dy})`}>
            <path
              d="M30 60 H140 Q150 60 150 70 V110 Q150 120 140 120 H92 L72 142 L76 120 H30 Q20 120 20 110 V70 Q20 60 30 60 Z"
              style={fillPanel}
            />
            <path d={i === 1 ? "M38 82 H132 M38 96 H104" : "M38 82 H122 M38 96 H96"} strokeWidth={1.6} />
          </g>
        ))}
        <path d="M152 90 C172 90, 176 150, 190 150" />
        <path d="M152 185 C170 185, 176 190, 190 190" />
        <path d="M152 280 C172 280, 176 232, 190 230" />

        <rect x={190} y={130} width={72} height={120} style={fillPanel} />
        {diagonals.map((x) => (
          <line key={x} x1={x} y1={130} x2={x - 40} y2={250} strokeWidth={1} opacity={0.55} clipPath="url(#hs-clip-a)" />
        ))}
        <rect x={190} y={130} width={72} height={120} />

        <path d="M226 130 V70 H300" strokeDasharray="5 6" />
        <path d="M262 190 H310" strokeWidth={4} />

        <rect x={310} y={110} width={72} height={160} style={fillPanel} />
        {diagonals2.map((x) => (
          <line key={x} x1={x} y1={110} x2={x - 40} y2={270} strokeWidth={1} opacity={0.55} clipPath="url(#hs-clip-b)" />
        ))}
        <rect x={310} y={110} width={72} height={160} />

        <path d="M382 150 H420 M382 190 H420 M382 230 H420" />
      </g>
      <g style={hand} fontSize={22} textAnchor="middle">
        <text x={226} y={118}>binary</text>
        <text x={286} y={180}>hate</text>
        <text x={346} y={98}>3-way</text>
        <text x={306} y={58} textAnchor="start">non-hate</text>
      </g>
      <g style={hand} fontSize={24}>
        <text x={426} y={156}>Offensive</text>
        <text x={426} y={196}>Community-Based</text>
        <text x={426} y={236}>Gender-Based</text>
      </g>
    </Panel>
  );
}

/** Stacked documents are embedded, passed through a quantum circuit, then searched by similarity. */
function QuantRagArt() {
  return (
    <Panel label="quantrag">
      <g filter="url(#sketch-rough)" {...frame}>
        <rect x={30} y={140} width={110} height={150} style={fillPanel} transform="rotate(-8 85 215)" />
        <rect x={44} y={120} width={110} height={150} style={fillPanel} transform="rotate(-3 99 195)" />
        <g transform="rotate(2 113 175)">
          <rect x={58} y={100} width={110} height={150} style={fillPanel} />
          <path d="M74 124 H152 M74 140 H146 M74 156 H154 M74 172 H138 M74 188 H150 M74 204 H120" strokeWidth={1.5} />
        </g>

        <path d="M168 180 H200" strokeDasharray="4 6" />

        {[120, 180, 240, 300].map((y) => (
          <g key={y}>
            <path d={`M200 ${y} H386`} />
            <rect x={226} y={y - 12} width={24} height={24} style={fillPanel} />
            <rect x={386} y={y - 12} width={26} height={24} style={fillPanel} />
            <path d={`M392 ${y + 4} Q399 ${y - 10} 406 ${y + 4} M399 ${y + 4} L406 ${y - 6}`} strokeWidth={1.6} />
          </g>
        ))}
        <path d="M300 180 V240" />
        <circle cx={300} cy={180} r={4.5} style={{ fill: INK }} />
        <circle cx={300} cy={240} r={9} style={fillPanel} />
        <path d="M300 231 V249 M291 240 H309" strokeWidth={1.6} />
        <path d="M360 120 V300" />
        <circle cx={360} cy={120} r={4.5} style={{ fill: INK }} />
        <circle cx={360} cy={300} r={4.5} style={{ fill: INK }} />

        <path d="M412 240 C436 240, 446 300, 468 300" />
        {[30, 70, 50, 110, 80, 40, 95, 60].map((h, i) => (
          <rect key={i} x={468 + i * 14} y={340 - h} width={9} height={h} style={{ fill: INK, stroke: "none" }} />
        ))}
        <path d="M468 340 H580" />
        <circle cx={512} cy={160} r={30} style={fillPanel} />
        <path d="M534 182 L556 204" strokeWidth={3} />
      </g>
      <g style={hand} fontSize={26}>
        <text x={222} y={100}>qubits</text>
        <text x={466} y={372}>FAISS search</text>
      </g>
    </Panel>
  );
}

/** Sources are chunked with overlap, embedded into a vector store, and read back into a chat. */
function IngestionArt() {
  const dots: [number, number][] = [
    [348, 176], [366, 170], [358, 192], [374, 206], [344, 214], [362, 232], [378, 186], [350, 248],
  ];
  return (
    <Panel label="ingestion">
      <g filter="url(#sketch-rough)" {...frame}>
        <path d="M40 70 H96 L116 90 V138 H40 Z" />
        <path d="M96 70 V90 H116 M52 104 H104 M52 118 H98" strokeWidth={1.6} />
        <path d="M40 168 H116 V224 H40 Z" />
        <path d="M52 186 H104 M52 200 H96" strokeWidth={1.6} />
        <path d="M40 262 V300 A38 10 0 0 0 116 300 V262" />
        <path d="M40 262 A38 10 0 0 1 116 262 A38 10 0 0 1 40 262 Z" />
        <path d="M40 282 A38 10 0 0 0 116 282" strokeWidth={1.4} />
        <path d="M124 112 H164 M124 196 H164 M124 281 H164" />

        <rect x={170} y={60} width={96} height={280} style={fillPanel} />
        <path d="M184 84 H250 M184 98 H244 M184 112 H252" strokeWidth={1.5} />
        <rect x={172} y={124} width={92} height={34} strokeDasharray="4 4" strokeWidth={1.4} />
        <path d="M184 146 H248 M184 160 H240 M184 174 H250 M184 188 H236" strokeWidth={1.5} />
        <rect x={172} y={206} width={92} height={36} strokeDasharray="4 4" strokeWidth={1.4} />
        <path d="M184 228 H250 M184 242 H244 M184 256 H252 M184 270 H232" strokeWidth={1.5} />

        <path d="M266 190 H326" />

        <path d="M330 150 V260 A30 10 0 0 0 390 260 V150" style={fillPanel} />
        <path d="M330 150 A30 10 0 0 1 390 150 A30 10 0 0 1 330 150 Z" style={fillPanel} />
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} style={{ fill: INK, stroke: "none" }} />
        ))}

        <path d="M392 196 C404 196, 412 170, 430 170" />
        <rect x={430} y={90} width={150} height={34} />
        <path d="M446 106 H560" strokeWidth={1.6} />
        <rect x={430} y={150} width={150} height={110} />
        <path d="M446 170 H562 M446 186 H552 M446 202 H560 M446 218 H520" strokeWidth={1.6} />

        <path d="M505 260 V290" strokeDasharray="4 5" />
        <rect x={430} y={290} width={150} height={40} style={fillPanel} />
        <path d="M442 302 L460 318 M458 302 L476 318 M474 302 L492 318 M490 302 L508 318 M506 302 L524 318 M522 302 L540 318 M538 302 L556 318" strokeWidth={1.1} opacity={0.6} />
      </g>
      <g style={hand} fontSize={24}>
        <text x={170} y={50}>chunks</text>
        <text x={330} y={138}>Qdrant</text>
        <text x={430} y={282}>Redis memory</text>
      </g>
    </Panel>
  );
}

/** A compliance checklist on the left, and a cascade of dependent gaps on the right. */
function EsiaArt() {
  const rows = [130, 166, 202, 238, 274, 310];
  const marks = ["tick", "tick", "cross", "tick", "cross", "tick"] as const;
  const root = { x: 420, y: 110 };
  const children = [
    { x: 320, y: 220, failed: true },
    { x: 420, y: 220, failed: true },
    { x: 520, y: 220, failed: false },
  ];
  const grand = [
    { x: 290, y: 330, parent: 0 },
    { x: 352, y: 330, parent: 0 },
    { x: 430, y: 330, parent: 1 },
    { x: 520, y: 330, parent: 2 },
  ];
  return (
    <Panel label="esia">
      <g filter="url(#sketch-rough)" {...frame}>
        <rect x={40} y={50} width={180} height={330} />
        <path d="M60 80 H200 M60 94 H170" strokeWidth={1.6} />
        {rows.map((y, i) => (
          <g key={y}>
            <rect x={60} y={y - 9} width={16} height={16} strokeWidth={1.6} />
            <path d={`M${200 - (i % 2) * 24} ${y} H${86 + ((i * 17) % 40)}`} strokeWidth={1.6} />
            {marks[i] === "tick" ? (
              <path d={`M63 ${y - 1} L67 ${y + 4} L74 ${y - 8}`} strokeWidth={2} />
            ) : (
              <path d={`M63 ${y - 8} L73 ${y + 2} M73 ${y - 8} L63 ${y + 2}`} strokeWidth={2} />
            )}
          </g>
        ))}

        {children.map((c, i) => (
          <path
            key={`r${i}`}
            d={`M${root.x} ${root.y + 22} L${c.x} ${c.y - 16}`}
            strokeDasharray={c.failed ? "5 6" : undefined}
          />
        ))}
        {grand.map((g, i) => {
          const parent = children[g.parent];
          return (
            <path
              key={`g${i}`}
              d={`M${parent.x} ${parent.y + 16} L${g.x} ${g.y - 12}`}
              strokeDasharray={parent.failed ? "5 6" : undefined}
            />
          );
        })}

        <circle cx={root.x} cy={root.y} r={22} style={fillPanel} strokeWidth={2.6} />
        <circle cx={root.x} cy={root.y} r={13} strokeWidth={1.6} />
        {children.map((c, i) => (
          <circle key={`c${i}`} cx={c.x} cy={c.y} r={16} style={fillPanel} />
        ))}
        {grand.map((g, i) => (
          <circle key={`n${i}`} cx={g.x} cy={g.y} r={12} style={fillPanel} />
        ))}
      </g>
      <g style={hand} fontSize={24}>
        <text x={420} y={66} textAnchor="middle">root gap</text>
        <text x={520} y={382} textAnchor="end">183 standards</text>
      </g>
    </Panel>
  );
}

/** A transcript flows into a three-column task board, with the speakers labelled by hand. */
function MeetingMindArt() {
  const heights = [10, 26, 18, 40, 22, 50, 30, 14, 44, 26, 36, 16, 28, 10];
  const notes = [
    { x: 312, y: 116, w: 70, h: 50, rot: -3 },
    { x: 312, y: 186, w: 70, h: 46, rot: 2 },
    { x: 402, y: 116, w: 70, h: 50, rot: 3 },
    { x: 492, y: 116, w: 70, h: 46, rot: -2 },
    { x: 492, y: 186, w: 70, h: 46, rot: 2 },
    { x: 492, y: 256, w: 70, h: 50, rot: -1 },
  ];
  return (
    <Panel label="meetingmind">
      <g filter="url(#sketch-rough)" {...frame}>
        <path d="M40 56 H250 Q260 56 260 66 V170 Q260 180 250 180 H96 L70 204 L76 180 H50 Q40 180 40 170 V66 Q40 56 50 56 Z" style={fillPanel} />
        {heights.map((h, i) => {
          const x = 66 + i * 13;
          return <path key={i} d={`M${x} ${118 - h / 2} V${118 + h / 2}`} strokeWidth={3} />;
        })}
        <path d="M150 190 V226" strokeDasharray="4 5" />
        {[250, 276, 302, 328].map((y, i) => (
          <path key={y} d={`M132 ${y} H${i % 2 === 0 ? 240 : 206}`} strokeWidth={1.6} />
        ))}
        <path d="M246 262 C262 262, 280 236, 300 232" />

        <rect x={300} y={60} width={270} height={300} />
        <path d="M300 100 H570 M390 60 V360 M480 60 V360" strokeWidth={1.6} />
        {notes.map((n, i) => (
          <g key={i} transform={`rotate(${n.rot} ${n.x + n.w / 2} ${n.y + n.h / 2})`}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} style={fillPanel} />
            <path d={`M${n.x + 10} ${n.y + 18} H${n.x + n.w - 10} M${n.x + 10} ${n.y + 32} H${n.x + n.w - 22}`} strokeWidth={1.4} />
          </g>
        ))}
      </g>
      <g style={hand} fontSize={20}>
        <text x={40} y={244}>speaker 1</text>
        <text x={40} y={270}>speaker 2</text>
        <text x={40} y={296}>speaker 1</text>
        <text x={40} y={322}>speaker 2</text>
        <text x={312} y={90}>to do</text>
        <text x={402} y={90}>doing</text>
        <text x={492} y={90}>done</text>
      </g>
    </Panel>
  );
}

/** A URL is split into a safe branch and a phishing branch, with a frozen BERT stack beneath. */
function PhishingArt() {
  const layers = [352, 332, 312];
  return (
    <Panel label="phishing">
      <g filter="url(#sketch-rough)" {...frame}>
        <rect x={40} y={50} width={520} height={44} />
        <path d="M200 94 C200 130, 150 140, 150 200 M400 94 C400 130, 450 140, 450 200" />
        <rect x={80} y={200} width={140} height={60} />
        <path d="M126 230 L144 246 L172 214" strokeWidth={3} />
        <rect x={380} y={200} width={140} height={60} />
        <path d="M418 214 L472 246 M472 214 L418 246" strokeWidth={3} />

        {layers.map((y) => (
          <g key={y}>
            <rect x={250} y={y} width={100} height={16} style={fillPanel} />
            {Array.from({ length: 6 }, (_, k) => (
              <path key={k} d={`M${256 + k * 16} ${y + 16} L${264 + k * 16} ${y}`} strokeWidth={1.1} opacity={0.6} />
            ))}
          </g>
        ))}
        <rect x={250} y={292} width={100} height={16} style={{ fill: INK }} />
      </g>
      <g style={hand} fontSize={26}>
        <text x={62} y={80}>https://</text>
        <text x={150} y={292} textAnchor="middle">safe</text>
        <text x={450} y={292} textAnchor="middle">phishing</text>
        <text x={236} y={346} textAnchor="end" fontSize={22}>frozen layers</text>
        <text x={364} y={304} textAnchor="start" fontSize={22}>pooler trained</text>
      </g>
    </Panel>
  );
}

export function ProjectArt({ art }: { art: ProjectArtKey }) {
  switch (art) {
    case "hate-speech":
      return <HateSpeechArt />;
    case "quantrag":
      return <QuantRagArt />;
    case "ingestion":
      return <IngestionArt />;
    case "esia":
      return <EsiaArt />;
    case "meetingmind":
      return <MeetingMindArt />;
    case "phishing":
      return <PhishingArt />;
  }
}
