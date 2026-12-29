import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bernacle — AI Solutions for Indian Businesses",
  description: "We build custom AI systems, workflow automation, and intelligent internal tools for growing Indian businesses. Fixed price, full ownership, built for how you actually work.",
};

export default function Home() {
  return (
    <main>

      {/* ━━━━━ HERO ━━━━━ */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">

            {/* Left */}
            <div>
              <div className="hero-badge">
                <span>Built for Indian businesses, not Silicon Valley templates</span>
              </div>
              <h1 className="hero-title">
                AI solutions built<br />
                for <span className="accent">your</span> business,<br />
                your way.
              </h1>
              <p className="hero-sub">
                Growing businesses in India are drowning in manual work, broken Excel sheets, and tools that were never built for them. We change that with custom AI systems that actually work the way you do.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-primary">Book a free 30-min call</Link>
                <Link href="/portfolio" className="btn btn-ghost-light">See our work</Link>
              </div>
            </div>

            {/* Right: proof card */}
            <div className="hero-card">
              <div className="hero-stat-row">
                <div className="hero-stat">
                  <span className="hero-stat-num">2022</span>
                  <span className="hero-stat-label">Operating since</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-num">5+</span>
                  <span className="hero-stat-label">Industries served</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-num">100%</span>
                  <span className="hero-stat-label">Fixed-price projects</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-num">30</span>
                  <span className="hero-stat-label">Days post-launch support</span>
                </div>
              </div>
              <div className="hero-process">
                <div className="hero-process-item">
                  <div className="hpi-dot" />
                  <span className="hpi-text">Discovery call in Tamil or English, no jargon</span>
                </div>
                <div className="hero-process-item">
                  <div className="hpi-dot" />
                  <span className="hpi-text">Written scope with fixed price before we start</span>
                </div>
                <div className="hero-process-item">
                  <div className="hpi-dot" />
                  <span className="hpi-text">You own 100% of the code on delivery</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ━━━━━ PROOF STRIP ━━━━━ */}
      <div className="proof-strip">
        <div className="container">
          <div className="proof-inner">
            <div className="proof-item">
              <strong>Tamil Nadu, India</strong>
              <span>Serving businesses across India</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <strong>No surprise invoices</strong>
              <span>Fixed-price, agreed before we start</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <strong>Works in Indian context</strong>
              <span>WhatsApp, UPI, GST, and more</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <strong>Full code handover</strong>
              <span>You own what we build, forever</span>
            </div>
          </div>
        </div>
      </div>

      {/* ━━━━━ BENTO GRID: CAPABILITIES ━━━━━ */}
      <section className="bento-section">
        <div className="container">
          <div style={{ marginBottom: "48px" }}>
            <span className="section-label">What we solve</span>
            <h2 className="section-title">Real problems for Indian businesses.</h2>
            <p className="section-subtitle">Most software is built for Western markets. We understand the Indian business context — GST compliance, WhatsApp-first customers, multi-branch operations, and teams that juggle ten things at once.</p>
          </div>

          <div className="bento-grid">

            {/* Wide: AI Workflows */}
            <div className="bento-card bento-card--wide bento-card--tall bento-card--dark">
              <span className="bento-card-icon">⬡</span>
              <span className="bento-card-label">AI & Automation</span>
              <h3 className="bento-card-title lg">Custom AI Agents & Automation</h3>
              <p className="bento-card-desc">
                Stop doing manually what a machine should handle. We build AI agents, WhatsApp bots, and workflow automation tailored to your team&apos;s actual daily processes.
              </p>
              <ul className="bento-card-list">
                <li>WhatsApp & voice-based AI agents</li>
                <li>GST, invoice & document automation</li>
                <li>Custom RAG systems on your data</li>
                <li>Fully deployed, fully yours</li>
              </ul>
              <Link href="/services#ai" className="bento-card-arrow">
                Learn more <span>→</span>
              </Link>
            </div>

            {/* Narrow: Since 2022 */}
            <div className="bento-card bento-card--narrow bento-card--stat">
              <span className="bento-card-label">Operating since</span>
              <div className="bento-card-stat-num">2022</div>
              <p className="bento-card-desc">Building solutions for Indian businesses, not selling generic packages.</p>
            </div>

            {/* Narrow: Fixed price */}
            <div className="bento-card bento-card--narrow bento-card--stat bento-card--accent">
              <span className="bento-card-label">Our promise</span>
              <div className="bento-card-stat-num">Fixed<br />price</div>
              <p className="bento-card-desc">Written scope, agreed cost, no surprises.</p>
            </div>

            {/* Row 2 */}
            {/* Third: Operations */}
            <div className="bento-card bento-card--third bento-card--ink">
              <span className="bento-card-icon">▦</span>
              <span className="bento-card-label">Operations</span>
              <h3 className="bento-card-title">Inventory & ERP Systems</h3>
              <p className="bento-card-desc">Multi-branch stock, GST billing, vendor management — built exactly for how your business runs, not a template you bend yourself around.</p>
              <Link href="/services#inventory" className="bento-card-arrow">
                See how <span>→</span>
              </Link>
            </div>

            {/* Third: Data & Insights */}
            <div className="bento-card bento-card--third">
              <span className="bento-card-icon">◈</span>
              <span className="bento-card-label">Data & Intelligence</span>
              <h3 className="bento-card-title">Business Intelligence</h3>
              <p className="bento-card-desc">Turn scattered data from Tally, Excel, and WhatsApp into one dashboard that tells you what&apos;s actually happening in your business.</p>
              <Link href="/services#data" className="bento-card-arrow">
                See how <span>→</span>
              </Link>
            </div>

            {/* Third: Growth */}
            <div className="bento-card bento-card--third">
              <span className="bento-card-icon">◎</span>
              <span className="bento-card-label">Digital Growth</span>
              <h3 className="bento-card-title">AI-Powered Marketing</h3>
              <p className="bento-card-desc">Programmatic SEO, automated content pipelines, and lead generation built to get your business found by customers in India who are looking for you.</p>
              <Link href="/services#marketing" className="bento-card-arrow">
                See how <span>→</span>
              </Link>
            </div>

            {/* Row 3: Full-width problem statement */}
            <div className="bento-card bento-card--full" style={{ gridRow: "span 1", minHeight: "160px", flexDirection: "row", alignItems: "center", gap: "48px" }}>
              <div style={{ flex: 1 }}>
                <span className="bento-card-label">Who we work with</span>
                <h3 className="bento-card-title" style={{ fontSize: "20px", maxWidth: "44ch" }}>
                  Indian businesses stuck with tools that were never built for them
                </h3>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  "Tracking stock in Excel while losing lakhs to errors",
                  "Following up on leads manually over WhatsApp for hours every day",
                  "Paying for 5 software tools that still don't talk to each other"
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <span style={{ color: "var(--color-accent)", fontWeight: 700, flexShrink: 0 }}>→</span>
                    <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ flexShrink: 0 }}>
                <Link href="/contact" className="btn btn-primary">Talk to us</Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ━━━━━ HOW WE WORK ━━━━━ */}
      <section className="section-dark">
        <div className="container">
          <div className="section-header-centered" style={{ marginBottom: "0" }}>
            <span className="section-label">The process</span>
            <h2 className="section-title on-dark">How a project works</h2>
            <p className="section-subtitle on-dark" style={{ marginLeft: "auto", marginRight: "auto" }}>
              We don&apos;t start work until we fully understand your situation. A real discovery call, not a 15-minute sales pitch followed by a generic proposal.
            </p>
          </div>
          <div className="process-grid">
            {[
              { n: "01", title: "First conversation", body: "We talk about your business and the actual problem causing you daily pain. No slides, no pitch. In Tamil or English. If we're not the right fit, we tell you here." },
              { n: "02", title: "Discovery and scoping", body: "We map your current process, understand your team's workflow, and define exactly what needs to be built. For complex AI projects, this is a paid engagement." },
              { n: "03", title: "Fixed-price proposal", body: "You get a written scope with a fixed price in rupees before we start. Agreed deliverables, clear timeline, and zero ambiguity." },
              { n: "04", title: "Build with check-ins", body: "We build in iterations with weekly updates. You see progress and give feedback before decisions are locked in. Full documentation and handover at delivery." },
            ].map(step => (
              <div key={step.n} className="process-step-card">
                <div className="process-step-num">Step {step.n}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━ TESTIMONIALS ━━━━━ */}
      <section className="section-surface">
        <div className="container">
          <div className="section-header-centered" style={{ marginBottom: "0" }}>
            <span className="section-label">Client results</span>
            <h2 className="section-title">What our clients say</h2>
            <p className="section-subtitle">Real feedback from businesses we have worked with.</p>
          </div>
          <div className="testimonials-grid">
            <div className="tcard">
              <p className="tcard-quote">
                "The AI system Bernacle built handles our entire quotation and follow-up process. What used to take my team 3 hours a day now happens automatically. We haven't missed a single lead since."
              </p>
              <div className="tcard-author">
                <div className="tcard-avatar">RK</div>
                <div>
                  <div className="tcard-name">Rajesh Kumar</div>
                  <div className="tcard-role">MD, Shree Engineering Works, Coimbatore</div>
                </div>
              </div>
            </div>
            <div className="tcard">
              <p className="tcard-quote">
                "Our WhatsApp chatbot handles 80% of guest enquiries now. My team only steps in for complex bookings. Bernacle understood exactly what a hospitality business in Tamil Nadu needs."
              </p>
              <div className="tcard-author">
                <div className="tcard-avatar">HK</div>
                <div>
                  <div className="tcard-name">Harish Kumar</div>
                  <div className="tcard-role">Operations Manager, Acceso Paradise</div>
                </div>
              </div>
            </div>
            <div className="tcard">
              <p className="tcard-quote">
                "We were tracking 2,000+ SKUs in Excel. Bernacle built us a custom inventory system with GST billing. It paid for itself within two months in time savings alone."
              </p>
              <div className="tcard-author">
                <div className="tcard-avatar">PS</div>
                <div>
                  <div className="tcard-name">Priya Subramanian</div>
                  <div className="tcard-role">Founder, Textile Wholesale Business, Erode</div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
            <Link href="/portfolio" className="btn btn-secondary">Read the full case studies</Link>
          </div>
        </div>
      </section>

      {/* ━━━━━ CTA BAND ━━━━━ */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Ready to stop doing this manually?</h2>
              <p>Start with a 30-minute call. We'll tell you honestly whether AI can solve your problem, and what it would actually take to build it.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-primary">Book a free call</Link>
              <Link href="/services" className="btn btn-ghost-light">Our services</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
