type SchematicTheme = "dark" | "paper";

type SchematicProps = {
  theme?: SchematicTheme;
  className?: string;
};

type Palette = {
  bg: string;
  surface: string;
  surfaceElevated: string;
  grid: string;
  rule: string;
  ruleStrong: string;
  ink: string;
  muted: string;
  subtle: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  warn: string;
  warnSoft: string;
};

function getPalette(theme: SchematicTheme): Palette {
  if (theme === "paper") {
    return {
      bg: "#EFEFEB",
      surface: "#F6F6F4",
      surfaceElevated: "#FFFFFF",
      grid: "rgba(17, 17, 17, 0.055)",
      rule: "rgba(17, 17, 17, 0.16)",
      ruleStrong: "rgba(17, 17, 17, 0.36)",
      ink: "#111111",
      muted: "#4E4E4A",
      subtle: "#6C6C66",
      accent: "#3A4E9E",
      accentSoft: "rgba(58, 78, 158, 0.09)",
      accentBorder: "rgba(58, 78, 158, 0.42)",
      warn: "#5A5A54",
      warnSoft: "rgba(17, 17, 17, 0.04)",
    };
  }

  return {
    bg: "#0C0C0E",
    surface: "#121318",
    surfaceElevated: "#171922",
    grid: "rgba(246, 246, 244, 0.045)",
    rule: "rgba(246, 246, 244, 0.14)",
    ruleStrong: "rgba(246, 246, 244, 0.30)",
    ink: "#F4F4F1",
    muted: "#A6A8B3",
    subtle: "#787B87",
    accent: "#889BE6",
    accentSoft: "rgba(110, 132, 224, 0.14)",
    accentBorder: "rgba(136, 155, 230, 0.50)",
    warn: "#C4C6CE",
    warnSoft: "rgba(246, 246, 244, 0.04)",
  };
}

const MONO = "var(--font-mono), 'IBM Plex Mono', monospace";
const SANS = "var(--font-sans), 'Geist', sans-serif";

/**
 * HF-05 (4:3) — Modular Software Architecture Visualization
 * Represents Digital Product & Web Engineering (supporting capability).
 */
export function SoftwareArchitectureSvg({
  theme = "dark",
  className = "",
}: SchematicProps) {
  const p = getPalette(theme);

  const layers = [
    {
      y: 88,
      h: 72,
      idx: "01",
      title: "INTERFACE SHELL",
      modules: [
        { x: 186, w: 128, label: "Web App" },
        { x: 326, w: 128, label: "Internal UI" },
        { x: 466, w: 126, label: "Design System" },
      ],
      highlight: false,
    },
    {
      y: 184,
      h: 72,
      idx: "02",
      title: "SERVICE MODULES",
      modules: [
        { x: 186, w: 128, label: "Workflow State" },
        { x: 326, w: 128, label: "Domain Logic" },
        { x: 466, w: 126, label: "Access Control" },
      ],
      highlight: true,
    },
    {
      y: 280,
      h: 72,
      idx: "03",
      title: "API & CONTRACTS",
      modules: [
        { x: 186, w: 196, label: "Typed Endpoints" },
        { x: 394, w: 198, label: "Event / Job Hooks" },
      ],
      highlight: false,
    },
    {
      y: 376,
      h: 62,
      idx: "04",
      title: "RUNTIME BOUNDARY",
      modules: [
        { x: 186, w: 196, label: "Data Store" },
        { x: 394, w: 198, label: "Private / Cloud Host" },
      ],
      highlight: false,
    },
  ];

  return (
    <svg
      viewBox="0 0 640 480"
      width="640"
      height="480"
      className={`editorial-schematic${className ? ` ${className}` : ""}`}
      role="img"
      aria-labelledby="hf05-title hf05-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="hf05-title">
        Modular software architecture schematic (HF-05)
      </title>
      <desc id="hf05-desc">
        Four horizontal engineering layers connecting Interface Shell, Service
        Modules, API and Contracts, and Runtime Boundary.
      </desc>

      <defs>
        <pattern
          id={`hf05-grid-${theme}`}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke={p.grid}
            strokeWidth="1"
          />
        </pattern>
        <marker
          id={`hf05-arr-${theme}`}
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 6 4 L 1 6.5" fill="none" stroke={p.accent} strokeWidth="1.2" />
        </marker>
      </defs>

      <rect width="640" height="480" fill={p.bg} />
      <rect width="640" height="480" fill={`url(#hf05-grid-${theme})`} />

      {/* Top technical header bar */}
      <line x1="36" y1="54" x2="604" y2="54" stroke={p.rule} strokeWidth="1" />
      <text
        x="36"
        y="40"
        fill={p.muted}
        fontFamily={MONO}
        fontSize="10.5"
        letterSpacing="0.14em"
      >
        HF-05 · MODULAR SYSTEM ARCHITECTURE
      </text>
      <text
        x="604"
        y="40"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="10"
        letterSpacing="0.14em"
      >
        CONCEPTUAL BLUEPRINT
      </text>

      {/* Layer rows */}
      {layers.map((layer) => (
        <g key={layer.idx}>
          <rect
            x="36"
            y={layer.y}
            width="568"
            height={layer.h}
            fill={layer.highlight ? p.accentSoft : p.surface}
            stroke={layer.highlight ? p.accentBorder : p.rule}
            strokeWidth="1"
          />
          <text
            x="52"
            y={layer.y + 26}
            fill={layer.highlight ? p.accent : p.subtle}
            fontFamily={MONO}
            fontSize="10"
            letterSpacing="0.14em"
          >
            {layer.idx}
          </text>
          <text
            x="52"
            y={layer.y + 45}
            fill={p.ink}
            fontFamily={MONO}
            fontSize="10.5"
            fontWeight="500"
            letterSpacing="0.08em"
          >
            {layer.title}
          </text>

          {/* Vertical divider between label column and modules */}
          <line
            x1="172"
            y1={layer.y + 12}
            x2="172"
            y2={layer.y + layer.h - 12}
            stroke={layer.highlight ? p.accentBorder : p.rule}
            strokeWidth="1"
          />

          {/* Sub-modules */}
          {layer.modules.map((mod) => (
            <g key={mod.label}>
              <rect
                x={mod.x}
                y={layer.y + 14}
                width={mod.w}
                height={layer.h - 28}
                fill={p.surfaceElevated}
                stroke={layer.highlight ? p.accentBorder : p.ruleStrong}
                strokeWidth="0.9"
              />
              <text
                x={mod.x + mod.w / 2}
                y={layer.y + layer.h / 2 + 4}
                textAnchor="middle"
                fill={p.ink}
                fontFamily={SANS}
                fontSize="11.5"
                fontWeight="450"
              >
                {mod.label}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Vertical layer connectors */}
      {[250, 390, 529].map((cx) => (
        <g key={`c1-${cx}`}>
          <line
            x1={cx}
            y1="160"
            x2={cx}
            y2="184"
            stroke={cx === 390 ? p.accent : p.ruleStrong}
            strokeWidth={cx === 390 ? "1.3" : "1"}
          />
          <circle cx={cx} cy="160" r="2.2" fill={cx === 390 ? p.accent : p.subtle} />
          <circle cx={cx} cy="184" r="2.2" fill={cx === 390 ? p.accent : p.subtle} />
        </g>
      ))}

      {[284, 493].map((cx) => (
        <g key={`c2-${cx}`}>
          <line
            x1={cx}
            y1="256"
            x2={cx}
            y2="280"
            stroke={cx === 284 ? p.accent : p.ruleStrong}
            strokeWidth={cx === 284 ? "1.3" : "1"}
          />
          <circle cx={cx} cy="256" r="2.2" fill={cx === 284 ? p.accent : p.subtle} />
          <circle cx={cx} cy="280" r="2.2" fill={cx === 284 ? p.accent : p.subtle} />
          <line
            x1={cx}
            y1="352"
            x2={cx}
            y2="376"
            stroke={p.ruleStrong}
            strokeWidth="1"
          />
          <circle cx={cx} cy="352" r="2.2" fill={p.subtle} />
          <circle cx={cx} cy="376" r="2.2" fill={p.subtle} />
        </g>
      ))}

      {/* Outer dashed boundary rail */}
      <line x1="36" y1="454" x2="604" y2="454" stroke={p.rule} strokeWidth="1" />
      <text
        x="36"
        y="468"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        TYPED BOUNDARIES · MAINTAINABLE HANDOVER
      </text>
      <text
        x="604"
        y="468"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        SUPPORTING CAPABILITY
      </text>
    </svg>
  );
}

/**
 * HF-07a (3:2) — Advanced RAG & Document Retrieval Conceptual Schematic
 * Flow: DOCUMENTS → CHUNKING → INDEX → RETRIEVAL → REVIEW GATE
 */
export function RagRetrievalSvg({
  theme = "dark",
  className = "",
}: SchematicProps) {
  const p = getPalette(theme);

  const stages = [
    {
      x: 42,
      idx: "01",
      title: "DOCUMENTS",
      lines: ["PDFs & manuals", "Specs & records", "Structured files"],
      accent: false,
    },
    {
      x: 174,
      idx: "02",
      title: "CHUNKING",
      lines: ["Section parse", "Table preserve", "Metadata tags"],
      accent: false,
    },
    {
      x: 306,
      idx: "03",
      title: "INDEX",
      lines: ["Vector store", "Lexical terms", "ACL filters"],
      accent: true,
    },
    {
      x: 438,
      idx: "04",
      title: "RETRIEVAL",
      lines: ["Hybrid search", "Rerank pass", "Cited context"],
      accent: true,
    },
    {
      x: 570,
      idx: "05",
      title: "REVIEW GATE",
      lines: ["Source check", "Human sign-off", "Audit log"],
      accent: false,
    },
  ];

  const cardW = 108;
  const cardY = 148;
  const cardH = 148;

  return (
    <svg
      viewBox="0 0 720 480"
      width="720"
      height="480"
      className={`editorial-schematic${className ? ` ${className}` : ""}`}
      role="img"
      aria-labelledby="hf07a-title hf07a-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="hf07a-title">
        Advanced RAG and document retrieval schematic (HF-07a)
      </title>
      <desc id="hf07a-desc">
        Conceptual five-stage workflow from Documents through Chunking, Index,
        Retrieval, and Review Gate with a bottom source provenance return rail.
      </desc>

      <defs>
        <pattern
          id={`hf07a-grid-${theme}`}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke={p.grid}
            strokeWidth="1"
          />
        </pattern>
        <marker
          id={`hf07a-arr-${theme}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 6 4 L 1 6.5" fill="none" stroke={p.accent} strokeWidth="1.3" />
        </marker>
        <marker
          id={`hf07a-arr-muted-${theme}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 6 4 L 1 6.5" fill="none" stroke={p.ruleStrong} strokeWidth="1.2" />
        </marker>
      </defs>

      <rect width="720" height="480" fill={p.bg} />
      <rect width="720" height="480" fill={`url(#hf07a-grid-${theme})`} />

      {/* Top header */}
      <line x1="42" y1="58" x2="678" y2="58" stroke={p.rule} strokeWidth="1" />
      <text
        x="42"
        y="42"
        fill={p.muted}
        fontFamily={MONO}
        fontSize="10.5"
        letterSpacing="0.14em"
      >
        CONCEPTUAL SCHEMATIC · HF-07A
      </text>
      <text
        x="678"
        y="42"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="10"
        letterSpacing="0.14em"
      >
        RETRIEVAL &amp; REVIEW FLOW
      </text>

      {/* Section eyebrow above pipeline */}
      <text
        x="42"
        y="112"
        fill={p.ink}
        fontFamily={SANS}
        fontSize="18"
        fontWeight="500"
        letterSpacing="-0.02em"
      >
        Document-grounded retrieval architecture
      </text>
      <text
        x="42"
        y="131"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.12em"
      >
        ILLUSTRATIVE PIPELINE — NO CLIENT SCREENSHOTS OR METRICS
      </text>

      {/* Five stage nodes */}
      {stages.map((s, i) => (
        <g key={s.idx}>
          <rect
            x={s.x}
            y={cardY}
            width={cardW}
            height={cardH}
            fill={s.accent ? p.accentSoft : p.surface}
            stroke={s.accent ? p.accentBorder : p.ruleStrong}
            strokeWidth={s.accent ? "1.15" : "1"}
          />
          {/* Top hairline index strip */}
          <line
            x1={s.x}
            y1={cardY + 34}
            x2={s.x + cardW}
            y2={cardY + 34}
            stroke={s.accent ? p.accentBorder : p.rule}
            strokeWidth="1"
          />
          <text
            x={s.x + 12}
            y={cardY + 21}
            fill={s.accent ? p.accent : p.subtle}
            fontFamily={MONO}
            fontSize="10"
            letterSpacing="0.14em"
          >
            {s.idx}
          </text>
          {s.idx === "05" && (
            <circle cx={s.x + cardW - 14} cy={cardY + 17} r="3" fill={p.accent} />
          )}
          <text
            x={s.x + 12}
            y={cardY + 58}
            fill={p.ink}
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            {s.title}
          </text>
          {s.lines.map((line, li) => (
            <text
              key={line}
              x={s.x + 12}
              y={cardY + 86 + li * 20}
              fill={p.muted}
              fontFamily={SANS}
              fontSize="11"
            >
              {line}
            </text>
          ))}

          {/* Forward connector arrow */}
          {i < stages.length - 1 && (
            <line
              x1={s.x + cardW}
              y1={cardY + cardH / 2}
              x2={stages[i + 1].x - 2}
              y2={cardY + cardH / 2}
              stroke={i >= 1 && i <= 3 ? p.accent : p.ruleStrong}
              strokeWidth="1.25"
              markerEnd={
                i >= 1 && i <= 3
                  ? `url(#hf07a-arr-${theme})`
                  : `url(#hf07a-arr-muted-${theme})`
              }
            />
          )}
        </g>
      ))}

      {/* Bottom Source Provenance & Citation Traceability Rail */}
      <path
        d="M 624 296 L 624 352 L 96 352 L 96 298"
        fill="none"
        stroke={p.ruleStrong}
        strokeWidth="1"
        strokeDasharray="4 4"
        markerEnd={`url(#hf07a-arr-muted-${theme})`}
      />
      <circle cx="360" cy="352" r="3" fill={p.accent} />
      <rect x="234" y="338" width="252" height="28" fill={p.bg} stroke={p.rule} strokeWidth="1" />
      <text
        x="360"
        y="356"
        textAnchor="middle"
        fill={p.muted}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        SOURCE PROVENANCE · CITATION TRACE
      </text>

      {/* Human escalation marker under Review Gate */}
      <line x1="624" y1="352" x2="624" y2="390" stroke={p.accentBorder} strokeWidth="1" />
      <rect
        x="534"
        y="390"
        width="144"
        height="34"
        fill={p.surfaceElevated}
        stroke={p.accentBorder}
        strokeWidth="1"
      />
      <text
        x="606"
        y="411"
        textAnchor="middle"
        fill={p.ink}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.12em"
      >
        HUMAN ESCALATION
      </text>

      {/* Footer datum line */}
      <line x1="42" y1="442" x2="678" y2="442" stroke={p.rule} strokeWidth="1" />
      <text
        x="42"
        y="460"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        STUDY 01 · APPLIED AI &amp; DOCUMENT INTELLIGENCE
      </text>
      <text
        x="678"
        y="460"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        NO CLIENT DEPLOYMENT CLAIM
      </text>
    </svg>
  );
}

/**
 * HF-07b (3:2) — Data Pipeline & Knowledge Infrastructure Conceptual Schematic
 * Flow: SOURCES → EXTRACT → VALIDATE → NORMALIZE → INDEX
 * Includes branched EXCEPTIONS / QUARANTINE & HUMAN REVIEW path.
 */
export function DataPipelineSvg({
  theme = "dark",
  className = "",
}: SchematicProps) {
  const p = getPalette(theme);

  const stages = [
    { x: 42, idx: "01", title: "SOURCES", sub: "Files, sheets, APIs", accent: false },
    { x: 174, idx: "02", title: "EXTRACT", sub: "Schema adapters", accent: false },
    { x: 306, idx: "03", title: "VALIDATE", sub: "Rules & checks", accent: true },
    { x: 438, idx: "04", title: "NORMALIZE", sub: "Clean canonical", accent: false },
    { x: 570, idx: "05", title: "INDEX", sub: "Retrieval store", accent: true },
  ];

  const cardW = 108;
  const cardY = 148;
  const cardH = 112;

  return (
    <svg
      viewBox="0 0 720 480"
      width="720"
      height="480"
      className={`editorial-schematic${className ? ` ${className}` : ""}`}
      role="img"
      aria-labelledby={`hf07b-title-${theme} hf07b-desc-${theme}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={`hf07b-title-${theme}`}>
        Data pipeline and validation schematic (HF-07b)
      </title>
      <desc id={`hf07b-desc-${theme}`}>
        Conceptual five-stage pipeline from Sources through Extract, Validate,
        Normalize, and Index, with an Exceptions branch for quarantine and human
        review feeding back to validation.
      </desc>

      <defs>
        <pattern
          id={`hf07b-grid-${theme}`}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke={p.grid}
            strokeWidth="1"
          />
        </pattern>
        <marker
          id={`hf07b-arr-${theme}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 6 4 L 1 6.5" fill="none" stroke={p.accent} strokeWidth="1.3" />
        </marker>
        <marker
          id={`hf07b-arr-muted-${theme}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 6 4 L 1 6.5" fill="none" stroke={p.ruleStrong} strokeWidth="1.2" />
        </marker>
      </defs>

      <rect width="720" height="480" fill={p.bg} />
      <rect width="720" height="480" fill={`url(#hf07b-grid-${theme})`} />

      {/* Top header */}
      <line x1="42" y1="58" x2="678" y2="58" stroke={p.rule} strokeWidth="1" />
      <text
        x="42"
        y="42"
        fill={p.muted}
        fontFamily={MONO}
        fontSize="10.5"
        letterSpacing="0.14em"
      >
        CONCEPTUAL SCHEMATIC · HF-07B
      </text>
      <text
        x="678"
        y="42"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="10"
        letterSpacing="0.14em"
      >
        VALIDATION + EXCEPTION ROUTING
      </text>

      {/* Title */}
      <text
        x="42"
        y="112"
        fill={p.ink}
        fontFamily={SANS}
        fontSize="18"
        fontWeight="500"
        letterSpacing="-0.02em"
      >
        Structured pipeline &amp; exception boundary
      </text>
      <text
        x="42"
        y="131"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.12em"
      >
        ILLUSTRATIVE DATA FLOW — NO CLIENT SCREENSHOTS OR METRICS
      </text>

      {/* Pipeline stages */}
      {stages.map((s, i) => (
        <g key={s.idx}>
          <rect
            x={s.x}
            y={cardY}
            width={cardW}
            height={cardH}
            fill={s.accent ? p.accentSoft : p.surface}
            stroke={s.accent ? p.accentBorder : p.ruleStrong}
            strokeWidth={s.accent ? "1.15" : "1"}
          />
          <line
            x1={s.x}
            y1={cardY + 32}
            x2={s.x + cardW}
            y2={cardY + 32}
            stroke={s.accent ? p.accentBorder : p.rule}
            strokeWidth="1"
          />
          <text
            x={s.x + 12}
            y={cardY + 20}
            fill={s.accent ? p.accent : p.subtle}
            fontFamily={MONO}
            fontSize="10"
            letterSpacing="0.14em"
          >
            {s.idx}
          </text>
          <text
            x={s.x + 12}
            y={cardY + 58}
            fill={p.ink}
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            {s.title}
          </text>
          <text
            x={s.x + 12}
            y={cardY + 84}
            fill={p.muted}
            fontFamily={SANS}
            fontSize="11"
          >
            {s.sub}
          </text>

          {/* Horizontal flow arrow */}
          {i < stages.length - 1 && (
            <line
              x1={s.x + cardW}
              y1={cardY + cardH / 2}
              x2={stages[i + 1].x - 2}
              y2={cardY + cardH / 2}
              stroke={i === 2 || i === 3 ? p.accent : p.ruleStrong}
              strokeWidth="1.25"
              markerEnd={
                i === 2 || i === 3
                  ? `url(#hf07b-arr-${theme})`
                  : `url(#hf07b-arr-muted-${theme})`
              }
            />
          )}
        </g>
      ))}

      {/* Validation → Exceptions branch */}
      <line
        x1="360"
        y1="260"
        x2="360"
        y2="316"
        stroke={p.ruleStrong}
        strokeWidth="1.2"
        markerEnd={`url(#hf07b-arr-muted-${theme})`}
      />
      <rect x="372" y="276" width="94" height="22" fill={p.bg} />
      <text
        x="376"
        y="291"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="0.12em"
      >
        FAIL / MISSING
      </text>

      {/* Exceptions container */}
      <rect
        x="246"
        y="320"
        width="238"
        height="78"
        fill={p.warnSoft}
        stroke={p.ruleStrong}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x="262"
        y="343"
        fill={p.ink}
        fontFamily={MONO}
        fontSize="10.2"
        fontWeight="500"
        letterSpacing="0.12em"
      >
        EXCEPTIONS QUEUE
      </text>
      <text
        x="262"
        y="364"
        fill={p.muted}
        fontFamily={SANS}
        fontSize="11.2"
      >
        Quarantine · conflict log · human review
      </text>
      <text
        x="262"
        y="383"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="8.8"
        letterSpacing="0.06em"
      >
        ISOLATED FROM INDEX UNTIL CLEARED
      </text>

      {/* Re-entry loop from Exceptions back to Extract */}
      <path
        d="M 246 359 L 228 359 L 228 262"
        fill="none"
        stroke={p.ruleStrong}
        strokeWidth="1"
        strokeDasharray="3 3"
        markerEnd={`url(#hf07b-arr-muted-${theme})`}
      />
      <text
        x="164"
        y="363"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="8.8"
        letterSpacing="0.12em"
      >
        REPROCESS
      </text>

      {/* Provenance bar */}
      <line x1="510" y1="359" x2="624" y2="359" stroke={p.rule} strokeWidth="1" />
      <line x1="624" y1="359" x2="624" y2="262" stroke={p.rule} strokeWidth="1" strokeDasharray="3 3" markerEnd={`url(#hf07b-arr-muted-${theme})`} />
      <rect
        x="498"
        y="344"
        width="156"
        height="30"
        fill={p.surface}
        stroke={p.rule}
        strokeWidth="1"
      />
      <text
        x="576"
        y="363"
        textAnchor="middle"
        fill={p.muted}
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="0.12em"
      >
        PROVENANCE TAGGED
      </text>

      {/* Footer datum line */}
      <line x1="42" y1="442" x2="678" y2="442" stroke={p.rule} strokeWidth="1" />
      <text
        x="42"
        y="460"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        STUDY 02 · DATA &amp; KNOWLEDGE INFRASTRUCTURE
      </text>
      <text
        x="678"
        y="460"
        textAnchor="end"
        fill={p.subtle}
        fontFamily={MONO}
        fontSize="9.5"
        letterSpacing="0.14em"
      >
        NO CLIENT DEPLOYMENT CLAIM
      </text>
    </svg>
  );
}
