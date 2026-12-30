import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/seo/JsonLd";

const CONTACT_BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bernacle.com/" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://bernacle.com/contact" },
  ],
};

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss an applied AI, RAG, intelligent agent, data infrastructure, private or air-gapped AI deployment, or custom software problem with BERNACLE (sales@bernacle.com · Coimbatore, Tamil Nadu, India).",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — BERNACLE",
    description:
      "Discuss an applied AI, intelligent agent, data infrastructure, private AI, or custom engineering problem with BERNACLE.",
    url: "https://bernacle.com/contact",
    type: "website",
    siteName: "BERNACLE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — BERNACLE",
    description:
      "Discuss an engineering problem with BERNACLE — sales@bernacle.com · Coimbatore, Tamil Nadu, India.",
  },
};

const BRIEF_GUIDES = [
  {
    index: "01",
    title: "The operational problem",
    body: "Describe what slows the team down today, which documents or workflows are involved, and where manual friction occurs.",
  },
  {
    index: "02",
    title: "Current tools & data",
    body: "List the documents, databases, APIs, or internal systems the solution needs to process, index, or connect with.",
  },
  {
    index: "03",
    title: "Deployment & data boundaries",
    body: "Flag whether your environment requires on-premises, air-gapped, controlled-data, or cloud infrastructure.",
  },
  {
    index: "04",
    title: "What success looks like",
    body: "Focus on the practical operational outcome rather than prescribing a specific model or framework upfront.",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-editorial">
      <JsonLd data={CONTACT_BREADCRUMB} />
      {/* ━━━ BAND 01 — EDITORIAL OPENING (Obsidian #080808) ━━━ */}
      <section className="subpage-hero" aria-labelledby="contact-heading">
        <div className="swiss-container">
          <div className="subpage-hero__meta">
            <span className="swiss-mono-meta">[CONTACT]</span>
            <span className="swiss-mono-micro">PROJECT INQUIRY</span>
          </div>

          <div className="subpage-hero__grid">
            <div className="subpage-hero__lead">
              <h1 id="contact-heading" className="subpage-hero__title">
                Discuss an engineering problem.
              </h1>
              <p className="subpage-hero__intro">
                Share the workflow, operational constraint, or system you need
                to build. Clear context upfront makes technical scoping more
                useful than a generic estimate.
              </p>
            </div>

            <aside
              className="subpage-hero__note"
              aria-label="Direct contact details"
            >
              <span className="swiss-mono-micro">DIRECT INQUIRY</span>
              <p>
                <a
                  href="mailto:sales@bernacle.com"
                  className="ct-direct-email"
                >
                  sales@bernacle.com
                </a>
                <br />
                Coimbatore, Tamil Nadu, India
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 02 — STRUCTURED INTAKE & PRIVACY (Warm Paper #F6F6F4) ━━━ */}
      <section
        className="chapter chapter--paper ct-intake"
        aria-labelledby="intake-heading"
      >
        <div className="swiss-container">
          <div className="section-meta-bar">
            <span className="swiss-mono-meta">[01 / INQUIRY BRIEF]</span>
            <span className="swiss-mono-micro">EMAILJS INQUIRY INTAKE</span>
          </div>

          <div className="ct-layout">
            {/* Left guidance & privacy rail */}
            <aside className="ct-rail" aria-label="Inquiry guidance and privacy">
              <div>
                <h2 id="intake-heading" className="ct-rail__title">
                  What helps us evaluate a brief
                </h2>
                <ol className="ct-guide-list">
                  {BRIEF_GUIDES.map((item) => (
                    <li key={item.index} className="ct-guide-row">
                      <span className="swiss-mono-meta">{item.index}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="ct-privacy-box">
                <span className="swiss-mono-micro">
                  PRIVACY &amp; SUBMISSION EXPECTATIONS
                </span>
                <p>
                  When EmailJS configuration is active, submitted inquiries are
                  routed via EmailJS to{" "}
                  <a href="mailto:sales@bernacle.com" className="ct-inline-link">
                    sales@bernacle.com
                  </a>
                  . If EmailJS is not configured in this environment, the form
                  validates locally without sending or storing data.
                </p>
                <p>
                  Phone number, legal entity details, and response-time
                  commitments are intentionally omitted until verified for
                  publication.
                </p>
              </div>
            </aside>

            {/* Right structured form */}
            <div className="ct-form-wrap">
              <Suspense
                fallback={
                  <div className="ct-form-fallback" aria-live="polite">
                    <span className="swiss-mono-meta">LOADING FORM…</span>
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ BAND 03 — RESTRAINED CLOSING SECTION (Obsidian #080808) ━━━ */}
      <section
        className="chapter chapter--obsidian closing-cta"
        aria-labelledby="contact-next-heading"
      >
        <div className="swiss-container closing-cta__inner">
          <div className="closing-cta__copy">
            <span className="swiss-mono-meta">[EXPLORE]</span>
            <h2 id="contact-next-heading">
              Review capabilities before starting a technical scope.
            </h2>
            <p>
              Inspect how we structure technical scopes, engineering disciplines,
              and conceptual architecture studies.
            </p>
            <div className="closing-cta__actions">
              <Link href="/services" className="swiss-btn swiss-btn--invert">
                Explore services <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/plans"
                className="swiss-action-link swiss-action-link--light"
              >
                Engagement models <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
