import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BernacleMark from "@/components/brand/BernacleMark";
import JsonLd from "@/components/seo/JsonLd";

const ABOUT_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bernacle.com/" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://bernacle.com/about" },
  ],
};

export const metadata: Metadata = {
  title: "About",
  description:
    "Bernacle is an AI engineering and technology studio building intelligent software systems that turn fragmented data, complex documents, and repetitive workflows into reliable technology.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — BERNACLE",
    description:
      "Bernacle is an AI engineering and technology studio turning fragmented data, complex documents, and repetitive business workflows into reliable, usable technology.",
    url: "https://bernacle.com/about",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — BERNACLE",
    description:
      "AI engineering and technology studio focused on practical systems for complex operations.",
  },
};

const APPROACH_PRINCIPLES = [
  {
    index: "01",
    title: "The problem comes before the stack",
    body: "We start by understanding the operational constraint — not defaulting to the most complex or fashionable technology. When a simpler system solves the issue cleanly, we say so.",
  },
  {
    index: "02",
    title: "Listen before proposing",
    body: "Every engagement starts with discovery rather than a canned pitch. Understanding workflows, data realities, and edge cases comes before scoping solutions.",
  },
  {
    index: "03",
    title: "Human-in-the-loop by design",
    body: "Automated systems stay inspectable. Routine work runs reliably while exceptions, approvals, and critical decisions remain reviewable by people.",
  },
  {
    index: "04",
    title: "Built to last, not to impress in a demo",
    body: "A maintainable system that runs reliably in daily operations matters more than a flashy prototype that breaks under real edge cases.",
  },
  {
    index: "05",
    title: "Documentation is part of engineering",
    body: "Code, architecture notes, and operational walkthroughs belong to the build itself — reducing opaque dependencies after handover.",
  },
  {
    index: "06",
    title: "Direct, realistic communication",
    body: "We avoid inflated claims and vague guarantees. Assumptions, trade-offs, and scope boundaries stay explicit from the first conversation.",
  },
];

const DISCIPLINE_LINKS = [
  {
    index: "01",
    label: "Applied AI & Intelligent Agents",
    href: "/services#ai",
  },
  {
    index: "02",
    label: "Data & Knowledge Infrastructure",
    href: "/services#data",
  },
  {
    index: "03",
    label: "Private AI & Custom Engineering",
    href: "/services#inventory",
  },
  {
    index: "04",
    label: "Digital Product & Web Engineering",
    href: "/services#websites",
  },
];

const DELIVERY_PRINCIPLES = [
  {
    index: "01",
    title: "Written scope before build",
    body: "Deliverables, exclusions, and architecture boundaries are documented prior to implementation.",
  },
  {
    index: "02",
    title: "Iterative review milestones",
    body: "Progress is reviewed visibly in increments so course corrections happen early.",
  },
  {
    index: "03",
    title: "Accessible, maintainable output",
    body: "Clean structure, semantic markup, and responsive engineering treated as baseline craft.",
  },
  {
    index: "04",
    title: "Structured handover",
    body: "Documentation and walkthroughs prepared so teams can operate and evolve what is built.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-editorial">
      <JsonLd data={ABOUT_BREADCRUMB} />
      {/* ━━━ BAND 01 — EDITORIAL OPENING (Obsidian #080808) ━━━ */}
      <section className="subpage-hero" aria-labelledby="about-heading">
        <div className="swiss-container">
          <div className="subpage-hero__meta">
            <span className="swiss-mono-meta">[ABOUT]</span>
            <span className="swiss-mono-micro">
              AI ENGINEERING &amp; TECHNOLOGY STUDIO
            </span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="about-heading" className="subpage-hero__title">
                Engineering intelligence for complex operations.
              </h1>
              <p className="subpage-hero__intro">
                Bernacle is an AI engineering and technology studio building
                intelligent software systems that turn fragmented data, complex
                documents, and repetitive business workflows into reliable,
                usable technology — across cloud, on-premises, and air-gapped
                environments.
              </p>
            </div>

            <aside
              className="subpage-hero__note"
              aria-label="Studio profile summary"
            >
              <span className="swiss-mono-micro">STUDIO PROFILE</span>
              <p>
                Coimbatore, Tamil Nadu, India · sales@bernacle.com. Founding
                year, legal entity details, team roster, and social links are
                withheld until verified for publication.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 02 — WHAT WE DO & PHILOSOPHY (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="about-thesis-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / PHILOSOPHY]</span>
            <span className="swiss-mono-micro">WHY CUSTOM ENGINEERING</span>
          </div>

          <div className="abt-essay">
            <div className="abt-essay__lead">
              <h2 id="about-thesis-heading" className="abt-essay__title">
                Off-the-shelf software often asks businesses to bend their
                processes around someone else&apos;s template.
              </h2>
            </div>

            <div className="abt-essay__body">
              <p>
                We focus on the opposite premise: when off-the-shelf tools
                genuinely fit the job, use them. When unique workflows,
                disconnected data, or repetitive operational friction create real
                drag, engineer a system designed around the actual process.
              </p>
              <p>
                That means more upfront conversation and careful scoping than
                activating a generic subscription. In return, systems stay
                coherent, inspectable, and maintainable rather than forcing
                teams into fragile workarounds.
              </p>
              <figure className="abt-media-slot">
                <div className="media-slot media-slot--paper media-slot--filled abt-plate">
                  <Image
                    src="/media/hf-06-studio-atmosphere.png"
                    alt="Minimalist monochrome engineering studio desk with a closed dark-linen notebook, brushed-aluminum scale ruler, mechanical drafting pencil, and unlit articulated aluminum lamp under north-window daylight"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1023px) calc(100vw - 32px), 680px"
                    quality={85}
                    className="media-plate__img"
                  />
                  <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                </div>
                <figcaption className="capabilities-preview__caption">
                  <span className="swiss-mono-micro">
                    FIG. 06 — STUDIO ATMOSPHERE STUDY (HF-06)
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 03 — HOW PROBLEMS ARE APPROACHED (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian"
        aria-labelledby="approach-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[02 / APPROACH]</span>
            <span className="swiss-mono-micro">06 OPERATING PRINCIPLES</span>
          </div>

          <div className="abt-principles-head">
            <h2 id="approach-heading" className="section-heading-light">
              How we approach engineering problems
            </h2>
          </div>

          <ol className="abt-principles-grid">
            {APPROACH_PRINCIPLES.map((item) => (
              <li key={item.index} className="abt-principle">
                <span className="swiss-mono-meta abt-principle__index">
                  {item.index}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ━━━ BAND 04 — DISCIPLINES & DELIVERY PRINCIPLES (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="disciplines-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar abt-meta-bar">
            <span className="swiss-mono-meta">[03 / DISCIPLINES &amp; DELIVERY]</span>
            <Link
              href="/services"
              className="swiss-action-link swiss-action-link--dark"
            >
              Full services dossier <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="abt-split">
            <div className="abt-split__left">
              <h2 id="disciplines-heading" className="eng-section-heading">
                Technical disciplines
              </h2>
              <ul className="abt-disc-list">
                {DISCIPLINE_LINKS.map((disc) => (
                  <li key={disc.index}>
                    <Link href={disc.href} className="abt-disc-row">
                      <span className="swiss-mono-meta">{disc.index}</span>
                      <span className="abt-disc-row__label">{disc.label}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="abt-split__right">
              <h2 className="eng-section-heading">
                Collaboration &amp; delivery
              </h2>
              <ol className="abt-delivery-list">
                {DELIVERY_PRINCIPLES.map((item) => (
                  <li key={item.index} className="abt-delivery-row">
                    <span className="swiss-mono-meta">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 05 — UNVERIFIED DETAILS NOTICE (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper chapter--ruled-top chapter--compact"
        aria-labelledby="studio-status-heading"
      >
        <div className="swiss-container">
          <div className="abt-studio-note">
            <span id="studio-status-heading" className="swiss-mono-meta">
              [04 / TEAM &amp; DETAILS]
            </span>
            <p className="abt-studio-note__text">
              Based in Coimbatore, Tamil Nadu, India (sales@bernacle.com).
              Founding year, phone number, legal entity details, team roster,
              portraits, and external profile links are intentionally omitted
              until verified for public release.
            </p>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 06 — CLOSING CTA + EMBLEM COLOPHON (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian closing-cta"
        aria-labelledby="about-cta-heading"
      >
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[INQUIRE]</span>
            <h2 id="about-cta-heading">
              Have a technical problem to think through?
            </h2>
            <p>
              Start with a clear description of your workflow and constraints,
              or review how our engineering engagements are structured.
            </p>
            <div className="closing-cta__actions">
              <Link href="/contact" className="swiss-btn swiss-btn--invert">
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/plans"
                className="swiss-action-link swiss-action-link--light"
              >
                Engagement models <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="closing-cta__stamp" aria-hidden="true">
            <BernacleMark variant="mark" size="lg" decorative />
          </div>
        </div>
      </section>
    </main>
  );
}
