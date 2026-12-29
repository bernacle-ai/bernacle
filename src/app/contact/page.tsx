"use client";

import { useState } from "react";
import Link from "next/link";

export default function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", company: "", type: "", budget: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.company.trim()) e.company = "Enter your company or business name.";
    if (!form.type) e.type = "Select a project type.";
    if (!form.message.trim() || form.message.length < 20) e.message = "Tell us a bit more, at least 20 characters.";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setDone(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
  };

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <p className="page-label">Get in touch</p>
          <h1>Let's talk about your project</h1>
          <p className="page-intro">
            We start every engagement with a conversation, not a quote. Tell us about your business and what you're trying to fix, and we'll tell you honestly whether we can help.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">

            {/* Sidebar */}
            <div className="contact-sidebar">
              <h2>What happens next</h2>
              <div className="whats-next">
                {[
                  { n: 1, t: "We read your message", b: "A real person on our team reviews every enquiry. No bots, no auto-sorting." },
                  { n: 2, t: "We respond within 1 business day", b: "We'll reply with questions, context, or a proposed time to talk, whichever is most useful." },
                  { n: 3, t: "Discovery call (30 min)", b: "We get on a call to understand your situation in full before we scope anything." },
                ].map(s => (
                  <div key={s.n} className="wn-step">
                    <div className="wn-num">{s.n}</div>
                    <div>
                      <h3>{s.t}</h3>
                      <p>{s.b}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="contact-direct-info">
                <h3>Prefer to reach us directly?</h3>
                <a href="mailto:info@bernacle.com" className="direct-link">
                  <span className="di">✉</span> info@bernacle.com
                </a>
                <a href="tel:+918300643821" className="direct-link">
                  <span className="di">☎</span> +91 83006 43821
                </a>
                <p className="direct-location">
                  <span className="di">📍</span> Tamil Nadu, India
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-card">
              {done ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h2>Message received</h2>
                  <p>
                    Thanks for reaching out. We've received your message and will reply to <strong>{form.email}</strong> within one business day.
                  </p>
                  <Link href="/" className="btn btn-secondary" style={{ marginTop: "24px" }}>
                    Back to Home
                  </Link>
                </div>
              ) : (
                <form className="cform" onSubmit={handleSubmit} noValidate>
                  <div className="frow">
                    <div className="fgroup">
                      <label htmlFor="name">Full name *</label>
                      <input id="name" name="name" type="text" placeholder="Jane Smith" value={form.name} onChange={handleChange} className={errors.name ? "ferr-input" : ""} autoComplete="name" />
                      {errors.name && <span className="ferr">{errors.name}</span>}
                    </div>
                    <div className="fgroup">
                      <label htmlFor="email">Work email *</label>
                      <input id="email" name="email" type="email" placeholder="jane@company.com" value={form.email} onChange={handleChange} className={errors.email ? "ferr-input" : ""} autoComplete="email" />
                      {errors.email && <span className="ferr">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="fgroup">
                    <label htmlFor="company">Company / Business name *</label>
                    <input id="company" name="company" type="text" placeholder="Acme Corp" value={form.company} onChange={handleChange} className={errors.company ? "ferr-input" : ""} autoComplete="organization" />
                    {errors.company && <span className="ferr">{errors.company}</span>}
                  </div>

                  <div className="frow">
                    <div className="fgroup">
                      <label htmlFor="type">Project type *</label>
                      <select id="type" name="type" value={form.type} onChange={handleChange} className={errors.type ? "ferr-input" : ""}>
                        <option value="">Select one...</option>
                        <option value="website">Custom Website</option>
                        <option value="ai">AI System / Chatbot</option>
                        <option value="automation">Workflow Automation</option>
                        <option value="inventory">Inventory Management</option>
                        <option value="marketing">Digital Marketing / SEO</option>
                        <option value="other">Something else</option>
                      </select>
                      {errors.type && <span className="ferr">{errors.type}</span>}
                    </div>
                    <div className="fgroup">
                      <label htmlFor="budget">Approximate budget</label>
                      <select id="budget" name="budget" value={form.budget} onChange={handleChange}>
                        <option value="">Prefer not to say</option>
                        <option value="under5k">Under $5,000</option>
                        <option value="5k-15k">$5,000 to $15,000</option>
                        <option value="15k-50k">$15,000 to $50,000</option>
                        <option value="over50k">Over $50,000</option>
                      </select>
                    </div>
                  </div>

                  <div className="fgroup">
                    <label htmlFor="message">What are you trying to solve? *</label>
                    <textarea id="message" name="message" rows={5} placeholder="Describe the business problem you're facing, your current process, and what a good outcome looks like for you." value={form.message} onChange={handleChange} className={errors.message ? "ferr-input" : ""} />
                    {errors.message && <span className="ferr">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-full">Send message</button>
                  <p className="form-note">We reply within 1 business day. No spam, ever.</p>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
