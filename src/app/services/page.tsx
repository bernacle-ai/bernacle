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
          name: "AI Systems & Automation",
          url: "https://bernacle.com/services#ai",
          description:
            "Custom agents, document processing, and workflow automation integrated with existing tools and human review checkpoints.",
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
          name: "Data Pipelines & Intelligence",
          url: "https://bernacle.com/services#data",
          description:
            "Unified data infrastructure, validation pipelines, and internal reporting systems built for operational visibility.",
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
          name: "Custom Software & Operations",
          url: "https://bernacle.com/services#inventory",
          description:
            "Internal tools, inventory tracking, and tailored software designed around real operational processes.",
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
          name: "Web Engineering & Technical SEO",
          url: "https://bernacle.com/services#websites",
          description:
            "Accessible web architecture, structured markup, and maintainable web systems engineered for clarity.",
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
    "AI systems and automation, data pipelines and intelligence, custom software and operations, and web engineering built around real operational workflows.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services — BERNACLE",
    description:
      "AI systems and automation, data pipelines and intelligence, custom software and operations, and web engineering built around real operational workflows.",
    url: "https://bernacle.com/services",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — BERNACLE",
    description:
      "AI systems and automation, data pipelines and intelligence, custom software and operations, and web engineering built around real operational workflows.",
  },
};

const JUMP_LINKS = [
  { id: "ai", index: "01", label: "AI Systems & Automation" },
  { id: "data", index: "02", label: "Data Pipelines & Intelligence" },
  { id: "inventory", index: "03", label: "Custom Software & Operations" },
  { id: "websites", index: "04", label: "Web Engineering & Technical SEO" },
];

const MATRIX_ROWS = [
  {
    index: "01",
    capability: "AI Systems & Automation",
    focus: "Workflow automation, document extraction, custom agents",
    fit: "Manual repetitive work & disconnected processes",
    href: "#ai",
  },
  {
    index: "02",
    capability: "Data Pipelines & Intelligence",
    focus: "Ingestion, transformation, internal reporting systems",
    fit: "Scattered operational data across spreadsheets & tools",
    href: "#data",
  },
  {
    index: "03",
    capability: "Custom Software & Operations",
    focus: "Internal tools, inventory tracking, tailored operations apps",
    fit: "Off-the-shelf software forcing unnatural workflows",
    href: "#inventory",
  },
  {
    index: "04",
    capability: "Web Engineering & Technical SEO",
    focus: "Accessible web architecture, structured markup, CMS setup",
    fit: "Outdated, slow, or template-bound web presence",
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
            <span className="swiss-mono-micro">04 CORE DISCIPLINES</span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="services-heading" className="subpage-hero__title">
                Engineering capabilities built around operational reality.
              </h1>
              <p className="subpage-hero__intro">
                We scope work around the problem in front of your team — not
                rigid packages or generic templates. Each discipline focuses on
                maintainable systems, human review, and practical operational
                value.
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
                AI &amp; AUTOMATION
              </span>
              <p className="svc-rail__problem">
                Addresses repetitive manual coordination, fragmented approvals,
                and error-prone data re-entry across tools.
              </p>
            </div>

            {/* Center Capabilities */}
            <div className="svc-center">
              <h2 id="svc-ai-heading" className="svc-title">
                AI Systems &amp; Automation
              </h2>
              <p className="svc-lead">
                Practical automation and applied AI systems connected to your
                existing tools — designed with human-in-the-loop checkpoints so
                routine work runs reliably and exceptions stay reviewable.
              </p>

              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  CAPABILITIES &amp; DELIVERABLES
                </h3>
                <ul className="svc-ledger">
                  <li>
                    Customer-facing assistants grounded in approved product and
                    policy knowledge
                  </li>
                  <li>
                    Internal workflow automation for approvals, routing, data
                    entry, and reporting
                  </li>
                  <li>
                    Document processing and structured extraction for invoices,
                    forms, and contracts
                  </li>
                  <li>
                    System integrations connecting tools that do not communicate
                    natively
                  </li>
                  <li>
                    Human-in-the-loop escalation paths and transparent execution
                    logs
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Use Cases & CTA */}
            <div className="svc-aside">
              <div className="svc-block">
                <h3 className="swiss-mono-micro svc-sublabel">
                  PRACTICAL USE CASES
                </h3>
                <ul className="svc-cases">
                  <li>Triaging high-volume incoming enquiries and handoffs</li>
                  <li>Extracting fields from incoming documents into internal records</li>
                  <li>Eliminating repeated manual updates across operational apps</li>
                </ul>
              </div>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=ai"
                  className="swiss-btn swiss-btn--dark"
                >
                  Enquire on AI systems <span aria-hidden="true">→</span>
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
                Data Pipelines &amp; Intelligence
              </h2>
              <p className="svc-lead svc-lead--light">
                Turn scattered operational records from spreadsheets and
                separate tools into structured, reliable pipelines and focused
                internal reporting.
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
                  Structured data ingestion from spreadsheets, forms, databases,
                  and external APIs
                </li>
                <li>
                  Transformation and validation pipelines with clear failure
                  visibility
                </li>
                <li>
                  Consolidated operational views tailored to actual team
                  decisions
                </li>
                <li>
                  Data-readiness preparation for downstream machine learning and
                  forecasting workflows
                </li>
                <li>
                  Documentation covering schemas, sources, and maintenance
                  ownership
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
                    Replacing manually merged spreadsheet reports with repeatable
                    pipelines
                  </li>
                  <li>
                    Consolidating sales, inventory, and operational feeds into
                    one view
                  </li>
                  <li>
                    Structuring historical records before introducing automated
                    analysis
                  </li>
                </ul>
              </div>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=data"
                  className="swiss-btn swiss-btn--invert"
                >
                  Enquire on data pipelines <span aria-hidden="true">→</span>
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
                Custom Software &amp; Operations
              </h2>
              <p className="svc-lead">
                Internal web applications, inventory tools, and operational
                workflows engineered around how your business actually runs —
                not off-the-shelf software your team works around.
              </p>
              <p className="svc-body">
                Built for browser access across teams, shaped around your real
                product structure, supplier relationships, and operational
                constraints.
              </p>
              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=inventory"
                  className="swiss-btn swiss-btn--dark"
                >
                  Enquire on custom software <span aria-hidden="true">→</span>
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
                    Stock and variant tracking aligned with your real catalog
                    model
                  </li>
                  <li>
                    Supplier order management, lead-time records, and reorder
                    alerts
                  </li>
                  <li>
                    Internal dashboards focused on actionable operational
                    metrics
                  </li>
                  <li>
                    Forecasting support built on verified historical sales
                    records where data allows
                  </li>
                  <li>
                    Browser-based architecture with structured handover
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
                    Moving critical stock tracking off fragile shared
                    spreadsheets
                  </li>
                  <li>
                    Coordinating purchase orders and inventory visibility across
                    locations
                  </li>
                  <li>
                    Building focused internal portals instead of stacking
                    disconnected SaaS subscriptions
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ SERVICE 04 — WEB ENGINEERING & TECHNICAL SEO (Obsidian #080808) ━━━ */}
      <section
        id="websites"
        className="chapter chapter--obsidian svc-section"
        aria-labelledby="svc-web-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[04 / CAPABILITY]</span>
            <span className="swiss-mono-micro">MEDIA SLOT: HF-05 (PENDING)</span>
          </div>

          <div className="svc-web-top">
            <span className="svc-num svc-num--light">04</span>
            <div>
              <h2 id="svc-web-heading" className="svc-title svc-title--light">
                Web Engineering &amp; Technical SEO
              </h2>
              <p className="svc-lead svc-lead--light">
                Bespoke, responsive websites engineered with clean code,
                semantic structure, accessibility, and technical search
                foundations built in from day one.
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
                  Custom design systems and layouts tailored to your brand
                  identity
                </li>
                <li>
                  Responsive, mobile-first frontend engineering and semantic
                  HTML
                </li>
                <li>
                  Technical SEO foundations: metadata, canonical structure,
                  indexing, and clean markup
                </li>
                <li>
                  Content-management integration when teams need self-service
                  updates
                </li>
                <li>
                  Maintainable codebase handover with clear technical
                  documentation
                </li>
              </ul>
            </div>

            <div className="svc-block">
              <h3 className="swiss-mono-micro svc-sublabel svc-sublabel--light">
                PRACTICAL USE CASES
              </h3>
              <ul className="svc-cases svc-cases--dark">
                <li>
                  Replacing a slow, outdated, or template-bound company site
                </li>
                <li>
                  Structuring service and case-study pages for clear buyer
                  navigation and search crawlability
                </li>
                <li>
                  Launching a disciplined digital foundation aligned with brand
                  credibility
                </li>
              </ul>

              <div className="svc-cta-wrap">
                <Link
                  href="/contact?type=website"
                  className="swiss-btn swiss-btn--invert"
                >
                  Enquire on web engineering <span aria-hidden="true">→</span>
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
