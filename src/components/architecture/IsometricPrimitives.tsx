"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Progressive-enhancement viewport reveal hook for architecture diagrams.
 *
 * - Default state leaves the static SVG completely visible if JS fails.
 * - Only adds `.is-arch-pending` when JS runs, IntersectionObserver is
 *   supported, reduced motion is NOT requested, and the diagram starts below
 *   the current viewport fold.
 * - Triggers once and unobserves immediately so scrolling back never replays.
 */
export function useArchitectureReveal(containerRef: RefObject<HTMLElement | null>) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const motionFrame = requestAnimationFrame(updateMotion);

    if (motionQuery.matches || !("IntersectionObserver" in window)) {
      el.classList.remove("is-arch-pending");
      el.classList.add("is-arch-active");
      return () => {
        cancelAnimationFrame(motionFrame);
      };
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      el.classList.remove("is-arch-pending");
      el.classList.add("is-arch-active");
      return () => {
        cancelAnimationFrame(motionFrame);
      };
    }

    el.classList.add("is-arch-pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.classList.remove("is-arch-pending");
          el.classList.add("is-arch-active");
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      },
    );

    observer.observe(el);

    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        observer.disconnect();
        el.classList.remove("is-arch-pending");
        el.classList.add("is-arch-active");
      }
    };

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", onMotionChange);
    }

    return () => {
      cancelAnimationFrame(motionFrame);
      observer.disconnect();
      if (typeof motionQuery.removeEventListener === "function") {
        motionQuery.removeEventListener("change", onMotionChange);
      }
      el.classList.remove("is-arch-pending");
    };
  }, [containerRef]);

  return { reducedMotion };
}

/**
 * Shared SVG gradient & soft lighting definitions in Bernacle's restrained
 * obsidian / slate / indigo / blue palette.
 */
export function ArchitectureDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      {/* Top illuminated slab face (Reference 1 restrained periwinkle-indigo) */}
      <linearGradient id={`${idPrefix}-slab-hero`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7589FF" stopOpacity="0.96" />
        <stop offset="55%" stopColor="#586CE0" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#3E4FB0" stopOpacity="0.9" />
      </linearGradient>

      {/* Secondary dark slate-indigo slab faces */}
      <linearGradient id={`${idPrefix}-slab-mid`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3D4B7A" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#242C4C" stopOpacity="0.86" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-slab-base`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#28314D" stopOpacity="0.86" />
        <stop offset="100%" stopColor="#161B2B" stopOpacity="0.9" />
      </linearGradient>

      {/* Bevel / thickness gradients */}
      <linearGradient id={`${idPrefix}-edge-left`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#2D3A69" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#14192A" stopOpacity="0.98" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-edge-right`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#46579E" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#1B2340" stopOpacity="0.95" />
      </linearGradient>

      {/* Ambient radial light behind diagrams */}
      <radialGradient id={`${idPrefix}-glow`} cx="50%" cy="42%" r="54%">
        <stop offset="0%" stopColor="#556CE8" stopOpacity="0.28" />
        <stop offset="48%" stopColor="#2E3A73" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#080808" stopOpacity="0" />
      </radialGradient>

      {/* Connector gradient */}
      <linearGradient id={`${idPrefix}-conn`} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#5B6CA8" stopOpacity="0.45" />
        <stop offset="50%" stopColor="#8DA0FF" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#C8D2FF" stopOpacity="0.8" />
      </linearGradient>

      {/* Subtle architectural cube gradients for Services workflow */}
      <linearGradient id={`${idPrefix}-cube-top`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C90FF" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#4A5BC0" stopOpacity="0.88" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-cube-left`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#39467A" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#1B223C" stopOpacity="0.96" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-cube-right`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#232B47" stopOpacity="0.96" />
        <stop offset="100%" stopColor="#121626" stopOpacity="0.98" />
      </linearGradient>
    </defs>
  );
}

/**
 * Reusable 3D isometric slab (diamond top face + left/right bevel thickness).
 */
export function IsometricSlab({
  cx,
  cy,
  rx,
  ry,
  depth = 14,
  topFill,
  leftFill,
  rightFill,
  stroke = "rgba(180, 196, 255, 0.28)",
  className = "",
  highlighted = false,
  showGrid = false,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  depth?: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke?: string;
  className?: string;
  highlighted?: boolean;
  showGrid?: boolean;
}) {
  const top = `${cx},${cy - ry}`;
  const right = `${cx + rx},${cy}`;
  const bottom = `${cx},${cy + ry}`;
  const left = `${cx - rx},${cy}`;

  const rightD = `${cx + rx},${cy + depth}`;
  const bottomD = `${cx},${cy + ry + depth}`;
  const leftD = `${cx - rx},${cy + depth}`;

  return (
    <g className={className}>
      {/* Left thickness face */}
      <polygon points={`${left} ${bottom} ${bottomD} ${leftD}`} fill={leftFill} />
      {/* Right thickness face */}
      <polygon points={`${bottom} ${right} ${rightD} ${bottomD}`} fill={rightFill} />
      {/* Top face */}
      <polygon
        points={`${top} ${right} ${bottom} ${left}`}
        fill={topFill}
        stroke={highlighted ? "rgba(218, 226, 255, 0.85)" : stroke}
        strokeWidth={highlighted ? 1.5 : 1}
      />
      {/* Optional fine architectural cross-lines on top face */}
      {showGrid && (
        <g stroke="rgba(220, 228, 255, 0.16)" strokeWidth="0.75">
          <line x1={cx - rx * 0.5} y1={cy - ry * 0.5} x2={cx + rx * 0.5} y2={cy + ry * 0.5} />
          <line x1={cx + rx * 0.5} y1={cy - ry * 0.5} x2={cx - rx * 0.5} y2={cy + ry * 0.5} />
        </g>
      )}
    </g>
  );
}

/**
 * Reusable isometric circular/elliptical platform ring (inspired by Ref 2).
 */
export function IsometricPlatform({
  cx,
  cy,
  rx,
  ry,
  highlighted = false,
  dashed = true,
  nodeColor = "#7A8EFF",
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  highlighted?: boolean;
  dashed?: boolean;
  nodeColor?: string;
}) {
  return (
    <g className={`arch-platform${highlighted ? " is-highlighted" : ""}`}>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={highlighted ? "rgba(96, 118, 240, 0.14)" : "rgba(42, 52, 92, 0.18)"}
        stroke={highlighted ? "rgba(182, 198, 255, 0.9)" : "rgba(130, 148, 214, 0.45)"}
        strokeWidth={highlighted ? 1.5 : 1}
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx * 0.68}
        ry={ry * 0.68}
        fill="none"
        stroke="rgba(148, 166, 228, 0.2)"
        strokeWidth="0.75"
      />
      <circle
        cx={cx}
        cy={cy}
        r={highlighted ? 4.5 : 3.5}
        fill={highlighted ? "#D4DCFF" : nodeColor}
      />
    </g>
  );
}

/**
 * Reusable isometric mini-cube building block for architectural modules.
 */
export function IsometricCube({
  cx,
  cy,
  size = 18,
  height = 22,
  topFill,
  leftFill,
  rightFill,
  stroke = "rgba(210, 222, 255, 0.28)",
}: {
  cx: number;
  cy: number;
  size?: number;
  height?: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke?: string;
}) {
  const dx = size;
  const dy = size * 0.55;
  return (
    <g>
      <polygon
        points={`${cx - dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + height} ${cx - dx},${cy + height}`}
        fill={leftFill}
        stroke={stroke}
        strokeWidth="0.6"
      />
      <polygon
        points={`${cx},${cy + dy} ${cx + dx},${cy} ${cx + dx},${cy + height} ${cx},${cy + dy + height}`}
        fill={rightFill}
        stroke={stroke}
        strokeWidth="0.6"
      />
      <polygon
        points={`${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`}
        fill={topFill}
        stroke={stroke}
        strokeWidth="0.75"
      />
    </g>
  );
}

/**
 * Reusable connector path supporting progressive stroke drawing and optional
 * traveling particle (automatically omitted when `reducedMotion` is true).
 */
export function ConnectorPath({
  id,
  d,
  stroke,
  strokeWidth = 1.2,
  delayMs = 0,
  particle = false,
  particleDur = "3.8s",
  particleBegin = "0.9s",
  reducedMotion = false,
  highlighted = false,
}: {
  id: string;
  d: string;
  stroke: string;
  strokeWidth?: number;
  delayMs?: number;
  particle?: boolean;
  particleDur?: string;
  particleBegin?: string;
  reducedMotion?: boolean;
  highlighted?: boolean;
}) {
  return (
    <g>
      <path
        id={id}
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={highlighted ? strokeWidth + 0.6 : strokeWidth}
        strokeLinecap="round"
        pathLength={1}
        className="arch-connector-path"
        style={{ transitionDelay: `${delayMs}ms` }}
      />
      {particle && !reducedMotion && (
        <circle
          r="2.6"
          fill="#DCE4FF"
          opacity="0"
          className="arch-particle"
        >
          <animateMotion
            dur={particleDur}
            begin={particleBegin}
            repeatCount="indefinite"
            calcMode="linear"
          >
            <mpath href={`#${id}`} />
          </animateMotion>
          <animate
            attributeName="opacity"
            values="0;0.95;0.95;0"
            keyTimes="0;0.1;0.9;1"
            dur={particleDur}
            begin={particleBegin}
            repeatCount="indefinite"
          />
        </circle>
      )}
    </g>
  );
}

/**
 * Reusable hairline leader line + technical index & label.
 */
export function TechnicalLabel({
  x1,
  y1,
  x2,
  y2,
  index,
  title,
  subtitle,
  delayMs = 0,
  highlighted = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  index: string;
  title: string;
  subtitle?: string;
  delayMs?: number;
  highlighted?: boolean;
}) {
  return (
    <g
      className={`arch-label${highlighted ? " is-highlighted" : ""}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={highlighted ? "rgba(182, 198, 255, 0.85)" : "rgba(148, 163, 212, 0.38)"}
        strokeWidth="1"
      />
      <circle
        cx={x1}
        cy={y1}
        r="2.2"
        fill={highlighted ? "#D4DCFF" : "rgba(148, 163, 212, 0.72)"}
      />
      <text
        x={x2 + 12}
        y={y2 + 4}
        className="arch-label__title"
        fill={highlighted ? "#F5F5F3" : "#B8C0D9"}
      >
        <tspan className="arch-label__idx" fill={highlighted ? "#9BB0FF" : "#7D8AAF"}>
          {index} —{" "}
        </tspan>
        {title}
      </text>
      {subtitle && (
        <text
          x={x2 + 12}
          y={y2 + 20}
          className="arch-label__sub"
          fill="#8A92AC"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}
