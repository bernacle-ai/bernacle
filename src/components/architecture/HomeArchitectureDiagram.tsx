"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArchitectureDefs,
  ConnectorPath,
  IsometricSlab,
  TechnicalLabel,
  useArchitectureReveal,
} from "@/components/architecture/IsometricPrimitives";

interface ArchitectureLayer {
  index: string;
  label: string;
  detail: string;
  cy: number;
  depth: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  delayMs: number;
  entryOffset: number;
  scrollDepth: number;
  showGrid?: boolean;
}

const LAYERS: ArchitectureLayer[] = [
  {
    index: "01",
    label: "Inputs",
    detail: "Documents, data, APIs & models",
    cy: 342,
    depth: 13,
    topFill: "url(#home-arch-slab-base)",
    leftFill: "url(#home-arch-edge-left)",
    rightFill: "url(#home-arch-edge-right)",
    delayMs: 0,
    entryOffset: 42,
    scrollDepth: 0,
  },
  {
    index: "02",
    label: "Processing",
    detail: "Extraction, validation & orchestration",
    cy: 274,
    depth: 13,
    topFill: "url(#home-arch-slab-mid)",
    leftFill: "url(#home-arch-edge-left)",
    rightFill: "url(#home-arch-edge-right)",
    delayMs: 140,
    entryOffset: 52,
    scrollDepth: 0.45,
    showGrid: true,
  },
  {
    index: "03",
    label: "Intelligence",
    detail: "AI models, retrieval & inference",
    cy: 206,
    depth: 13,
    topFill: "url(#home-arch-slab-mid)",
    leftFill: "url(#home-arch-edge-left)",
    rightFill: "url(#home-arch-edge-right)",
    delayMs: 280,
    entryOffset: 60,
    scrollDepth: 0.85,
    showGrid: true,
  },
  {
    index: "04",
    label: "Applications",
    detail: "APIs, automation & interfaces",
    cy: 138,
    depth: 15,
    topFill: "url(#home-arch-slab-hero)",
    leftFill: "url(#home-arch-edge-left)",
    rightFill: "url(#home-arch-edge-right)",
    delayMs: 420,
    entryOffset: 68,
    scrollDepth: 1.3,
    showGrid: true,
  },
];

const SLAB_CX = 250;
const SLAB_RX = 172;
const SLAB_RY = 62;

export default function HomeArchitectureDiagram() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useArchitectureReveal(sectionRef);
  const [activeLayer, setActiveLayer] = useState<string | null>("04");
  const userInteractedRef = useRef(false);

  // Restrained scroll-linked slab spread while scrolling through this section.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      el.style.setProperty("--arch-spread", "0px");
      return;
    }

    let currentSpread = 0;
    let rafId: number | null = null;

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      // Separate slabs gently as section enters from below (positive spread),
      // settle cleanly near 0 at center, compress slightly as section exits.
      const targetSpread = clamped * 22;

      currentSpread += (targetSpread - currentSpread) * 0.14;
      el.style.setProperty("--arch-spread", `${currentSpread.toFixed(2)}px`);

      if (Math.abs(targetSpread - currentSpread) < 0.08) {
        el.style.setProperty("--arch-spread", `${targetSpread.toFixed(2)}px`);
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        el.style.setProperty("--arch-spread", "0px");
      } else {
        schedule();
      }
    };
    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", onMotionChange);
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (typeof motionQuery.removeEventListener === "function") {
        motionQuery.removeEventListener("change", onMotionChange);
      }
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // One-shot indicator highlight sweep synchronized to each slab assembling.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof window === "undefined") return;

    let timers: number[] = [];
    let started = false;

    const runSweep = () => {
      if (started || userInteractedRef.current) return;
      started = true;
      timers = [
        window.setTimeout(() => {
          if (!userInteractedRef.current) setActiveLayer("01");
        }, 100),
        window.setTimeout(() => {
          if (!userInteractedRef.current) setActiveLayer("02");
        }, 380),
        window.setTimeout(() => {
          if (!userInteractedRef.current) setActiveLayer("03");
        }, 660),
        window.setTimeout(() => {
          if (!userInteractedRef.current) setActiveLayer("04");
        }, 940),
      ];
    };

    const classObserver = new MutationObserver(() => {
      if (el.classList.contains("is-arch-active")) {
        runSweep();
        classObserver.disconnect();
      }
    });

    if (el.classList.contains("is-arch-active")) {
      runSweep();
    } else {
      classObserver.observe(el, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      classObserver.disconnect();
      for (const id of timers) window.clearTimeout(id);
    };
  }, [reducedMotion]);

  const handleSelectLayer = (index: string) => {
    userInteractedRef.current = true;
    setActiveLayer(index);
  };

  return (
    <section
      ref={sectionRef}
      className="chapter chapter--obsidian arch-section"
      aria-labelledby="home-arch-heading"
    >
      <div className="swiss-container">
        <div className="section-meta-bar section-meta-bar--dark">
          <span className="swiss-mono-meta">[SYSTEM ARCHITECTURE]</span>
          <span className="swiss-mono-micro">04-LAYER CONCEPTUAL STACK</span>
        </div>

        <div className="arch-home-grid">
          {/* Left Editorial Legend */}
          <div className="arch-home-copy">
            <h2 id="home-arch-heading" className="section-heading-light">
              One coherent stack, from raw input to daily operation.
            </h2>
            <p className="arch-home-lead">
              A conceptual four-layer engineering model separating data intake,
              processing logic, applied intelligence, and user-facing
              applications so every boundary stays inspectable.
            </p>

            <ol className="arch-layer-legend" aria-label="Architecture layers">
              {[...LAYERS].reverse().map((layer) => {
                const isActive = activeLayer === layer.index;
                return (
                  <li key={layer.index}>
                    <button
                      type="button"
                      className={`arch-layer-btn${isActive ? " is-active" : ""}`}
                      onMouseEnter={() => handleSelectLayer(layer.index)}
                      onFocus={() => handleSelectLayer(layer.index)}
                      onClick={() => handleSelectLayer(layer.index)}
                      aria-pressed={isActive}
                    >
                      <span className="swiss-mono-meta arch-layer-btn__idx">
                        {layer.index}
                      </span>
                      <span className="arch-layer-btn__copy">
                        <span className="arch-layer-btn__title">{layer.label}</span>
                        <span className="arch-layer-btn__detail">{layer.detail}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Isometric Stacked Slabs Canvas */}
          <figure className="arch-home-figure">
            <div className="arch-svg-frame">
              <svg
                viewBox="0 0 760 468"
                className="arch-svg"
                role="img"
                aria-labelledby="home-arch-svg-title home-arch-svg-desc"
              >
                <title id="home-arch-svg-title">
                  Four-layer isometric engineering architecture
                </title>
                <desc id="home-arch-svg-desc">
                  Stacked isometric slabs showing 01 Inputs at the base, 02
                  Processing, 03 Intelligence, and 04 Applications illuminated at
                  the top, linked by vertical connectors and traveling data
                  particles.
                </desc>

                <ArchitectureDefs idPrefix="home-arch" />

                {/* Restrained atmospheric radial glow */}
                <ellipse cx={SLAB_CX} cy={240} rx="240" ry="190" fill="url(#home-arch-glow)" />

                {/* Subtle outer vertical axis ticks */}
                <g stroke="rgba(148, 163, 212, 0.16)" strokeWidth="0.75" strokeDasharray="3 4">
                  <line x1={SLAB_CX} y1={52} x2={SLAB_CX} y2={436} />
                </g>

                {/* Connectors beneath & between slabs */}
                <g>
                  <ConnectorPath
                    id="home-conn-left"
                    d={`M ${SLAB_CX - 68} ${342 - 12} L ${SLAB_CX - 68} ${274 - 12} L ${SLAB_CX - 68} ${206 - 12} L ${SLAB_CX - 68} ${138 - 12}`}
                    stroke="url(#home-arch-conn)"
                    strokeWidth={1.2}
                    delayMs={240}
                    particle
                    particleDur="4.2s"
                    particleBegin="1.1s"
                    reducedMotion={reducedMotion}
                    highlighted={activeLayer === "02" || activeLayer === "03"}
                  />
                  <ConnectorPath
                    id="home-conn-center"
                    d={`M ${SLAB_CX} ${342} L ${SLAB_CX} ${138}`}
                    stroke="url(#home-arch-conn)"
                    strokeWidth={1.4}
                    delayMs={360}
                    particle
                    particleDur="3.4s"
                    particleBegin="1.6s"
                    reducedMotion={reducedMotion}
                    highlighted={activeLayer === "04"}
                  />
                  <ConnectorPath
                    id="home-conn-right"
                    d={`M ${SLAB_CX + 68} ${342 - 12} L ${SLAB_CX + 68} ${274 - 12} L ${SLAB_CX + 68} ${206 - 12} L ${SLAB_CX + 68} ${138 - 12}`}
                    stroke="url(#home-arch-conn)"
                    strokeWidth={1.2}
                    delayMs={480}
                    particle
                    particleDur="4.8s"
                    particleBegin="2.1s"
                    reducedMotion={reducedMotion}
                    highlighted={activeLayer === "01"}
                  />
                </g>

                {/* Four Stacked Isometric Slabs (scroll-spread wrapper + staggered entrance) */}
                {LAYERS.map((layer, idx) => {
                  const isHighlighted = activeLayer === layer.index;
                  const scrollStyle = {
                    "--slab-depth": String(layer.scrollDepth),
                    "--entry-y": `${layer.entryOffset}px`,
                  } as CSSProperties;
                  return (
                    <g
                      key={layer.index}
                      className="arch-slab-scroll"
                      style={scrollStyle}
                    >
                      <g
                        className={`arch-slab-group arch-slab-group--home${isHighlighted ? " is-highlighted" : ""}`}
                        style={{ transitionDelay: `${layer.delayMs}ms` }}
                        onMouseEnter={() => handleSelectLayer(layer.index)}
                      >
                        <IsometricSlab
                          cx={SLAB_CX}
                          cy={layer.cy}
                          rx={SLAB_RX}
                          ry={SLAB_RY}
                          depth={layer.depth}
                          topFill={layer.topFill}
                          leftFill={layer.leftFill}
                          rightFill={layer.rightFill}
                          highlighted={isHighlighted}
                          showGrid={layer.showGrid}
                        />
                        <circle
                          cx={SLAB_CX - 68}
                          cy={layer.cy - 12}
                          r={isHighlighted ? 3.2 : 2}
                          fill={isHighlighted ? "#E5EAFF" : "#97AAFF"}
                        />
                        <circle
                          cx={SLAB_CX}
                          cy={layer.cy}
                          r={isHighlighted ? 3.8 : 2.3}
                          fill={isHighlighted ? "#FFFFFF" : "#C3CEFF"}
                        />
                        <circle
                          cx={SLAB_CX + 68}
                          cy={layer.cy - 12}
                          r={isHighlighted ? 3.2 : 2}
                          fill={isHighlighted ? "#E5EAFF" : "#97AAFF"}
                        />
                      </g>

                      {/* Right-aligned hairline leader label travels with its slab's scroll depth */}
                      <TechnicalLabel
                        x1={SLAB_CX + SLAB_RX - 2}
                        y1={layer.cy}
                        x2={456}
                        y2={layer.cy}
                        index={layer.index}
                        title={layer.label}
                        subtitle={layer.detail}
                        delayMs={180 + idx * 140}
                        highlighted={isHighlighted}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
            <figcaption className="arch-figure-caption swiss-mono-micro">
              CONCEPTUAL ARCHITECTURE — DATA FLOWS UPWARD FROM INGESTION TO
              APPLICATIONS
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
