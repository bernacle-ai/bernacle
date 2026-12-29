import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Bernacle - Custom Digital Solutions Agency",
  description: "We're a small, focused team that builds custom software and digital tools for businesses that can't find what they need off the shelf.",
};

export default function About() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <p className="page-label">About us</p>
          <h1>A small team that builds what actually fits</h1>
          <p className="page-intro">
            We're not a large agency with a sales team and project managers in the middle. We're a focused group of engineers and designers who work directly with the businesses we build for.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-surface">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <h2>Why we started Bernacle</h2>
              <p>
                We saw too many businesses stuck with software that didn't fit how they actually worked. Off-the-shelf tools forced them to change their processes to suit the software, not the other way around.
              </p>
              <p>
                We started Bernacle on a single principle: every business is different, and the software it runs on should reflect that. We don't sell you a product and walk away. We build a solution for your specific situation, then make sure it works.
              </p>
              <p>
                That means more upfront conversation, more discovery, and a slower start than buying a SaaS subscription. But it also means you get something that actually solves your problem, rather than something you spend months trying to make work.
              </p>
            </div>
            <div className="about-principles-stack">
              {[
                { icon: "👂", title: "We listen before we propose", body: "Every project starts with a discovery session, not a quote. We need to understand your situation before we can suggest a solution." },
                { icon: "🔧", title: "Custom over convenient", body: "If a template or off-the-shelf tool genuinely solves your problem, we'll tell you that. We only build custom when custom is the right answer." },
                { icon: "📋", title: "We document everything", body: "We hand over code, documentation, and a walkthrough. You should be able to run and maintain what we build without depending on us." },
              ].map(p => (
                <div key={p.title} className="about-principle">
                  <div className="about-principle-icon">{p.icon}</div>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How an engagement works */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: "48px" }}>
            <span className="section-label">Our process</span>
            <h2 className="section-title">How an engagement works</h2>
            <p className="section-subtitle">From first contact to delivery. Here's the honest version of our process.</p>
          </div>
          <div className="engagement-steps">
            {[
              { n: 1, title: "First conversation (30 min)", body: "We talk about your business, the problem you're trying to solve, and what a good outcome looks like. No slides, no pitch. Just a conversation.", note: "If we don't think we're the right fit, we'll tell you that here, not after you've signed anything." },
              { n: 2, title: "Discovery and scoping (1 to 2 weeks)", body: "We go deeper into your operations, your team, and your constraints. For technical projects, this includes mapping your existing systems and data flows.", note: "For AI and automation projects, this phase is billed separately. For websites, it's included in the project fee." },
              { n: 3, title: "Written proposal", body: "We send a detailed scope document: what we'll build, how long it will take, what's out of scope, and the fixed price. You approve it before we start.", note: null },
              { n: 4, title: "Build with regular check-ins", body: "We build in iterations and check in with you regularly, not just at the end. You see progress and can give feedback before decisions are locked in.", note: null },
              { n: 5, title: "Delivery, training, and handover", body: "We walk you through everything we've built, answer questions, and hand over full documentation. Your team should be able to operate what we've built from day one.", note: null },
              { n: 6, title: "30 days of post-launch support", body: "We're available to fix bugs, answer questions, and help you get comfortable. After 30 days, you can continue on a support retainer or reach out ad-hoc.", note: null },
            ].map(step => (
              <div key={step.n} className="engagement-step">
                <div className="engagement-num">{step.n}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {step.note && <p className="engagement-note">{step.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-surface">
        <div className="container">
          <div style={{ marginBottom: "48px" }}>
            <span className="section-label">How we think</span>
            <h2 className="section-title">What we believe about this work</h2>
          </div>
          <div className="values-bento">
            {[
              { icon: "🎯", title: "The problem comes first", body: "We don't default to the most technically impressive solution. We default to the one that actually solves your problem, even if that's a simpler approach." },
              { icon: "🔍", title: "Honest scope conversations", body: "We'd rather tell you that your project needs more budget than you have than start work we can't finish properly. Honest scope setting upfront avoids problems later." },
              { icon: "🤝", title: "We work with you, not for you", body: "The best outcomes happen when clients are involved, not just waiting for deliverables. We treat every project as a collaboration, not a transaction." },
              { icon: "📈", title: "Build to last, not to impress", body: "A solution that runs reliably for three years is worth more than a flashy demo that breaks in production. We build for durability." },
              { icon: "📝", title: "Documentation is not optional", body: "If we hand you something and you can't maintain it yourself, we've only half-done the job. Documentation and handover training are part of every engagement." },
              { icon: "🚫", title: "No over-promising", body: "We won't tell you AI will solve all your problems, or that your site will rank first in a month. We tell you what's realistic, then work to achieve it." },
            ].map(v => (
              <div key={v.title} className="value-tile">
                <span className="value-tile-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where we're based */}
      <section className="section">
        <div className="container">
          <div className="about-story-wrap">
            <span className="section-label">Our background</span>
            <h2>Where we're based and who we work with</h2>
            <p>
              Bernacle is based in Tamil Nadu, India. We work with businesses across India, Southeast Asia, the Middle East, and the UK. Our clients range from solo founders building their first product to established businesses modernising their operations.
            </p>
            <p>
              We're a small team intentionally. That means the people you talk to during the initial conversation are the same people who build your project. No handoffs to a junior delivery team after you sign.
            </p>
            <p>
              We've been operating since 2022. We've built websites, AI chatbots, inventory tools, and marketing systems. Every project we've taken on has taught us something, about specific industries, about how businesses actually run, and about what makes a solution stick.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Ready to have a real conversation?</h2>
              <p>Tell us what you're dealing with. We'll tell you honestly if we can help.</p>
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
