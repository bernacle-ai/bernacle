import type { Metadata } from "next";
import Link from "next/link";
import BernacleMark from "@/components/brand/BernacleMark";

export const metadata: Metadata = {
  title: {
    absolute: "BERNACLE — AI, ML & Technology Engineering",
  },
  description:
    "Custom AI systems, machine learning workflows, data pipelines, and software engineered around how your business actually operates.",
  alternates: {
    canonical: "/",
  },
};

const CAPABILITIES = [
  {
    index: "01",
    title: "AI Systems & Automation",
    summary:
      "Custom agents, document processing, and workflow automation integrated with your tools.",
    href: "/services#ai",
    slot: "HF-02",
  },
  {
    index: "02",
    title: "Data Pipelines & Intelligence",
    summary:
      "Unified data infrastructure and internal reporting built for operational visibility.",
    href: "/services#data",
    slot: "HF-03",
  },
  {
    index: "03",
    title: "Custom Software & Operations",
    summary:
      "Internal tools, ERP workflows, and tailored platforms designed around real processes.",
    href: "/services#inventory",
    slot: "HF-04",
  },
  {
    index: "04",
    title: "Web Engineering & Technical SEO",
    summary:
      "Fast, accessible web systems engineered for clarity, maintainability, and search structure.",
    href: "/services#websites",
    slot: "HF-05",
  },
];

const WORK_SLOTS = [
  {
    index: "01",
    slot: "HF-07a",
    label: "SELECTED PROJECT SLOT 01",
    aspect: "3 / 2",
    reverse: false,
  },
  {
    index: "02",
    slot: "HF-07b",
    label: "SELECTED PROJECT SLOT 02",
    aspect: "3 / 2",
    reverse: true,
  },
  {
    index: "03",
    slot: "HF-07c",
    label: "SELECTED PROJECT SLOT 03",
    aspect: "3 / 2",
    reverse: false,
  },
];

const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discovery",
    body: "Direct engineering conversation to understand your workflow, constraints, and real bottlenecks.",
  },
  {
    index: "02",
    title: "Technical Scope",
    body: "Written specification defining architecture, deliverables, boundaries, and assumptions before build.",
  },
  {
    index: "03",
    title: "Iterative Build",
    body: "Structured development with visible demos and human review checkpoints at each milestone.",
  },
  {
    index: "04",
    title: "Review & Handover",
    body: "Testing, clear documentation, and structured walkthroughs so your team can operate confidently.",
  },
];

export default function Home() {
  return (
    <main className="home-editorial">
      {/* ━━━ BAND 01 — HERO (Concept A Asymmetric Split + Concept B Datum Bar) ━━━ */}
      <section className="hero-split" aria-labelledby="hero-heading">
        <div className="swiss-container hero-split__frame">
          <div className="hero-split__grid">
            {/* Left Columns 1–7: Independent High-Contrast Typography on Solid #080808 */}
            <div className="hero-split__content">
              <p className="swiss-mono-meta hero-split__eyebrow">
                AI, ML &amp; TECHNOLOGY ENGINEERING
              </p>
              <h1 id="hero-heading" className="hero-split__title">
                Intelligent systems, engineered around how you work.
              </h1>
              <p className="hero-split__lead">
                Custom AI workflows, data pipelines, and software designed for
                real operational clarity.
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

            {/* Right Columns 8–12: Framed HF-01 Architectural Media Placeholder */}
            <figure className="hero-split__media">
              <div
                className="media-slot media-slot--dark media-slot--hero"
                role="img"
                aria-label="Placeholder for HF-01 monochrome architectural photography"
              >
                <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                <div className="media-slot__inner">
                  <span className="swiss-mono-meta">HF-01</span>
                  <span className="swiss-mono-micro hero-plate-label--desktop">
                    4:5 PORTRAIT PLATE
                  </span>
                  <span className="swiss-mono-micro hero-plate-label--mobile">
                    4:3 LANDSCAPE PLATE
                  </span>
                  <span className="media-slot__status">
                    Media slot pending Step 04 generation &amp; approval
                  </span>
                </div>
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
              <span className="swiss-mono-micro">AI, ML &amp; SOFTWARE</span>
            </div>
            <div className="hero-datum__center swiss-mono-micro">
              OPERATING DETAILS PENDING VERIFICATION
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
                We design and build custom AI, machine learning, and software
                systems from the ground up — starting from actual operational
                friction, human review checkpoints, and maintainable
                architecture.
              </p>
            </div>
          </div>

          <div className="datum-strip">
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">DISCIPLINE</span>
              <p>AI, ML, Data &amp; Custom Software</p>
            </div>
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">ENGAGEMENT</span>
              <p>Written scope before engineering begins</p>
            </div>
            <div className="datum-strip__item">
              <span className="swiss-mono-micro">VERIFIED FACTS</span>
              <p>Founding year &amp; location pending confirmation</p>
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

          <div className="capabilities-layout">
            <ul className="capabilities-list">
              {CAPABILITIES.map((cap) => (
                <li key={cap.index} className="capabilities-list__item">
                  <Link href={cap.href} className="capabilities-row">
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
              ))}
            </ul>

            <figure className="capabilities-preview">
              <div
                className="media-slot media-slot--paper media-slot--four-three"
                role="img"
                aria-label="Placeholder for HF-02 through HF-05 capability imagery"
              >
                <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                <div className="media-slot__inner">
                  <span className="swiss-mono-meta">HF-02 — HF-05</span>
                  <span className="swiss-mono-micro">4:3 PREVIEW PLATE</span>
                  <span className="media-slot__status">
                    Generated after HF-01 approval
                  </span>
                </div>
              </div>
              <figcaption className="capabilities-preview__caption swiss-mono-micro">
                FIG. 02–05 — MONOCHROME MATERIAL STUDIES
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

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
              Client attributions, metrics, and permissions are under review.
              Verified case studies will populate these editorial plates in Step
              08.
            </p>
          </div>

          <div className="work-plates">
            {WORK_SLOTS.map((item) => (
              <article
                key={item.slot}
                className={`work-plate${item.reverse ? " is-reverse" : ""}`}
              >
                <div
                  className="media-slot media-slot--dark work-plate__media"
                  style={{ aspectRatio: item.aspect }}
                  role="img"
                  aria-label={`Placeholder for ${item.slot} case study plate`}
                >
                  <span className="media-slot__corner media-slot__corner--tl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--tr" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--bl" aria-hidden="true" />
                  <span className="media-slot__corner media-slot__corner--br" aria-hidden="true" />
                  <div className="media-slot__inner">
                    <span className="swiss-mono-meta">{item.slot}</span>
                    <span className="swiss-mono-micro">3:2 EDITORIAL PLATE</span>
                    <span className="media-slot__status">
                      Sanitized UI or architectural study pending verification
                    </span>
                  </div>
                </div>

                <div className="work-plate__meta">
                  <div className="work-plate__copy">
                    <span className="swiss-mono-meta">{item.index} / CASE STUDY</span>
                    <h3>{item.label}</h3>
                    <p>
                      Project title, client permission, and measured outcome are
                      withheld until verification is complete.
                    </p>
                  </div>
                  <Link href="/portfolio" className="swiss-action-link swiss-action-link--light">
                    Portfolio index <span aria-hidden="true">→</span>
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
                <span className="swiss-mono-meta process-timeline__index">
                  {step.index}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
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
            <p className="perspective-slot__text">
              Verified client testimonial slot — withheld pending written
              attribution and permission.
            </p>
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
              Start with a clear problem statement. Online email delivery is
              currently deferred during this phase; the contact page provides
              validated frontend intake.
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
