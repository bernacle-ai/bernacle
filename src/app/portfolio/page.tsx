import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio - Bernacle",
  description: "Case studies and client projects: custom websites, AI systems, and automation tools built by Bernacle.",
};

const cases = [
  {
    id: "pebroofing",
    client: "Pebroofing",
    sector: "Construction / Roofing",
    tags: ["Website", "SEO", "Lead Generation"],
    headline: "A website that actually converts roofing leads",
    situation: "Pebroofing had an outdated site that was slow, poorly structured, and wasn't showing up in local searches. Potential customers were bouncing before they could get a quote.",
    built: "We rebuilt the site from scratch: mobile-first, fast-loading, with a clear service breakdown and a streamlined quote request form. We restructured the site's local SEO from the ground up.",
    result: "Within 6 weeks of launch, inbound enquiries via the site increased. The site now loads in under 1.5 seconds on mobile.",
    quote: "Bernacle didn't just build us a website. They solved our entire customer onboarding problem. The system they created has changed how we work with clients.",
    author: "Sarah Martinez",
    role: "CEO, Pebroofing",
  },
  {
    id: "acceso-paradise",
    client: "Acceso Paradise",
    sector: "Hospitality / Tourism",
    tags: ["AI Chatbot", "Automation", "Hospitality"],
    headline: "AI chatbot handling 80% of guest enquiries automatically",
    situation: "The operations team was spending 3 to 4 hours a day answering repetitive guest questions: check-in times, amenities, directions, booking changes. This left less time for complex requests.",
    built: "We built a custom AI chatbot trained on their property information, FAQs, and booking policies. It handles routine questions 24/7 and routes complex ones to the right team member with full context already captured.",
    result: "The chatbot now handles around 80% of routine guest enquiries without human intervention. The ops team focuses on the 20% that actually need a person.",
    quote: "It's like having a 24/7 customer service team that never gets tired. My customers get answers instantly, and my team has bandwidth for the things that matter.",
    author: "Harish Kumar",
    role: "Operations Manager, Acceso Paradise",
  },
  {
    id: "fly-first-drones",
    client: "Fly First Drones",
    sector: "Retail / E-commerce",
    tags: ["Inventory", "AI Forecasting", "Operations"],
    headline: "Inventory dashboard that predicts what sells before it runs out",
    situation: "Fly First Drones was running inventory decisions on gut feel and spreadsheets. They were consistently over-ordering some models and stocking out on others, costing them sales and tying up cash.",
    built: "We built a custom inventory management tool that pulls from their sales data, tracks stock in real time, and uses demand forecasting to surface reorder recommendations before a stockout happens.",
    result: "Overstock and stockout events have reduced significantly. Ordering decisions are now backed by data, not instinct.",
    quote: "They understood what I needed and built something that actually shows me which products sell, when, and why. Their tool has helped me make better decisions from day one.",
    author: "Emily Rodriguez",
    role: "Founder, Fly First Drones",
  },
];

export default function Portfolio() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <p className="page-label">Our work</p>
          <h1>Projects that solved real business problems</h1>
          <p className="page-intro">
            Real clients, real problems, real outcomes. We describe what the situation was, what we built, and what changed, not just what the deliverable looked like.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="portfolio-list">
            {cases.map(cs => (
              <div key={cs.id} className="cs-card">
                <div className="cs-sidebar">
                  <div className="cs-tags">
                    {cs.tags.map(t => <span key={t} className="cs-tag">{t}</span>)}
                  </div>
                  <h2 className="cs-client-name">{cs.client}</h2>
                  <p className="cs-client-sector">{cs.sector}</p>
                </div>
                <div className="cs-main">
                  <h3>{cs.headline}</h3>
                  <div className="cs-body">
                    <div className="cs-body-section">
                      <h4>The situation</h4>
                      <p>{cs.situation}</p>
                    </div>
                    <div className="cs-body-section">
                      <h4>What we built</h4>
                      <p>{cs.built}</p>
                    </div>
                    <div className="cs-body-section">
                      <h4>The result</h4>
                      <p>{cs.result}</p>
                    </div>
                  </div>
                  <blockquote className="cs-blockquote">
                    <p>"{cs.quote}"</p>
                    <cite>
                      <div className="cs-bq-avatar">
                        {cs.author.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="cs-bq-info">
                        <strong>{cs.author}</strong>
                        <span>{cs.role}</span>
                      </div>
                    </cite>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface">
        <div className="container" style={{ display: "flex", justifyContent: "center" }}>
          <div className="portfolio-note-box">
            <h2>A note on what we share</h2>
            <p>
              We only share case studies with explicit client permission. We describe outcomes honestly, which means we don't use vague language like "improved performance" when we can say something specific, and we don't inflate results.
            </p>
            <p>
              If we haven't published a case study in your industry yet, it doesn't mean we haven't worked in it. Ask us and we'll tell you honestly what we've built and for whom.
            </p>
            <Link href="/contact" className="btn btn-secondary">Ask about our experience in your industry</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Want to see work like this for your business?</h2>
              <p>Start with a conversation. We'll tell you honestly what we can do for you.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-primary">Book a 30-min call</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
