"use client";

import { useEffect } from "react";

const MAX_SHIFT_PCT = 32;
const VERTICAL_DRIFT_RANGE = 36;
const HORIZONTAL_DRIFT_RANGE = 18;
const VELOCITY_IMPULSE = 0.48;
const VELOCITY_DECAY = 0.88;
const LERP_FACTOR = 0.11;
const SETTLE_EPSILON = 0.04;

/**
 * Scroll-reactive ambient gradient controller.
 *
 * - Writes `--ambient-x`, `--ambient-y`, `--ambient-progress`, and
 *   `--ambient-scale` directly onto `document.documentElement` so dark
 *   Obsidian sections consume them in their own `background-image` — with zero
 *   fixed overlay and zero bleed onto Warm Paper / light sections.
 * - Uses passive scroll listening + requestAnimationFrame (zero React
 *   re-renders during scroll).
 * - Completely inert under `prefers-reduced-motion: reduce`.
 */
export default function ScrollAmbientGradient() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyVars = (
      yPct: number,
      xPct: number,
      progress: number,
      scale: number,
    ) => {
      root.style.setProperty("--ambient-y", `${yPct.toFixed(3)}%`);
      root.style.setProperty("--ambient-x", `${xPct.toFixed(3)}%`);
      root.style.setProperty("--ambient-progress", progress.toFixed(4));
      root.style.setProperty("--ambient-scale", scale.toFixed(4));
    };

    if (motionQuery.matches) {
      applyVars(0, 0, 0, 1);
      return;
    }

    let lastScrollY = window.scrollY;
    let currentY = 0;
    let targetY = 0;
    let velocity = 0;
    let currentX = 0;
    let currentScale = 1;
    let rafId: number | null = null;

    const tick = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Combine pronounced scroll-position drift with directional impulse.
      velocity *= VELOCITY_DECAY;
      targetY = Math.max(
        -MAX_SHIFT_PCT,
        Math.min(
          MAX_SHIFT_PCT,
          (progress - 0.5) * -VERTICAL_DRIFT_RANGE + velocity,
        ),
      );
      const targetX = (progress - 0.5) * HORIZONTAL_DRIFT_RANGE;
      const targetScale = 1 + Math.sin(progress * Math.PI) * 0.08;

      currentY += (targetY - currentY) * LERP_FACTOR;
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentScale += (targetScale - currentScale) * LERP_FACTOR;

      applyVars(currentY, currentX, progress, currentScale);

      const settled =
        Math.abs(targetY - currentY) < SETTLE_EPSILON &&
        Math.abs(targetX - currentX) < SETTLE_EPSILON &&
        Math.abs(targetScale - currentScale) < 0.001 &&
        Math.abs(velocity) < SETTLE_EPSILON;

      if (settled) {
        currentY = targetY;
        currentX = targetX;
        currentScale = targetScale;
        applyVars(currentY, currentX, progress, currentScale);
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

    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;

      // Scroll down (+delta) shifts lighting upward (-velocity); scroll up shifts downward.
      velocity = Math.max(
        -MAX_SHIFT_PCT,
        Math.min(MAX_SHIFT_PCT, velocity - delta * VELOCITY_IMPULSE),
      );
      schedule();
    };

    const onResize = () => schedule();

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        applyVars(0, 0, 0, 1);
      } else {
        lastScrollY = window.scrollY;
        schedule();
      }
    };

    schedule();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", onMotionChange);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (typeof motionQuery.removeEventListener === "function") {
        motionQuery.removeEventListener("change", onMotionChange);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return null;
}
