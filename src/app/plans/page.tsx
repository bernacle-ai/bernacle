import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";

const PLANS_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bernacle.com/" },
    { "@type": "ListItem", position: 2, name: "Engagement Models", item: "https://bernacle.com/plans" },
  ],
};

export const metadata: Metadata = {
  title: "Engagement Models",
  description:
    "Flexible engineering engagement models for AI proof of concepts, rapid prototypes, custom AI systems, intelligent agents, data infrastructure, private and air-gapped deployments, and custom software.",
  alternates: {
    canonical: "/plans",
  },
  openGraph: {
    title: "Engagement Models — BERNACLE",
    description:
      "Flexible engagement models for AI proof of concepts, rapid prototypes, custom AI systems, agents, data engineering, and private AI deployments.",
    url: "https://bernacle.com/plans",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engagement Models — BERNACLE",
    description:
      "Flexible engagement models scoped per project — no fixed public packages or unverified pricing.",
  },
};

const ENGAGEMENT_MODELS = [
  {
    index: "01",
    title: "AI Proof of Concepts & Rapid Prototypes",
    type: "FOCUSED VALIDATION",
    summary:
      "Bounded engineering work to test feasibility on real documents, fragmented data, or a single workflow before committing to a full production system.",
    bestFor:
      "AI proof of concepts, rapid prototypes, RAG feasibility checks, and isolated agent or extraction evaluations.",
    definedFirst:
      "Narrow problem statement, sample data boundaries, review outputs, and a clear decision point.",
    href: "/contact?type=ai",
  },
  {
    index: "02",
    title: "Custom AI, Data & Software Builds",
    type: "END-TO-END ENGINEERING",
    summary:
      "Structured delivery for custom AI systems, agent and automation workflows, data engineering pipelines, private or air-gapped deployments, and custom software platforms.",
    bestFor:
      "Production AI applications, multi-step workflow automation, knowledge infrastructure, on-premises inference, and internal software.",
    definedFirst:
      "Deployment environment (cloud, on-premises, or air-gapped), architecture boundaries, deliverables, and commercial terms in writing.",
    href: "/contact",
  },
  {
    index: "03",
    title: "Ongoing Engineering Collaboration",
    type: "ITERATIVE EVOLUTION",
    summary:
      "Continued engineering partnership for organizations extending AI workflows, knowledge indexes, private deployments, or internal software after initial handover.",
    bestFor:
      "Teams evolving agent orchestration, document pipelines, controlled-data infrastructure, or web product interfaces over time.",
    definedFirst:
      "Support boundaries, communication cadence, prioritization workflow, and review terms agreed mutually.",
    href: "/contact",
  },
];

const SCOPING_STEPS = [
  {
    index: "01",
    title: "Initial conversation",
    body: "Understand the business problem, existing workflow, and whether custom engineering is actually the right approach.",
  },
  {
    index: "02",
    title: "Problem & constraint mapping",
    body: "Identify current tools, data sources, edge cases, human-review requirements, and operational dependencies.",
  },
  {
    index: "03",
    title: "Written scope & commercial confirmation",
    body: "Confirm deliverables, exclusions, schedule expectations, pricing structure, and ownership terms in writing before build.",
  },
  {
    index: "04",
    title: "Iterative engineering & review",
    body: "Build in visible milestones with review checkpoints so decisions can be validated early rather than discovered at launch.",
  },
  {
    index: "05",
    title: "Verification & documentation",
    body: "Test behavior, edge cases, and responsive/accessibility quality alongside clear technical and operational documentation.",
  },
  {
    index: "06",
    title: "Handover & next-phase decision",
    body: "Structured walkthrough for your team, with any ongoing maintenance or extension decided deliberately afterward.",
  },
];

const COMMERCIAL_CONFIRMATIONS = [
  {
    item: "Pricing & billing structure",
    status: "Confirmed per written scope",
    note: "No fixed public packages or unverified rate cards are published.",
  },
  {
    item: "Payment schedule & currency",
    status: "Confirmed before kickoff",
    note: "Deposit terms, milestones, currency, and accepted rails are agreed in contract.",
  },
  {
    item: "Delivery timeline",
    status: "Scoped per project complexity",
    note: "No generic duration promises apply across distinct systems.",
  },
  {
    item: "Ownership & IP handover",
    status: "Defined in agreement",
    note: "Source code, assets, and third-party license terms are documented explicitly.",
  },
  {
    item: "Post-launch support & SLAs",
    status: "Confirmed prior to delivery",
    note: "Support duration, response expectations, and maintenance scope are agreed separately.",
  },
];

const FAQS = [
  {
    q: "Why are prices not listed on this page?",
    a: "Engineering work varies substantially with data complexity, integrations, and operational constraints. Rather than publishing arbitrary tier prices, we confirm commercial terms in writing after understanding the actual scope.",
  },
  {
    q: "Do we need a full technical specification before reaching out?",
    a: "No. Start by describing the operational problem, the tools involved today, and what a useful outcome looks like. Turning that problem into a technical scope is part of the discovery conversation.",
  },
  {
    q: "Can an engagement start small before committing to a larger build?",
    a: "Yes. A defined-scope engagement can clarify feasibility, data readiness, or a single workflow slice first so larger investments are backed by concrete evidence.",
  },
  {
    q: "Are timelines, revisions, and support terms standardized?",
    a: "Those terms depend on the system being built and are documented clearly in the written agreement for each project rather than promised generically here.",
  },
  {
    q: "How do we start a conversation?",
    a: "Use the project inquiry form on the contact page to share context on your challenge. Please note that online email submission is currently pending backend integration.",
  },
];

export default function PlansPage() {
  return (
    <main className="plans-editorial">
      <JsonLd data={PLANS_BREADCRUMB} />
      {/* ━━━ BAND 01 — EDITORIAL OPENING (Obsidian #080808) ━━━ */}
      <section className="subpage-hero" aria-labelledby="plans-heading">
        <div className="swiss-container">
          <div className="subpage-hero__meta">
            <span className="swiss-mono-meta">[ENGAGEMENT MODELS]</span>
            <span className="swiss-mono-micro">NO FIXED PUBLIC PACKAGES</span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="plans-heading" className="subpage-hero__title">
                Structured ways to work together — scoped before build.
              </h1>
              <p className="subpage-hero__intro">
                Every engineering problem carries different constraints. Instead
                of selling pre-packaged tiers or publishing unverified pricing,
                we match the engagement approach to the scope and confirm all
                commercial terms in writing.
              </p>
            </div>

            <aside
              className="subpage-hero__note"
              aria-label="Commercial terms notice"
            >
              <span className="swiss-mono-micro">TRANSPARENCY NOTE</span>
              <p>
                Pricing, timelines, payment terms, ownership clauses, and
                support arrangements are confirmed during scoping — never
                assumed upfront.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 02 — ENGAGEMENT APPROACHES (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="models-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / APPROACHES]</span>
            <span className="swiss-mono-micro">03 ENGAGEMENT MODELS</span>
          </div>

          <h2 id="models-heading" className="eng-section-heading">
            How engagements can be structured
          </h2>

          <div className="eng-models">
            {ENGAGEMENT_MODELS.map((model) => (
              <article key={model.index} className="eng-model-row">
                <div className="eng-model-row__id">
                  <span className="svc-num">{model.index}</span>
                  <span className="swiss-mono-micro">{model.type}</span>
                </div>

                <div className="eng-model-row__main">
                  <h3>{model.title}</h3>
                  <p>{model.summary}</p>
                </div>

                <div className="eng-model-row__specs">
                  <div className="eng-spec-item">
                    <span className="swiss-mono-micro">BEST FOR</span>
                    <p>{model.bestFor}</p>
                  </div>
                  <div className="eng-spec-item">
                    <span className="swiss-mono-micro">DEFINED FIRST</span>
                    <p>{model.definedFirst}</p>
                  </div>
                </div>

                <div className="eng-model-row__cta">
                  <Link
                    href={model.href}
                    className="swiss-action-link swiss-action-link--dark"
                  >
                    Discuss this approach <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ BAND 03 — SCOPING SEQUENCE (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian"
        aria-labelledby="scoping-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar section-meta-bar--dark">
            <span className="swiss-mono-meta">[02 / SCOPING SEQUENCE]</span>
            <span className="swiss-mono-micro">06 STAGES</span>
          </div>

          <div className="eng-scoping-grid">
            <div className="eng-scoping-grid__lead">
              <h2
                id="scoping-heading"
                className="section-heading-light"
              >
                From first problem statement to handover
              </h2>
              <p className="eng-scoping-grid__intro">
                Each stage keeps technical assumptions, deliverables, and
                decision gates visible to your team.
              </p>
            </div>

            <ol className="eng-steps">
              {SCOPING_STEPS.map((step) => (
                <li key={step.index} className="eng-step">
                  <span className="swiss-mono-meta eng-step__index">
                    {step.index}
                  </span>
                  <div className="eng-step__body">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 04 — COMMERCIAL TERMS CONFIRMED IN WRITING (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper"
        aria-labelledby="terms-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[03 / COMMERCIAL TERMS]</span>
            <span className="swiss-mono-micro">CONFIRMED PER AGREEMENT</span>
          </div>

          <h2 id="terms-heading" className="eng-section-heading">
            What is confirmed before work begins
          </h2>

          <div
            className="eng-terms-list"
            role="table"
            aria-label="Commercial terms confirmed per agreement"
          >
            <div className="eng-terms-list__head" role="row">
              <span className="swiss-mono-micro" role="columnheader">ITEM</span>
              <span className="swiss-mono-micro" role="columnheader">STATUS</span>
              <span className="swiss-mono-micro" role="columnheader">NOTE</span>
            </div>
            {COMMERCIAL_CONFIRMATIONS.map((row) => (
              <div key={row.item} className="eng-terms-list__row" role="row">
                <span className="eng-terms-list__item" role="cell">
                  {row.item}
                </span>
                <span className="swiss-mono-micro eng-terms-list__status" role="cell">
                  {row.status}
                </span>
                <span className="eng-terms-list__note" role="cell">
                  {row.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ BAND 05 — ACCESSIBLE FAQ ACCORDION (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper chapter--ruled-top"
        aria-labelledby="faq-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[04 / QUESTIONS]</span>
            <span className="swiss-mono-micro">BEFORE YOU INQUIRE</span>
          </div>

          <div className="eng-faq-layout">
            <h2 id="faq-heading" className="eng-faq-layout__title">
              Common scoping questions
            </h2>

            <div className="eng-faq-list">
              {FAQS.map((faq) => (
                <details key={faq.q} className="eng-faq-item">
                  <summary className="eng-faq-item__summary">
                    <span>{faq.q}</span>
                    <span className="eng-faq-item__icon" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="eng-faq-item__answer">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 06 — CLOSING CTA (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian closing-cta"
        aria-labelledby="plans-cta-heading"
      >
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[INQUIRE]</span>
            <h2 id="plans-cta-heading">Ready to discuss your scope?</h2>
            <p>
              Share the problem you are working on and any known constraints. We
              can outline which engagement approach makes sense before anything
              is committed.
            </p>
            <div className="closing-cta__actions">
              <Link href="/contact" className="swiss-btn swiss-btn--invert">
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/services"
                className="swiss-action-link swiss-action-link--light"
              >
                Explore services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
