"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SECTION_SELECTOR = "main > section:not(:first-child)";

/**
 * Progressive-enhancement section reveal observer.
 *
 * - Sections are visible by default in CSS (no content is ever hidden if JS
 *   fails or IntersectionObserver is unavailable).
 * - Respects `prefers-reduced-motion: reduce` and exits early without hiding
 *   or animating any section.
 * - Only applies a restrained pending state to sections currently below the
 *   initial viewport fold, reveals each section once on entry, and unobserves
 *   immediately so scrolling back never replays the transition.
 */
export default function EditorialRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("IntersectionObserver" in window)) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(SECTION_SELECTOR),
    );
    if (sections.length === 0) return;

    const foldThreshold = window.innerHeight * 0.92;
    const observed: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.remove("is-reveal-pending");
          el.classList.add("is-revealed");
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    for (const section of sections) {
      if (section.classList.contains("is-revealed")) continue;
      const rect = section.getBoundingClientRect();
      if (rect.top <= foldThreshold) {
        // Already visible in or above the viewport — never hide it.
        section.classList.add("is-revealed");
        continue;
      }
      section.classList.add("is-reveal-pending");
      observer.observe(section);
      observed.push(section);
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      observer.disconnect();
      for (const el of observed) {
        el.classList.remove("is-reveal-pending");
        el.classList.add("is-revealed");
      }
    };

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", handleMotionChange);
    }

    return () => {
      observer.disconnect();
      if (typeof motionQuery.removeEventListener === "function") {
        motionQuery.removeEventListener("change", handleMotionChange);
      }
      for (const el of observed) {
        el.classList.remove("is-reveal-pending");
      }
    };
  }, [pathname]);

  return null;
}
