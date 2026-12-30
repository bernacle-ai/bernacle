import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";

const PORTFOLIO_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bernacle.com/" },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://bernacle.com/portfolio" },
  ],
};

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Editorial archive of BERNACLE engineering studies. Verified client case studies are withheld pending written attribution and permission; conceptual architecture studies are clearly labelled.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio — BERNACLE",
    description:
      "Editorial archive of BERNACLE engineering studies. Verified client case studies are withheld pending permission; conceptual architecture studies are clearly labelled.",
    url: "https://bernacle.com/portfolio",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — BERNACLE",
    description:
      "Editorial archive of BERNACLE conceptual engineering architecture studies.",
  },
};

const CONCEPT_STUDIES = [
  {
    index: "01",
    slot: "HF-07a",
    discipline: "APPLIED AI & INTELLIGENT AGENTS",
    title: "Applied AI & Document Intelligence Architecture",
    theme: "obsidian" as const,
    reverse: false,
    problem:
      "Demonstrates how technical documents, multimodal records, and repetitive routing steps can be structured into an auditable RAG and agent workflow instead of opaque automation.",
    architecture: [
      "Intake normalization separating routine records from complex edge cases",
      "Advanced retrieval grounded strictly in approved operational documentation",
      "Explicit human-in-the-loop escalation before irreversible agent actions",
      "Structured execution logs for traceability and ongoing review",
    ],
    artifacts: "System boundary diagram · Retrieval spec · Agent review-gate notes",
    serviceHref: "/services#ai",
    contactHref: "/contact?type=ai",
  },
  {
    index: "02",
    slot: "HF-07b",
    discipline: "DATA & KNOWLEDGE INFRASTRUCTURE",
    title: "Data & Knowledge Infrastructure Architecture",
    theme: "paper" as const,
    reverse: true,
    problem:
      "Illustrates how messy, unstructured documents and fragmented records across internal tools can be extracted, validated, and indexed into dependable retrieval infrastructure.",
    architecture: [
      "Repeatable extraction adapters preserving source-level provenance",
      "Validation checks surfacing missing or conflicting entries early",
      "Transformation and indexing aligned to downstream retrieval and reporting",
      "Clear schema and ownership documentation for long-term maintenance",
    ],
    artifacts: "Extraction contract · Indexing schema · Validation specification",
    serviceHref: "/services#data",
    contactHref: "/contact?type=data",
  },
  {
    index: "03",
    slot: "HF-07c",
    discipline: "PRIVATE AI & CUSTOM ENGINEERING",
    title: "Private AI & Controlled-Data Deployment Architecture",
    theme: "obsidian" as const,
    reverse: false,
    problem:
      "Outlines the engineering structure of an on-premises or air-gapped AI environment built with controlled data boundaries, private inference services, and custom backend APIs.",
    architecture: [
      "Isolated inference services operating within organizational or air-gapped networks",
      "Controlled-data access boundaries separating internal corpora from external services",
      "Custom APIs integrating private models with existing operational tools",
      "Maintainable deployment and handover documentation for internal teams",
    ],
    artifacts: "Deployment topology · Data boundary map · Handover documentation",
    serviceHref: "/services#inventory",
    contactHref: "/contact?type=inventory",
  },
];

export default function PortfolioPage() {
  return (
    <main className="portfolio-editorial">
      <JsonLd data={PORTFOLIO_BREADCRUMB} />
      {/* ━━━ BAND 01 — EDITORIAL OPENING (Obsidian #080808) ━━━ */}
      <section className="subpage-hero" aria-labelledby="portfolio-heading">
        <div className="swiss-container">
          <div className="subpage-hero__meta">
            <span className="swiss-mono-meta">[PORTFOLIO]</span>
            <span className="swiss-mono-micro">ARCHIVE &amp; CONCEPTUAL STUDIES</span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="portfolio-heading" className="subpage-hero__title">
                Engineering archive, governed by evidence.
              </h1>
              <p className="subpage-hero__intro">
                Client engagements are published only with verified details and
                explicit written permission. While client releases are under
                review, this archive clearly separates unpublished client slots
                from conceptual architecture studies.
              </p>
            </div>

            <aside
              className="subpage-hero__note"
              aria-label="Publication status"
            >
              <span className="swiss-mono-micro">ARCHIVE STATUS</span>
              <p>
                Verified client case studies: pending permission &amp; review.
                Entries below are conceptual studies — not client deployments.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 02 — ARCHIVE INDEX LEDGER (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper chapter--compact-lg"
        aria-labelledby="archive-index-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / PUBLICATION INDEX]</span>
            <span className="swiss-mono-micro">VERIFIED VS. CONCEPTUAL</span>
          </div>

          <div className="pf-index-intro">
            <h2 id="archive-index-heading" className="eng-section-heading">
              Clear distinction before detail
            </h2>
            <p className="pf-index-intro__copy">
              Legacy project references are withheld from public display until
              client attribution, factual accuracy, and permission are
              confirmed.
            </p>
          </div>

          <div
            className="pf-ledger"
            role="table"
            aria-label="Portfolio archive index"
          >
            <div className="pf-ledger__head" role="row">
              <span className="swiss-mono-micro" role="columnheader">NO.</span>
              <span className="swiss-mono-micro" role="columnheader">TITLE</span>
              <span className="swiss-mono-micro" role="columnheader">CLASSIFICATION</span>
              <span className="swiss-mono-micro" role="columnheader">DISCIPLINE</span>
              <span className="swiss-mono-micro" role="columnheader">MEDIA</span>
            </div>

            <div className="pf-ledger__row pf-ledger__row--muted" role="row">
              <span className="swiss-mono-meta" role="cell">—</span>
              <span className="pf-ledger__title" role="cell">
                Verified Client Case Studies
              </span>
              <span className="swiss-mono-micro pf-badge pf-badge--pending" role="cell">
                PENDING VERIFICATION
              </span>
              <span className="pf-ledger__text" role="cell">
                Withheld pending attribution &amp; permission
              </span>
              <span className="swiss-mono-micro" role="cell">—</span>
            </div>

            {CONCEPT_STUDIES.map((study) => (
              <a
                key={study.index}
                href={`#study-${study.index}`}
                className="pf-ledger__row"
                role="row"
              >
                <span className="swiss-mono-meta" role="cell">{study.index}</span>
                <span className="pf-ledger__title" role="cell">{study.title}</span>
                <span className="swiss-mono-micro pf-badge" role="cell">
                  CONCEPTUAL STUDY
                </span>
                <span className="pf-ledger__text" role="cell">
                  {study.discipline}
                </span>
                <span className="swiss-mono-micro" role="cell">{study.slot}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ BANDS 03–05 — CONCEPTUAL ENGINEERING MONOGRAPHS ━━━ */}
      {CONCEPT_STUDIES.map((study) => {
        const isDark = study.theme === "obsidian";
        return (
          <section
            key={study.index}
            id={`study-${study.index}`}
            className={`chapter ${isDark ? "chapter--obsidian" : "chapter--paper"} pf-study`}
            aria-labelledby={`study-heading-${study.index}`}
          >
            <div className="swiss-container">
              <div
                className={`section-meta-bar${isDark ? " section-meta-bar--dark" : ""}`}
              >
                <span className="swiss-mono-meta">
                  [{study.index} / CONCEPTUAL STUDY]
                </span>
                <span className="swiss-mono-micro">
                  NOT A CLIENT DEPLOYMENT
                </span>
              </div>

              <div
                className={`pf-monograph${study.reverse ? " is-reverse" : ""}`}
              >
                {/* Reserved Architectural Plate Placeholder */}
                <figure className="pf-monograph__media">
                  <div
                    className={`media-slot ${isDark ? "media-slot--dark" : "media-slot--paper"} pf-plate`}
                    role="img"
                    aria-label={`Conceptual visual placeholder ${study.slot} for ${study.title}`}
                  >
                    <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                    <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                    <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                    <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                    <span
                      className={`work-plate__crosshair work-plate__crosshair--h${isDark ? "" : " pf-crosshair--paper"}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`work-plate__crosshair work-plate__crosshair--v${isDark ? "" : " pf-crosshair--paper"}`}
                      aria-hidden="true"
                    />
                    <div
                      className={`media-slot__inner ${isDark ? "work-plate__slot-inner" : "pf-plate__inner-paper"}`}
                    >
                      <span className="swiss-mono-meta">{study.slot}</span>
                      <span className="swiss-mono-micro">3:2 CONCEPT PLATE</span>
                      <span className="media-slot__status">
                        Visual asset pending separate approval — not a client
                        screenshot
                      </span>
                    </div>
                  </div>
                  <figcaption
                    className={`pf-plate__caption swiss-mono-micro${isDark ? " is-dark" : ""}`}
                  >
                    FIG. {study.index} — CONCEPTUAL ARCHITECTURE REFERENCE
                  </figcaption>
                </figure>

                {/* Monograph Content */}
                <div className="pf-monograph__body">
                  <span
                    className={`swiss-mono-micro pf-study-tag${isDark ? " is-dark" : ""}`}
                  >
                    CONCEPTUAL STUDY · {study.discipline}
                  </span>
                  <h2
                    id={`study-heading-${study.index}`}
                    className={`pf-study-title${isDark ? " is-dark" : ""}`}
                  >
                    {study.title}
                  </h2>
                  <p className={`pf-study-lead${isDark ? " is-dark" : ""}`}>
                    {study.problem}
                  </p>

                  <div className="pf-study-block">
                    <h3
                      className={`swiss-mono-micro svc-sublabel${isDark ? " svc-sublabel--light" : ""}`}
                    >
                      ARCHITECTURE OUTLINE
                    </h3>
                    <ul
                      className={`svc-ledger${isDark ? " svc-ledger--dark" : ""}`}
                    >
                      {study.architecture.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <dl
                    className={`pf-spec-grid${isDark ? " is-dark" : ""}`}
                  >
                    <div>
                      <dt className="swiss-mono-micro">STATUS</dt>
                      <dd>Conceptual study (no client metrics)</dd>
                    </div>
                    <div>
                      <dt className="swiss-mono-micro">DELIVERABLE ARTIFACTS</dt>
                      <dd>{study.artifacts}</dd>
                    </div>
                  </dl>

                  <div className="pf-study-actions">
                    <Link
                      href={study.contactHref}
                      className={`swiss-btn ${isDark ? "swiss-btn--invert" : "swiss-btn--dark"}`}
                    >
                      Discuss a similar system <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href={study.serviceHref}
                      className={`swiss-action-link ${isDark ? "swiss-action-link--light" : "swiss-action-link--dark"}`}
                    >
                      Related capability <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ━━━ BAND 06 — PUBLICATION POLICY (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="policy-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[EVIDENCE STANDARD]</span>
            <span className="swiss-mono-micro">PUBLICATION POLICY</span>
          </div>

          <div className="pf-policy">
            <h2 id="policy-heading" className="pf-policy__title">
              What we publish — and what we withhold
            </h2>
            <div className="pf-policy__copy">
              <p>
                A case study enters the verified client archive only when the
                client name, problem statement, engineering scope, and any
                stated outcome are confirmed accurately with permission to
                publish.
              </p>
              <p>
                We do not display fabricated dashboards, simulated screenshots,
                or placeholder testimonials as proof of past client deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 07 — CLOSING CTA (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian closing-cta"
        aria-labelledby="portfolio-cta-heading"
      >
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[INQUIRE]</span>
            <h2 id="portfolio-cta-heading">
              Want to discuss a technical problem directly?
            </h2>
            <p>
              Share context on your current workflow and constraints. We can
              outline a practical architecture approach tailored to your
              operation.
            </p>
            <div className="closing-cta__actions">
              <Link href="/contact" className="swiss-btn swiss-btn--invert">
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/services"
                className="swiss-action-link swiss-action-link--light"
              >
                Explore capabilities <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
