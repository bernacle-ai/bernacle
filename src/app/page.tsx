import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BernacleMark from "@/components/brand/BernacleMark";
import CapabilitiesIndex, {
  type CapabilityItem,
} from "@/components/editorial/CapabilitiesIndex";
import HomeArchitectureDiagram from "@/components/architecture/HomeArchitectureDiagram";
import {
  DataPipelineSvg,
  RagRetrievalSvg,
} from "@/components/architecture/EditorialSchematics";
import JsonLd from "@/components/seo/JsonLd";

const HOME_STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BERNACLE",
    url: "https://bernacle.com",
    logo: "https://bernacle.com/brand/bernacle-mark.svg",
    email: "sales@bernacle.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    description:
      "AI engineering and technology studio building intelligent software systems that turn fragmented data, complex documents, and repetitive business workflows into reliable, usable technology.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BERNACLE",
    url: "https://bernacle.com",
  },
];

export const metadata: Metadata = {
  title: {
    absolute: "BERNACLE — AI Engineering & Technology Studio",
  },
  description:
    "From fragmented data and complex documents to intelligent agents and private AI infrastructure, Bernacle engineers practical systems that make complex work more manageable.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BERNACLE — AI Engineering & Technology Studio",
    description:
      "From fragmented data and complex documents to intelligent agents and private AI infrastructure, Bernacle engineers practical systems that make complex work more manageable.",
    url: "https://bernacle.com",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BERNACLE — AI Engineering & Technology Studio",
    description:
      "From fragmented data and complex documents to intelligent agents and private AI infrastructure, Bernacle engineers practical systems that make complex work more manageable.",
  },
};

const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Applied AI & Intelligent Agents",
    summary:
      "Domain-specific AI applications, advanced RAG, document intelligence, autonomous agents, and human-in-the-loop automation.",
    href: "/services#ai",
    slot: "HF-02",
    studyTitle: "Applied AI & Document Intelligence",
    imageSrc: "/media/hf-02-document-intelligence.png",
    imageAlt:
      "Layered monochrome technical engineering drawings and vellum drafting sheets with a small clear glass prism resting in the corner",
  },
  {
    index: "02",
    title: "Data Engineering & Knowledge Infrastructure",
    summary:
      "Unstructured document extraction, transformation, indexing, retrieval systems, and structured data pipelines.",
    href: "/services#data",
    slot: "HF-03",
    studyTitle: "Data Engineering & Knowledge Infrastructure",
    imageSrc: "/media/hf-03-data-infrastructure.png",
    imageAlt:
      "Monochrome anodized-aluminum sorting tray showing loose raw paper slips transitioning through machined channels into aligned archival index plates",
  },
  {
    index: "03",
    title: "Private AI & Custom Engineering",
    summary:
      "On-premises and air-gapped AI deployments, private inference, controlled-data systems, custom APIs, and backend engineering.",
    href: "/services#inventory",
    slot: "HF-04",
    studyTitle: "Private AI & Custom Engineering",
    imageSrc: "/media/hf-04-compute-hardware.png",
    imageAlt:
      "Tight monochrome macro photograph of a CNC-milled matte-black anodized aluminum heatsink fin array joined to a chamfered graphite thermal block",
  },
  {
    index: "04",
    title: "Digital Product & Web Engineering",
    summary:
      "Supporting capability covering custom websites, web applications, internal platforms, and rapid MVP prototypes.",
    href: "/services#websites",
    slot: "HF-05",
    studyTitle: "Modular Software Architecture",
    schematic: "hf-05",
  },
];

const THESIS_TENETS = [
  {
    index: "01",
    title: "Problem before stack",
    detail: "Architecture follows operational friction, not fashionable tooling.",
  },
  {
    index: "02",
    title: "Human review gates",
    detail: "Systems stay inspectable with clear accountability at every stage.",
  },
  {
    index: "03",
    title: "Maintainable handover",
    detail: "Clean code and documentation designed for real long-term ownership.",
  },
];

const WORK_SLOTS = [
  {
    index: "01",
    slot: "HF-07a",
    label: "Applied AI & Document Retrieval Study",
    description:
      "Conceptual architecture schematic tracing documents through chunking, indexing, retrieval, and a human review gate. Not a client deployment.",
    mediaLabel: "HF-07a conceptual schematic",
    href: "/portfolio#study-01",
    aspect: "3 / 2",
    reverse: false,
    kind: "rag" as const,
  },
  {
    index: "02",
    slot: "HF-07b",
    label: "Data Pipeline & Knowledge Infrastructure Study",
    description:
      "Conceptual pipeline schematic outlining extraction, validation, normalization, indexing, and isolated exception routing. Not a client deployment.",
    mediaLabel: "HF-07b conceptual schematic",
    href: "/portfolio#study-02",
    aspect: "3 / 2",
    reverse: true,
    kind: "pipeline" as const,
  },
  {
    index: "03",
    slot: "HF-07c",
    label: "Private AI & Controlled-Data Study",
    description:
      "Conceptual environment study illustrating an isolated on-premises compute enclosure inside a controlled private bay. Not a client deployment.",
    mediaLabel: "HF-07c environment study",
    href: "/portfolio#study-03",
    aspect: "3 / 2",
    reverse: false,
    kind: "photo" as const,
  },
];

const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discovery",
    body: "Direct engineering conversation to understand your workflow, constraints, and real bottlenecks.",
    output: "Shared problem brief",
  },
  {
    index: "02",
    title: "Technical Scope",
    body: "Written specification defining architecture, deliverables, boundaries, and assumptions before build.",
    output: "Written specification",
  },
  {
    index: "03",
    title: "Iterative Build",
    body: "Structured development with visible demos and human review checkpoints at each milestone.",
    output: "Reviewable milestones",
  },
  {
    index: "04",
    title: "Review & Handover",
    body: "Testing, clear documentation, and structured walkthroughs so your team can operate confidently.",
    output: "Code & documentation",
  },
];

export default function Home() {
  return (
    <main className="home-editorial">
      <JsonLd data={HOME_STRUCTURED_DATA} />
      {/* ━━━ BAND 01 — HERO (Concept A Asymmetric Split + Concept B Datum Bar) ━━━ */}
      <section className="hero-split" aria-labelledby="hero-heading">
        <div className="swiss-container hero-split__frame">
          <div className="hero-split__grid">
            {/* Left Columns 1–7: Independent High-Contrast Typography on Solid #080808 */}
            <div className="hero-split__content">
              <p className="swiss-mono-meta hero-split__eyebrow">
                AI ENGINEERING &amp; TECHNOLOGY STUDIO
              </p>
              <h1 id="hero-heading" className="hero-split__title">
                Engineering intelligence for complex operations.
              </h1>
              <p className="hero-split__lead">
                From fragmented data and complex documents to intelligent agents
                and private AI infrastructure, we engineer practical systems
                that make complex work more manageable.
              </p>
              <div className="hero-split__actions">
                <Link href="/contact" className="swiss-btn swiss-btn--invert">
                  Start a Project <span aria-hidden="true">→</span>
                </Link>
                <Link href="/portfolio" className="swiss-action-link swiss-action-link--light">
                  See our work <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right Columns 8–12: Approved HF-01 Architectural Photograph */}
            <figure className="hero-split__media">
              <div className="media-slot media-slot--dark media-slot--hero hero-media-frame">
                <Image
                  src="/media/hf-01-hero.png"
                  alt="Monochrome architectural installation of precision-milled vertical aluminum louvers and stepped dark concrete lit by a diagonal shaft of daylight"
                  fill
                  preload
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 34px), 496px"
                  quality={85}
                  className="hero-media-frame__img"
                />
                <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
              </div>
              <figcaption className="hero-split__caption swiss-mono-micro">
                FIG. 01 — MONOCHROME ARCHITECTURAL STUDY
              </figcaption>
            </figure>
          </div>

          {/* Concept B Bottom Datum Bar */}
          <div className="hero-datum">
            <div className="hero-datum__left">
              <span className="swiss-mono-micro">[01 / INDEX]</span>
              <span className="swiss-mono-micro hero-datum__sep" aria-hidden="true">
                /
              </span>
              <span className="swiss-mono-micro">AI ENGINEERING &amp; SOFTWARE</span>
            </div>
            <div className="hero-datum__center swiss-mono-micro">
              COIMBATORE, TAMIL NADU, INDIA
            </div>
            <a href="#thesis" className="hero-datum__scroll swiss-mono-micro">
              SCROLL <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 02 — EDITORIAL THESIS LEDGER (Warm Paper #F6F6F4) ━━━ */}
      <section id="thesis" className="chapter chapter--paper" aria-labelledby="thesis-heading">
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / THESIS]</span>
            <span className="swiss-mono-micro">ENGINEERING PRACTICE</span>
          </div>

          <div className="thesis-grid">
            <div className="thesis-grid__lead">
              <h2 id="thesis-heading" className="thesis-title">
                Software should adapt to your operation, not force your team
                into generic templates.
              </h2>
            </div>
            <div className="thesis-grid__body">
              <p>
                We design and build intelligent software systems that turn
                fragmented data, complex documents, and repetitive business
                workflows into reliable, usable technology — whether deployed in
                private, on-premises, air-gapped, or controlled environments.
              </p>
              <ul className="thesis-tenets">
                {THESIS_TENETS.map((tenet) => (
                  <li key={tenet.index} className="thesis-tenets__item">
                    <span className="swiss-mono-micro thesis-tenets__index">
                      {tenet.index}
                    </span>
                    <div>
                      <span className="thesis-tenets__title">{tenet.title}</span>
                      <span className="thesis-tenets__detail">
                        {tenet.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="datum-strip">
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">DISCIPLINE</span>
              <p>Applied AI, Agents, Data &amp; Private AI</p>
            </div>
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">ENGAGEMENT</span>
              <p>Written scope before engineering begins</p>
            </div>
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">LOCATION</span>
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 03 — CAPABILITIES INDEX (Warm Paper #F6F6F4) ━━━ */}
      <section className="chapter chapter--paper chapter--ruled-top" aria-labelledby="capabilities-heading">
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[02 / CAPABILITIES]</span>
            <Link href="/services" className="swiss-action-link swiss-action-link--dark">
              View all services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <h2 id="capabilities-heading" className="sr-only">
            Engineering Capabilities
          </h2>

          <CapabilitiesIndex items={CAPABILITIES} />
        </div>
      </section>

      {/* ━━━ BAND 03B — 04-LAYER ENGINEERING ARCHITECTURE (Obsidian #080808) ━━━ */}
      <HomeArchitectureDiagram />

      {/* ━━━ BAND 04 — SELECTED WORK STRUCTURAL PLATES (Obsidian #080808) ━━━ */}
      <section className="chapter chapter--obsidian" aria-labelledby="work-heading">
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[03 / SELECTED WORK]</span>
            <Link href="/portfolio" className="swiss-action-link swiss-action-link--light">
              View portfolio <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="work-intro">
            <h2 id="work-heading" className="section-heading-light">
              Case studies &amp; engineering monographs
            </h2>
            <p className="work-intro__note">
              Client attributions, metrics, and permissions are under
              verification. Confirmed engagements will populate these editorial
              plates once approved.
            </p>
          </div>

          <div className="work-plates">
            {WORK_SLOTS.map((item) => (
              <article
                key={item.slot}
                className={`work-plate${item.reverse ? " is-reverse" : ""}`}
              >
                <div
                  className="media-slot media-slot--dark media-slot--filled work-plate__media"
                  style={{ aspectRatio: item.aspect }}
                >
                  {item.kind === "rag" ? (
                    <RagRetrievalSvg theme="dark" />
                  ) : item.kind === "pipeline" ? (
                    <DataPipelineSvg theme="dark" />
                  ) : (
                    <Image
                      src="/media/hf-07c-private-ai-bay.png"
                      alt="Symmetrical monochrome interior photograph of a single sealed matte-black compute cabinet inside an isolated raised-floor private server bay"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1023px) calc(100vw - 32px), 780px"
                      quality={85}
                      className="media-plate__img"
                    />
                  )}
                  <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                </div>

                <div className="work-plate__meta">
                  <div className="work-plate__copy">
                    <span className="swiss-mono-meta">{item.index} / CONCEPTUAL STUDY</span>
                    <h3>{item.label}</h3>
                    <p>{item.description}</p>
                    <dl className="work-spec-list">
                      <div className="work-spec-list__row">
                        <dt className="swiss-mono-micro">CLASS</dt>
                        <dd>Conceptual study</dd>
                      </div>
                      <div className="work-spec-list__row">
                        <dt className="swiss-mono-micro">MEDIA</dt>
                        <dd>{item.mediaLabel}</dd>
                      </div>
                      <div className="work-spec-list__row">
                        <dt className="swiss-mono-micro">OUTCOME</dt>
                        <dd>Withheld until client verified</dd>
                      </div>
                    </dl>
                  </div>
                  <Link href={item.href} className="swiss-action-link swiss-action-link--light">
                    View monograph <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ BAND 05 — PROCESS TIMELINE (Warm Paper #F6F6F4) ━━━ */}
      <section className="chapter chapter--paper" aria-labelledby="process-heading">
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[04 / PROCESS]</span>
            <Link href="/plans" className="swiss-action-link swiss-action-link--dark">
              Engagement model <span aria-hidden="true">→</span>
            </Link>
          </div>

          <h2 id="process-heading" className="process-heading">
            Human-reviewed engineering. No black boxes.
          </h2>

          <ol className="process-timeline">
            {PROCESS_STEPS.map((step) => (
              <li key={step.index} className="process-timeline__step">
                <span className="process-timeline__index">{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="process-timeline__output">
                  <span className="swiss-mono-micro">OUTPUT</span>
                  <span>{step.output}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ━━━ BAND 06 — CLIENT PERSPECTIVE PLACEHOLDER (Warm Paper #F6F6F4) ━━━ */}
      <section className="chapter chapter--paper chapter--ruled-top chapter--compact" aria-labelledby="perspective-heading">
        <div className="swiss-container">
          <div className="perspective-slot">
            <span id="perspective-heading" className="swiss-mono-meta">
              [05 / CLIENT PERSPECTIVE]
            </span>
            <div className="perspective-slot__body">
              <span className="perspective-slot__mark" aria-hidden="true">
                “
              </span>
              <p className="perspective-slot__text">
                Verified client attribution and written permission are pending.
                No unverified testimonials are published.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 07 — CLOSING DISPATCH CTA (Obsidian #080808) ━━━ */}
      <section className="chapter chapter--obsidian closing-cta" aria-labelledby="closing-cta-heading">
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[06 / INQUIRE]</span>
            <h2 id="closing-cta-heading">
              Have a real problem worth engineering?
            </h2>
            <p>
              Start with a clear problem statement via the inquiry form or write
              to sales@bernacle.com.
            </p>
            <div className="closing-cta__actions">
              <Link href="/contact" className="swiss-btn swiss-btn--invert">
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className="swiss-action-link swiss-action-link--light">
                Explore capabilities <span aria-hidden="true">→</span>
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
