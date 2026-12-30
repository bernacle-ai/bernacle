"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SoftwareArchitectureSvg } from "@/components/architecture/EditorialSchematics";

export type CapabilityItem = {
  index: string;
  title: string;
  summary: string;
  href: string;
  slot: string;
  studyTitle: string;
  imageSrc?: string;
  imageAlt?: string;
  schematic?: "hf-05";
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
        <div className="media-slot media-slot--paper media-slot--four-three media-slot--filled capabilities-plate capabilities-plate--media">
          {items.map((cap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={cap.slot}
                className={`capabilities-plate__layer${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
              >
                {cap.schematic === "hf-05" ? (
                  <SoftwareArchitectureSvg theme="dark" />
                ) : cap.imageSrc ? (
                  <Image
                    src={cap.imageSrc}
                    alt={isActive ? cap.imageAlt ?? cap.studyTitle : ""}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1023px) calc(100vw - 32px), 540px"
                    quality={85}
                    className="media-plate__img"
                  />
                ) : null}
              </div>
            );
          })}
          <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
          <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
        </div>
        <figcaption className="capabilities-preview__caption">
          <span className="swiss-mono-micro">
            FIG. {active.index} — {active.slot} · {active.studyTitle.toUpperCase()}
          </span>
          <span className="swiss-mono-micro capabilities-preview__counter">
            {active.index} / 0{items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
