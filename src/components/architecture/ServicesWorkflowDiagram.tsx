"use client";

import { useRef, useState } from "react";
import {
  ArchitectureDefs,
  ConnectorPath,
  IsometricCube,
  IsometricPlatform,
  useArchitectureReveal,
} from "@/components/architecture/IsometricPrimitives";

interface ServiceNode {
  index: string;
  shortLabel: string;
  title: string;
  stage: string;
  href: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  delayMs: number;
}

const SERVICE_NODES: ServiceNode[] = [
  {
    index: "01",
    shortLabel: "AI Systems & Automation",
    title: "AI Systems & Automation",
    stage: "INPUT & ORCHESTRATION",
    href: "#ai",
    cx: 155,
    cy: 318,
    rx: 82,
    ry: 32,
    delayMs: 0,
  },
  {
    index: "02",
    shortLabel: "Data Pipelines & Intelligence",
    title: "Data Pipelines & Intelligence",
    stage: "PROCESSING & VISIBILITY",
    href: "#data",
    cx: 418,
    cy: 256,
    rx: 86,
    ry: 34,
    delayMs: 120,
  },
  {
    index: "03",
    shortLabel: "Custom Software & Operations",
    title: "Custom Software & Operations",
    stage: "OPERATIONAL CORE",
    href: "#inventory",
    cx: 694,
    cy: 194,
    rx: 92,
    ry: 36,
    delayMs: 240,
  },
  {
    index: "04",
    shortLabel: "Web Engineering & Technical SEO",
    title: "Web Engineering & Technical SEO",
    stage: "OUTPUT & INTERFACE",
    href: "#websites",
    cx: 964,
    cy: 132,
    rx: 92,
    ry: 36,
    delayMs: 360,
  },
];

export default function ServicesWorkflowDiagram() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useArchitectureReveal(sectionRef);
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <section
      ref={sectionRef}
      className="chapter chapter--obsidian arch-section"
      aria-labelledby="services-workflow-heading"
    >
      <div className="swiss-container">
        <div className="section-meta-bar section-meta-bar--dark">
          <span className="swiss-mono-meta">[INTEGRATED WORKFLOW]</span>
          <span className="swiss-mono-micro">04 CONNECTED CAPABILITIES</span>
        </div>

        <div className="arch-svc-head">
          <h2 id="services-workflow-heading" className="section-heading-light">
            How the four disciplines connect
          </h2>
          <p className="arch-svc-lead">
            Select any stage to jump directly to its capability dossier below.
          </p>
        </div>

        {/* Diagonal Stepped Isometric Workflow SVG */}
        <figure className="arch-svc-figure">
          <div className="arch-svg-frame arch-svg-frame--wide">
            <svg
              viewBox="0 0 1120 410"
              className="arch-svg"
              role="img"
              aria-labelledby="svc-arch-svg-title svc-arch-svg-desc"
            >
              <title id="svc-arch-svg-title">
                Integrated diagonal workflow connecting four engineering
                capabilities
              </title>
              <desc id="svc-arch-svg-desc">
                Diagonal stepped isometric platforms linking 01 AI Systems and
                Automation, 02 Data Pipelines and Intelligence, 03 Custom
                Software and Operations, and 04 Web Engineering and Technical
                SEO from inputs to structured outputs.
              </desc>

              <ArchitectureDefs idPrefix="svc-arch" />

              {/* Subtle diagonal atmospheric glow */}
              <ellipse cx="560" cy="220" rx="480" ry="175" fill="url(#svc-arch-glow)" />

              {/* Baseline technical axis */}
              <line
                x1="72"
                y1="340"
                x2="1048"
                y2="112"
                stroke="rgba(130, 148, 214, 0.14)"
                strokeWidth="0.75"
                strokeDasharray="4 6"
              />

              {/* Diagonal stepped connector paths with moving particles */}
              <ConnectorPath
                id="svc-conn-1-2"
                d="M 155 318 L 418 256"
                stroke="url(#svc-arch-conn)"
                strokeWidth={1.3}
                delayMs={260}
                particle
                particleDur="3.4s"
                particleBegin="0.9s"
                reducedMotion={reducedMotion}
                highlighted={activeNode === "01" || activeNode === "02"}
              />
              <ConnectorPath
                id="svc-conn-2-3"
                d="M 418 256 L 694 194"
                stroke="url(#svc-arch-conn)"
                strokeWidth={1.3}
                delayMs={400}
                particle
                particleDur="3.6s"
                particleBegin="1.5s"
                reducedMotion={reducedMotion}
                highlighted={activeNode === "02" || activeNode === "03"}
              />
              <ConnectorPath
                id="svc-conn-3-4"
                d="M 694 194 L 964 132"
                stroke="url(#svc-arch-conn)"
                strokeWidth={1.3}
                delayMs={540}
                particle
                particleDur="3.4s"
                particleBegin="2.1s"
                reducedMotion={reducedMotion}
                highlighted={activeNode === "03" || activeNode === "04"}
              />

              {/* Platform 01 — AI Systems (signal stack glyphs) */}
              <a
                href="#ai"
                className="arch-node-link"
                aria-label="Jump to 01 AI Systems and Automation"
                onMouseEnter={() => setActiveNode("01")}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode("01")}
                onBlur={() => setActiveNode(null)}
              >
                <g className="arch-slab-group" style={{ transitionDelay: "0ms" }}>
                  <IsometricPlatform
                    cx={155}
                    cy={318}
                    rx={82}
                    ry={32}
                    highlighted={activeNode === "01"}
                  />
                  <IsometricCube
                    cx={135}
                    cy={268}
                    size={16}
                    height={22}
                    topFill="url(#svc-arch-cube-top)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={169}
                    cy={278}
                    size={14}
                    height={16}
                    topFill="url(#svc-arch-slab-mid)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <text x="155" y="370" textAnchor="middle" className="arch-node-label__idx" fill="#8EA2FF">
                    01 · AI SYSTEMS
                  </text>
                </g>
              </a>

              {/* Platform 02 — Data Pipelines (layered packaging block) */}
              <a
                href="#data"
                className="arch-node-link"
                aria-label="Jump to 02 Data Pipelines and Intelligence"
                onMouseEnter={() => setActiveNode("02")}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode("02")}
                onBlur={() => setActiveNode(null)}
              >
                <g className="arch-slab-group" style={{ transitionDelay: "120ms" }}>
                  <IsometricPlatform
                    cx={418}
                    cy={256}
                    rx={86}
                    ry={34}
                    highlighted={activeNode === "02"}
                  />
                  {/* Three aligned pipeline slice modules (echoing Ref 2 packaging block) */}
                  <IsometricCube
                    cx={398}
                    cy={206}
                    size={15}
                    height={26}
                    topFill="url(#svc-arch-slab-mid)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={420}
                    cy={196}
                    size={15}
                    height={26}
                    topFill="url(#svc-arch-cube-top)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={442}
                    cy={208}
                    size={14}
                    height={22}
                    topFill="url(#svc-arch-slab-base)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <text x="418" y="310" textAnchor="middle" className="arch-node-label__idx" fill="#8EA2FF">
                    02 · DATA PIPELINES
                  </text>
                </g>
              </a>

              {/* Platform 03 — Custom Software (structured modular rack) */}
              <a
                href="#inventory"
                className="arch-node-link"
                aria-label="Jump to 03 Custom Software and Operations"
                onMouseEnter={() => setActiveNode("03")}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode("03")}
                onBlur={() => setActiveNode(null)}
              >
                <g className="arch-slab-group" style={{ transitionDelay: "240ms" }}>
                  <IsometricPlatform
                    cx={694}
                    cy={194}
                    rx={92}
                    ry={36}
                    highlighted={activeNode === "03"}
                  />
                  {/* Two-tier modular operational rack */}
                  <IsometricCube
                    cx={668}
                    cy={148}
                    size={15}
                    height={20}
                    topFill="url(#svc-arch-slab-mid)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={704}
                    cy={140}
                    size={16}
                    height={22}
                    topFill="url(#svc-arch-cube-top)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={686}
                    cy={118}
                    size={15}
                    height={18}
                    topFill="url(#svc-arch-slab-mid)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <text x="694" y="250" textAnchor="middle" className="arch-node-label__idx" fill="#8EA2FF">
                    03 · OPERATIONS SOFTWARE
                  </text>
                </g>
              </a>

              {/* Platform 04 — Web Engineering (clean luminous surface plane) */}
              <a
                href="#websites"
                className="arch-node-link"
                aria-label="Jump to 04 Web Engineering and Technical SEO"
                onMouseEnter={() => setActiveNode("04")}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode("04")}
                onBlur={() => setActiveNode(null)}
              >
                <g className="arch-slab-group" style={{ transitionDelay: "360ms" }}>
                  <IsometricPlatform
                    cx={964}
                    cy={132}
                    rx={92}
                    ry={36}
                    highlighted={activeNode === "04"}
                  />
                  <IsometricCube
                    cx={944}
                    cy={82}
                    size={20}
                    height={14}
                    topFill="url(#svc-arch-cube-top)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <IsometricCube
                    cx={984}
                    cy={92}
                    size={16}
                    height={12}
                    topFill="url(#svc-arch-slab-mid)"
                    leftFill="url(#svc-arch-cube-left)"
                    rightFill="url(#svc-arch-cube-right)"
                  />
                  <text x="964" y="188" textAnchor="middle" className="arch-node-label__idx" fill="#8EA2FF">
                    04 · WEB &amp; SEO
                  </text>
                </g>
              </a>

              {/* Minimal directional progression markers */}
              <text x="72" y="388" className="arch-label__sub" fill="#7D86A3">
                INPUTS
              </text>
              <text x="530" y="388" textAnchor="middle" className="arch-label__sub" fill="#7D86A3">
                PROCESSING &amp; ORCHESTRATION
              </text>
              <text x="1048" y="388" textAnchor="end" className="arch-label__sub" fill="#7D86A3">
                STRUCTURED OUTPUTS
              </text>
            </svg>
          </div>
          <figcaption className="sr-only">
            Integrated progression from AI systems through data pipelines and
            custom software to web engineering outputs.
          </figcaption>
        </figure>

        {/* Accessible 4-column anchor legend (>= 44px touch targets, crisp mobile labels) */}
        <ul className="arch-svc-links" aria-label="Capability anchors">
          {SERVICE_NODES.map((node) => {
            const isActive = activeNode === node.index;
            return (
              <li key={node.index}>
                <a
                  href={node.href}
                  className={`arch-svc-link${isActive ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveNode(node.index)}
                  onMouseLeave={() => setActiveNode(null)}
                  onFocus={() => setActiveNode(node.index)}
                  onBlur={() => setActiveNode(null)}
                >
                  <span className="swiss-mono-micro arch-svc-link__meta">
                    <span>{node.index}</span>
                    <span>{node.stage}</span>
                  </span>
                  <span className="arch-svc-link__title">
                    {node.title}
                    <span aria-hidden="true">↑</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
