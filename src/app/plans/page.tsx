import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How We Work - Bernacle",
  description: "Every project starts with a discovery call. We give you a written scope and fixed price before we start. No surprise invoices, no hourly billing.",
};

export default function Plans() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <p className="page-label">How we engage</p>
          <h1>No packages. No hourly billing. Just honest work.</h1>
          <p className="page-intro">
            We don't sell fixed packages because every business problem is different. We scope your project properly first, then give you a fixed price you agree to before we touch a line of code.
          </p>
        </div>
      </section>

      {/* How we price */}
      <section className="section">
        <div className="container">
          <div className="pricing-intro-grid">
            <div>
              <h2>How we price work</h2>
              <p>
                We price per project, not per hour. After a discovery call, we map your problem, define exactly what needs to be built, and send you a written fixed-price proposal. You approve it before anything starts.
              </p>
              <p>
                If your needs change mid-project, we scope the change separately and give you the option to approve or decline. Nothing gets added without your sign-off.
              </p>
            </div>
            <div className="always-included">
              <h3>Always included</h3>
              <ul className="check-list">
                <li>Discovery session before any proposal</li>
                <li>Written scope you approve before we start</li>
                <li>Two rounds of revision in every project</li>
                <li>Handover documentation and walkthrough</li>
                <li>30-day post-launch support for bugs</li>
              </ul>
            </div>
          </div>

          {/* Engagement Types */}
          <div style={{ marginBottom: "24px", marginTop: "64px" }}>
            <span className="section-label">Types of engagement</span>
            <h2 className="section-title">What we build for Indian businesses</h2>
            <p className="section-subtitle">Talk to us about your problem — we&apos;ll tell you honestly whether we can help and what it would take.</p>
          </div>
          <div className="pricing-cards">
            {/* Card 1: AI Workflows */}
            <div className="pricing-card">
              <span className="service-chip pricing-chip" style={{ background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>FIXED PRICE PROJECT</span>
              <h3>AI Agents & Automation</h3>
              <p className="pricing-desc" style={{ marginTop: '16px' }}>
                WhatsApp bots, document automation, lead follow-up systems, inventory alerts — built for your actual business process, not a generic template you have to fight.
              </p>
              <ul className="pricing-features">
                <li>Works with WhatsApp, Email, Tally</li>
                <li>GST & invoice automation</li>
                <li>Custom agents built on your data</li>
                <li>Deployed in your environment</li>
                <li>Team training on handover</li>
              </ul>
              <Link href="/contact" className="btn btn-secondary btn-full" style={{ marginTop: '24px' }}>Start the conversation</Link>
            </div>

            {/* Card 2: Infrastructure */}
            <div className="pricing-card featured" style={{ border: '2px solid var(--color-accent)' }}>
              <div className="featured-badge" style={{ background: 'var(--color-accent)' }}>Most requested</div>
              <span className="service-chip pricing-chip" style={{ background: 'transparent', border: '1px solid var(--color-accent-light)', color: 'var(--color-accent)' }}>CUSTOM BUILD</span>
              <h3>Custom Software & ERP</h3>
              <p className="pricing-desc" style={{ marginTop: '16px' }}>
                Inventory management, multi-branch operations, GST billing, and supplier tracking — built exactly for how your business runs, not a generic SaaS you compromise around.
              </p>
              <ul className="pricing-features">
                <li>Built from scratch, no templates</li>
                <li>Full GST, billing & compliance</li>
                <li>Multi-branch & multi-user</li>
                <li>Integrated with your existing tools</li>
                <li>You own 100% of the source code</li>
              </ul>
              <Link href="/contact" className="btn btn-primary btn-full" style={{ marginTop: '24px' }}>Talk to us</Link>
            </div>

            {/* Card 3: Growth */}
            <div className="pricing-card">
              <span className="service-chip pricing-chip" style={{ background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>MONTHLY RETAINER</span>
              <h3>AI-Powered Growth</h3>
              <p className="pricing-desc" style={{ marginTop: '16px' }}>
                Get found by the right customers online. Programmatic SEO, automated content pipelines, and reporting built for Indian markets and Indian search intent.
              </p>
              <ul className="pricing-features">
                <li>Local & national SEO strategy</li>
                <li>AI content generation pipeline</li>
                <li>Lead tracking & reporting</li>
                <li>Google Business optimisation</li>
                <li>Monthly performance review</li>
              </ul>
              <Link href="/contact" className="btn btn-secondary btn-full" style={{ marginTop: '24px' }}>Get a proposal</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-surface">
        <div className="container">
          <div style={{ marginBottom: "40px" }}>
            <span className="section-label">Common questions</span>
            <h2 className="section-title">Before you contact us</h2>
          </div>
          <div className="faq-two-col">
            {[
              {
                q: "Do you require a deposit?",
                a: "Yes. We require 50% upfront before starting work, with the remainder due on delivery. For larger projects, we can agree on milestone-based payments. We accept bank transfer, UPI, and Stripe."
              },
              {
                q: "What if my budget is limited?",
                a: "Tell us honestly. We'd rather scope a smaller project that delivers real value than oversell you something you don't need. Sometimes the right answer is to start with one automation and expand from there."
              },
              {
                q: "Do you serve businesses outside Tamil Nadu?",
                a: "Yes. We work with clients across India and internationally. Most of our communication is over video calls and email. We can work in Tamil or English."
              },
              {
                q: "Who owns the code and design?",
                a: "You do, once final payment is made. We hand over all source files, assets, and credentials. We don't retain any rights to what we build for you — it's yours completely."
              },
              {
                q: "How long do projects take?",
                a: "A focused AI automation takes 4 to 8 weeks. A full custom ERP or platform takes 8 to 16 weeks depending on complexity. We give you a detailed timeline in the proposal before you commit."
              },
              {
                q: "What happens after launch?",
                a: "We provide 30 days of free bug fixes post-launch. After that, we can set up a maintenance arrangement or you can manage it yourself — you have the full source code either way."
              },
            ].map(({ q, a }) => (
              <div key={q} className="faq-item">
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Ready to talk about your problem?</h2>
              <p>Tell us what you&apos;re dealing with and we&apos;ll give you an honest view on whether AI or custom software can fix it.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-primary">Start the conversation</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
