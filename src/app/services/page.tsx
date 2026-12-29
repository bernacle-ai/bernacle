import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services - Bernacle",
  description: "Custom website development, AI systems, workflow automation, inventory management, and digital marketing. All built to fit your specific business needs.",
};

export default function Services() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <p className="page-label">What we build</p>
          <h1>Services designed around your problem, not our portfolio</h1>
          <p className="page-intro">
            We don't sell packages. We scope work based on what you actually need, whether that's a simple website or a complex AI-powered workflow system.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          {/* Custom Websites */}
          <div className="service-block" id="websites">
            <div className="service-block-layout">
              <div className="service-block-content">
                <span className="service-chip">Web Development</span>
                <h2>Custom Website Development</h2>
                <p className="service-lead">
                  A website built specifically for your business goals, not a template with your logo dropped in.
                </p>
                <p>
                  We design and develop from scratch. Every layout, every interaction, every line of copy is written to serve your specific audience and conversion goals. We don't reuse components from other client projects.
                </p>
                <ul className="service-checklist">
                  <li>Bespoke design system aligned with your brand</li>
                  <li>Fast-loading, mobile-first build (Core Web Vitals compliant)</li>
                  <li>SEO structure built in from day one, not bolted on later</li>
                  <li>CMS integration if you need to update content yourself</li>
                  <li>Handover with documentation so you're never dependent on us to make changes</li>
                </ul>
                <p className="service-note">
                  Typical engagement: 4 to 10 weeks, depending on scope. Includes discovery, design review, and 2 rounds of revision before launch.
                </p>
                <Link href="/contact" className="btn btn-primary">Talk to us about your site</Link>
              </div>
              <div className="service-block-aside">
                <div className="outcome-box">
                  <h4>What a good outcome looks like</h4>
                  <ul>
                    <li>Visitors can find what they need in under 10 seconds</li>
                    <li>Your site loads in under 2 seconds on mobile</li>
                    <li>Enquiry or conversion rate increases vs. previous site</li>
                    <li>You can update content without calling us</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* AI Systems */}
          <div className="service-block" id="ai">
            <div className="service-block-layout flip">
              <div className="service-block-content">
                <span className="service-chip">AI and Automation</span>
                <h2>AI Systems and Workflow Automation</h2>
                <p className="service-lead">
                  Automating the repetitive parts of your operation so your team can focus on work that actually needs a human.
                </p>
                <p>
                  We build tools that are trained on your data, connected to your existing systems, and designed around how your team actually works. This is not a generic chatbot or off-the-shelf automation tool. It's engineered for your specific process.
                </p>
                <ul className="service-checklist">
                  <li>Customer-facing chatbots trained on your products and FAQs</li>
                  <li>Internal workflow automation (approvals, data entry, reporting)</li>
                  <li>Integrations between tools that don't talk to each other</li>
                  <li>Document processing and extraction (invoices, contracts, forms)</li>
                  <li>Human-in-the-loop design: AI handles routine, your team handles exceptions</li>
                </ul>
                <p className="service-note">
                  We scope AI projects with a 2-week discovery first. We won't recommend an AI solution if a simpler one solves the problem.
                </p>
                <Link href="/contact" className="btn btn-primary">Discuss your automation needs</Link>
              </div>
              <div className="service-block-aside">
                <div className="outcome-box">
                  <h4>What a good outcome looks like</h4>
                  <ul>
                    <li>Routine tasks that took 2 to 3 hours now take minutes</li>
                    <li>Your team isn't re-entering the same data in multiple systems</li>
                    <li>Customer questions are answered consistently, even at 2am</li>
                    <li>You have a clear audit trail of what the automation did and why</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Inventory */}
          <div className="service-block" id="inventory">
            <div className="service-block-layout">
              <div className="service-block-content">
                <span className="service-chip">Operations</span>
                <h2>Custom Inventory and Operations Systems</h2>
                <p className="service-lead">
                  When off-the-shelf inventory software doesn't fit how your business actually runs.
                </p>
                <p>
                  We build inventory and operations tools that reflect your actual stock model, your supplier relationships, and your team's workflow. Not a generic template you have to work around. These are internal tools, not products, built specifically for how your business operates.
                </p>
                <ul className="service-checklist">
                  <li>Stock tracking that matches your specific product types and variants</li>
                  <li>AI-assisted demand forecasting based on your actual sales history</li>
                  <li>Supplier order management and lead time tracking</li>
                  <li>Low-stock alerts with configurable reorder logic</li>
                  <li>Dashboard with the metrics your team actually uses to make decisions</li>
                </ul>
                <p className="service-note">
                  Built as a web application your team accesses in the browser. No software to install, no per-seat licensing fees.
                </p>
                <Link href="/contact" className="btn btn-primary">Tell us about your inventory challenges</Link>
              </div>
              <div className="service-block-aside">
                <div className="outcome-box">
                  <h4>What a good outcome looks like</h4>
                  <ul>
                    <li>You know exactly what stock you have and where it is</li>
                    <li>Overstock and stockout situations reduce significantly</li>
                    <li>Your team spends less time on manual counts and spreadsheets</li>
                    <li>Ordering decisions are backed by data, not guesswork</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Marketing */}
          <div className="service-block" id="marketing">
            <div className="service-block-layout flip">
              <div className="service-block-content">
                <span className="service-chip">Digital Marketing</span>
                <h2>Digital Marketing and SEO</h2>
                <p className="service-lead">
                  Getting found by the right people, not just more traffic, but the kind that converts.
                </p>
                <p>
                  We build SEO strategies grounded in what your potential customers are actually searching for, and connect that to content and channels that reach them. We don't promise first-page rankings on day one. We build sustainable visibility.
                </p>
                <ul className="service-checklist">
                  <li>Technical SEO audit and remediation (site structure, speed, indexing)</li>
                  <li>Keyword strategy based on search intent, not just volume</li>
                  <li>Content strategy tied to your sales cycle</li>
                  <li>Social media setup and management (LinkedIn, Instagram)</li>
                  <li>Monthly reporting: what changed, why, and what we're doing about it</li>
                </ul>
                <p className="service-note">
                  Marketing engagements run on a minimum 3-month retainer. SEO takes time and we'll tell you what to expect and when.
                </p>
                <Link href="/contact" className="btn btn-primary">Discuss your marketing goals</Link>
              </div>
              <div className="service-block-aside">
                <div className="outcome-box">
                  <h4>What a good outcome looks like</h4>
                  <ul>
                    <li>Your site appears for searches your customers are actually making</li>
                    <li>Inbound enquiries increase over a 3 to 6 month period</li>
                    <li>You understand where your leads are coming from</li>
                    <li>Your social presence reflects your brand accurately and consistently</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Not sure which service you need?</h2>
              <p>Tell us the problem. We'll tell you what would actually help.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-primary">Book a free 30-min call</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
