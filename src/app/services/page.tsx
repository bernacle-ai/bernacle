import type { Metadata } from "next";
import Link from "next/link";
import ServicesWorkflowDiagram from "@/components/architecture/ServicesWorkflowDiagram";
import JsonLd from "@/components/seo/JsonLd";

const SERVICES_STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bernacle.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://bernacle.com/services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BERNACLE Engineering Services",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Applied AI & Intelligent Systems",
          url: "https://bernacle.com/services#ai",
          description:
            "Domain-specific AI applications, advanced RAG systems, technical and engineering document intelligence, multimodal retrieval, and internal knowledge assistants.",
          provider: {
            "@type": "Organization",
            name: "BERNACLE",
            url: "https://bernacle.com",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Intelligent Agents & Automation",
          url: "https://bernacle.com/services#agents",
          description:
            "AI agents for business operations, agent orchestration, intelligent workflow automation, task execution and routing, and human-in-the-loop workflows.",
          provider: {
            "@type": "Organization",
            name: "BERNACLE",
            url: "https://bernacle.com",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Data Engineering & Knowledge Infrastructure",
          url: "https://bernacle.com/services#data",
          description:
            "Messy and unstructured data processing, document extraction pipelines, data transformation and indexing, and structured retrieval infrastructure.",
          provider: {
            "@type": "Organization",
            name: "BERNACLE",
            url: "https://bernacle.com",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "Service",
          name: "Private AI & Custom Engineering",
          url: "https://bernacle.com/services#inventory",
          description:
            "On-premises and air-gapped AI deployments, private model inference, controlled-data AI systems, custom APIs, backend engineering, and infrastructure integration.",
          provider: {
            "@type": "Organization",
            name: "BERNACLE",
            url: "https://bernacle.com",
          },
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "Service",
          name: "Digital Product & Web Engineering",
          url: "https://bernacle.com/services#websites",
          description:
            "Supporting capability for custom websites, web applications, internal business platforms, frontend and backend engineering, and rapid MVP prototypes.",
          provider: {
            "@type": "Organization",
            name: "BERNACLE",
            url: "https://bernacle.com",
          },
        },
      },
    ],
  },
];

export const metadata: Metadata = {
  title: "Services",
  description:
    "Applied AI and RAG systems, intelligent agents and automation, data and knowledge infrastructure, private and air-gapped AI deployments, and supporting digital product engineering.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services — BERNACLE",
    description:
      "Applied AI and RAG systems, intelligent agents and automation, data and knowledge infrastructure, private and air-gapped AI deployments, and supporting digital product engineering.",
    url: "https://bernacle.com/services",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — BERNACLE",
    description:
      "Applied AI, intelligent agents, data engineering, private AI deployments, and supporting web and product engineering.",
  },
};

const JUMP_LINKS = [
  { id: "ai", index: "01", label: "Applied AI & Intelligent Agents" },
  { id: "data", index: "02", label: "Data & Knowledge Infrastructure" },
  { id: "inventory", index: "03", label: "Private AI & Custom Engineering" },
  { id: "websites", index: "04", label: "Digital Product & Web Engineering" },
];

const MATRIX_ROWS = [
  {
    index: "01",
    capability: "Applied AI & Intelligent Systems",
    focus: "Domain-specific AI apps, advanced RAG, multimodal document intelligence",
    fit: "Complex documents, technical knowledge & retrieval gaps",
    href: "#ai",
  },
  {
    index: "02",
    capability: "Intelligent Agents & Automation",
    focus: "Business-ops agents, orchestration, routing & human-in-the-loop flows",
    fit: "Repetitive multi-step operational work across tools",
    href: "#agents",
  },
  {
    index: "03",
    capability: "Data Engineering & Knowledge Infrastructure",
    focus: "Unstructured extraction, transformation, indexing & retrieval pipelines",
    fit: "Fragmented, messy records across documents and systems",
    href: "#data",
  },
  {
    index: "04",
    capability: "Private AI & Custom Engineering",
    focus: "On-premises & air-gapped deployments, private inference, custom APIs",
    fit: "Controlled-data, compliance-bound, or non-cloud environments",
    href: "#inventory",
  },
  {
    index: "05",
    capability: "Digital Product & Web Engineering",
    focus: "Web applications, internal platforms, custom sites & rapid MVPs",
    fit: "Supporting software interfaces and product delivery",
    href: "#websites",
  },
];

export default function ServicesPage() {
  return (
    <main className="services-editorial">
      <JsonLd data={SERVICES_STRUCTURED_DATA} />
      {/* ━━━ BAND 01 — EDITORIAL OPENING (Obsidian #080808) ━━━ */}
      <section className="subpage-hero" aria-labelledby="services-heading">
        <div className="swiss-container">
          <div className="subpage-hero__meta">
            <span className="swiss-mono-meta">[SERVICES]</span>
            <span className="swiss-mono-micro">05 SERVICE AREAS</span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="services-heading" className="subpage-hero__title">
                Engineering intelligence for complex operations.
              </h1>
              <p className="subpage-hero__intro">
                From fragmented data and complex documents to intelligent agents
                and private AI infrastructure, we engineer practical systems
                scoped around your operational reality — not generic templates
                or cloud-only assumptions.
              </p>
            </div>

            <nav
              className="subpage-hero__index"
              aria-label="Service categories"
            >
              <span className="swiss-mono-micro subpage-hero__index-label">
                INDEX
              </span>
              <ul>
                {JUMP_LINKS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="subpage-jump-link">
                      <span className="swiss-mono-micro">{item.index}</span>
                      <span>{item.label}</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* ━━━ SERVICE 01 — AI SYSTEMS & AUTOMATION (Warm Paper #F6F6F4) ━━━ */}
      <section
        id="ai"
        className="chapter chapter--paper svc-section"
        aria-labelledby="svc-ai-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / CAPABILITY]</span>
            <span className="swiss-mono-micro">MEDIA SLOT: HF-02 (PENDING)</span>
          </div>

          <div className="svc-layout-rail">
            {/* Sticky Left Rail */}
            <div className="svc-rail">
              <span className="svc-num">01</span>
              <span className="swiss-mono-micro svc-rail__tag">
                APPLIED AI &amp; AGENTS
              </span>
              <p className="svc-rail__problem">
                Covers both Applied AI &amp; Intelligent Systems and Intelligent
                Agents &amp; Automation — turning complex documents and
                repetitive workflows into inspectable, usable technology.
              </p>
            </div>

            {/* Center Capabilities */}
            <div className="svc-center">
              <h2 id="svc-ai-heading" className="svc-title">
                Applied AI &amp; Intelligent Systems
              </h2>
              <p className="svc-lead">
                Domain-specific AI applications, advanced retrieval systems, and
                document intelligence engineered around real operational data,
                with human-in-the-loop review gates where accountability matters.
              </p>

              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  APPLIED AI &amp; DOCUMENT INTELLIGENCE
                </h3>
                <ul className="svc-ledger">
                  <li>
                    Domain-specific AI applications tailored to specialized
                    operational workflows
                  </li>
                  <li>
                    Advanced RAG systems grounded in verified internal and
                    technical documentation
                  </li>
                  <li>
                    Technical and engineering document intelligence across long
                    or complex records
                  </li>
                  <li>
                    Multimodal document understanding and structured retrieval
                    pipelines
                  </li>
                  <li>
                    Internal knowledge assistants and rapid AI prototypes
                    through production applications
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Agents & CTA */}
            <div id="agents" className="svc-aside">
              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  INTELLIGENT AGENTS &amp; AUTOMATION
                </h3>
                <ul className="svc-cases">
                  <li>AI agents designed for business operations and routing</li>
                  <li>Agent orchestration and task execution pipelines</li>
                  <li>Intelligent workflow automation and automation management</li>
                  <li>Human-in-the-loop escalation paths and execution logs</li>
                </ul>
              </div>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=ai"
                  className="swiss-btn swiss-btn--dark"
                >
                  Enquire on applied AI &amp; agents <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ SERVICE 02 — DATA PIPELINES & INTELLIGENCE (Obsidian #080808) ━━━ */}
      <section
        id="data"
        className="chapter chapter--obsidian svc-section"
        aria-labelledby="svc-data-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[02 / CAPABILITY]</span>
            <span className="swiss-mono-micro">MEDIA SLOT: HF-03 (PENDING)</span>
          </div>

          <div className="svc-wide-head">
            <div className="svc-wide-head__num">
              <span className="svc-num svc-num--light">02</span>
            </div>
            <div className="svc-wide-head__copy">
              <h2 id="svc-data-heading" className="svc-title svc-title--light">
                Data Engineering &amp; Knowledge Infrastructure
              </h2>
              <p className="svc-lead svc-lead--light">
                Transform messy, unstructured documents and fragmented records
                into clean, indexed knowledge infrastructure and dependable
                retrieval pipelines.
              </p>
            </div>
          </div>

          <div className="svc-split-dark">
            <div className="svc-block">
              <h3 className="swiss-mono-micro svc-sublabel svc-sublabel--light">
                CAPABILITIES &amp; DELIVERABLES
              </h3>
              <ul className="svc-ledger svc-ledger--dark">
                <li>
                  Messy and unstructured data processing across PDFs,
                  spreadsheets, and operational feeds
                </li>
                <li>
                  Document extraction pipelines with source provenance and
                  validation checks
                </li>
                <li>
                  Data transformation, normalization, chunking, and semantic
                  indexing
                </li>
                <li>
                  Knowledge infrastructure engineered for reliable retrieval
                  systems
                </li>
                <li>
                  Structured data pipelines with explicit schema and ownership
                  documentation
                </li>
              </ul>
            </div>

            <div className="svc-split-dark__right">
              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel svc-sublabel--light">
                  PRACTICAL USE CASES
                </h3>
                <ul className="svc-cases svc-cases--dark">
                  <li>
                    Building repeatable extraction pipelines for high-volume
                    technical documents
                  </li>
                  <li>
                    Structuring fragmented records into indexed corpora ready
                    for retrieval
                  </li>
                  <li>
                    Preparing operational data reliably before deploying AI
                    applications or agents
                  </li>
                </ul>
              </div>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=data"
                  className="swiss-btn swiss-btn--invert"
                >
                  Enquire on data infrastructure <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ SERVICE 03 — CUSTOM SOFTWARE & OPERATIONS (Warm Paper #F6F6F4) ━━━ */}
      <section
        id="inventory"
        className="chapter chapter--paper svc-section"
        aria-labelledby="svc-ops-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[03 / CAPABILITY]</span>
            <span className="swiss-mono-micro">MEDIA SLOT: HF-04 (PENDING)</span>
          </div>

          <div className="svc-offset">
            <div className="svc-offset__left">
              <span className="svc-num">03</span>
              <h2 id="svc-ops-heading" className="svc-title">
                Private AI &amp; Custom Engineering
              </h2>
              <p className="svc-lead">
                Not every AI system belongs in a public cloud. We engineer
                on-premises, air-gapped, and controlled-data AI deployments
                alongside custom APIs, backends, and infrastructure
                integrations.
              </p>
              <p className="svc-body">
                Designed around strict data boundaries, operational ownership,
                and real integration constraints across existing internal
                systems.
              </p>
              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=inventory"
                  className="swiss-btn swiss-btn--dark"
                >
                  Enquire on private AI &amp; engineering <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="svc-offset__right">
              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  CAPABILITIES &amp; DELIVERABLES
                </h3>
                <ul className="svc-ledger">
                  <li>
                    On-premises AI deployments configured within organizational
                    infrastructure
                  </li>
                  <li>
                    Air-gapped AI environments designed for disconnected
                    networks
                  </li>
                  <li>
                    Private model inference pipelines and controlled-data AI
                    systems
                  </li>
                  <li>
                    Custom APIs, backend services, and operational integrations
                  </li>
                  <li>
                    Infrastructure integration and clear operational handover
                    documentation
                  </li>
                </ul>
              </div>

              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  PRACTICAL USE CASES
                </h3>
                <ul className="svc-cases">
                  <li>
                    Running document intelligence and retrieval without sending
                    sensitive records to external APIs
                  </li>
                  <li>
                    Integrating private inference services with existing
                    databases and internal software
                  </li>
                  <li>
                    Building tailored operational backends instead of working
                    around rigid SaaS limits
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ SERVICE 04 — DIGITAL PRODUCT & WEB ENGINEERING (SUPPORTING CAPABILITY) ━━━ */}
      <section
        id="websites"
        className="chapter chapter--obsidian svc-section"
        aria-labelledby="svc-web-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[04 / SUPPORTING CAPABILITY]</span>
            <span className="swiss-mono-micro">MEDIA SLOT: HF-05 (PENDING)</span>
          </div>

          <div className="svc-web-top">
            <span className="svc-num svc-num--light">04</span>
            <div>
              <h2 id="svc-web-heading" className="svc-title svc-title--light">
                Digital Product &amp; Web Engineering
              </h2>
              <p className="svc-lead svc-lead--light">
                A supporting discipline providing clean web interfaces, internal
                business platforms, and rapid product prototypes that put AI and
                data systems into everyday hands.
              </p>
            </div>
          </div>

          <div className="svc-two-col-dark">
            <div className="svc-block">
              <h3 className="swiss-mono-micro svc-sublabel svc-sublabel--light">
                CAPABILITIES &amp; DELIVERABLES
              </h3>
              <ul className="svc-ledger svc-ledger--dark">
                <li>
                  Custom websites built with semantic HTML and maintainable
                  frontend architecture
                </li>
                <li>
                  Web applications tailored to operational workflows and AI
                  interfaces
                </li>
                <li>
                  Internal business platforms for review, monitoring, and team
                  coordination
                </li>
                <li>
                  Full-stack frontend and backend development integrated with
                  APIs and databases
                </li>
                <li>
                  Rapid MVP and prototype development to validate technical
                  concepts early
                </li>
              </ul>
            </div>

            <div className="svc-block">
              <h3 className="swiss-mono-micro svc-sublabel svc-sublabel--light">
                PRACTICAL USE CASES
              </h3>
              <ul className="svc-cases svc-cases--dark">
                <li>
                  Building clean operator interfaces over AI workflows, RAG
                  systems, or data pipelines
                </li>
                <li>
                  Shipping focused internal platforms or early product MVPs
                  without bloated template stacks
                </li>
                <li>
                  Engineering maintainable company sites aligned with technical
                  brand credibility
                </li>
              </ul>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=website"
                  className="swiss-btn swiss-btn--invert"
                >
                  Enquire on product &amp; web engineering <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 05B — INTEGRATED WORKFLOW ARCHITECTURE (Obsidian #080808) ━━━ */}
      <ServicesWorkflowDiagram />

      {/* ━━━ BAND 06 — CAPABILITIES MATRIX (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="svc-matrix-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[OVERVIEW MATRIX]</span>
            <Link
              href="/plans"
              className="swiss-action-link swiss-action-link--dark"
            >
              Engagement models <span aria-hidden="true">→</span>
            </Link>
          </div>

          <h2 id="svc-matrix-heading" className="svc-matrix-heading">
            Capabilities at a glance
          </h2>

          <div className="swiss-table" role="table" aria-label="Services overview matrix">
            <div className="swiss-table__head" role="row">
              <span className="swiss-mono-micro" role="columnheader">NO.</span>
              <span className="swiss-mono-micro" role="columnheader">CAPABILITY</span>
              <span className="swiss-mono-micro" role="columnheader">PRIMARY FOCUS</span>
              <span className="swiss-mono-micro" role="columnheader">TYPICAL FIT</span>
            </div>
            {MATRIX_ROWS.map((row) => (
              <a
                key={row.index}
                href={row.href}
                className="swiss-table__row"
                role="row"
              >
                <span className="swiss-mono-meta swiss-table__idx" role="cell">
                  {row.index}
                </span>
                <span className="swiss-table__title" role="cell">
                  {row.capability}
                </span>
                <span className="swiss-table__text" role="cell">
                  {row.focus}
                </span>
                <span className="swiss-table__text" role="cell">
                  {row.fit}
                </span>
              </a>
            ))}
          </div>

          <p className="svc-matrix-note">
            Scope, delivery timelines, pricing, and support terms are not fixed
            publicly — each engagement is confirmed in writing based on project
            requirements.
          </p>
        </div>
      </section>

      {/* ━━━ BAND 07 — CLOSING CTA (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian closing-cta"
        aria-labelledby="services-cta-heading"
      >
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[INQUIRE]</span>
            <h2 id="services-cta-heading">
              Not sure which capability fits your problem?
            </h2>
            <p>
              Describe the workflow or operational constraint you are dealing
              with. We will help clarify what should — and should not — be
              built.
            </p>
            <div className="closing-cta__actions">
              <Link href="/contact" className="swiss-btn swiss-btn--invert">
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/plans"
                className="swiss-action-link swiss-action-link--light"
              >
                View engagement models <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
