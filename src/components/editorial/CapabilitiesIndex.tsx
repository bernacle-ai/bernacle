"use client";

import Link from "next/link";
import { useState } from "react";

export type CapabilityItem = {
  index: string;
  title: string;
  summary: string;
  href: string;
  slot: string;
  studyTitle: string;
  studyBrief: string;
};

type CapabilitiesIndexProps = {
  items: CapabilityItem[];
};

export default function CapabilitiesIndex({ items }: CapabilitiesIndexProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];

  return (
    <div className="capabilities-layout">
      <ul className="capabilities-list">
        {items.map((cap, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={cap.index}
              className={`capabilities-list__item${isActive ? " is-active" : ""}`}
            >
              <Link
                href={cap.href}
                className="capabilities-row"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
              >
                <span className="capabilities-row__index swiss-mono-meta">
                  {cap.index}
                </span>
                <div className="capabilities-row__content">
                  <h3 className="capabilities-row__title">{cap.title}</h3>
                  <p className="capabilities-row__summary">{cap.summary}</p>
                </div>
                <span className="capabilities-row__slot swiss-mono-micro">
                  {cap.slot}
                </span>
                <span className="capabilities-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <figure className="capabilities-preview" aria-live="polite">
        <div
          className="media-slot media-slot--paper media-slot--four-three capabilities-plate"
          role="img"
          aria-label={`Media placeholder for ${active.slot}: ${active.studyTitle}`}
        >
          <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />

          <div key={active.slot} className="capabilities-plate__inner">
            <span className="swiss-mono-meta capabilities-plate__slot">
              {active.slot} / 4:3 PLATE
            </span>
            <p className="capabilities-plate__title">{active.studyTitle}</p>
            <p className="capabilities-plate__brief">{active.studyBrief}</p>
            <span className="swiss-mono-micro capabilities-plate__status">
              Asset awaiting separate approval
            </span>
          </div>
        </div>
        <figcaption className="capabilities-preview__caption">
          <span className="swiss-mono-micro">
            FIG. {active.index} — {active.slot}
          </span>
          <span className="swiss-mono-micro capabilities-preview__counter">
            {active.index} / 0{items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
