---
name: agency-trust-ui
description: Use this skill whenever working on the agency's website UI — landing page, dashboard, forms, case studies, or any new section. Ensures the design reads as a serious, human-run software solutions agency rather than a generic AI-generated template. Trigger on any request to build, redesign, or add to the agency's frontend, including "make the UI good", "redesign hero", "add a section", "make it look trustworthy/professional/human", or any .html/.jsx/.tsx work under this project.
---

# Agency Trust UI Skill

Goal: every screen should make a prospective client feel "a real team of engineers built this and stands behind it," not "someone generated this with a prompt." Specificity, restraint, and visible human fingerprints build trust. Buzzwords, generic gradients, stock photography, and templated AI-startup layouts destroy it.

This skill applies to a software solutions agency that builds custom software and helps businesses improve efficiency (process automation, internal tools, integrations, workflow redesign). The site must read as **human-reviewed and delivered**, not auto-generated — even where AI is used internally as a tool.

Apply this skill to every page/component you touch. If a rule below conflicts with a one-off user instruction in chat, the user's explicit instruction wins — but flag the conflict.

---

## 1. Design Tokens (use these, don't invent new ones)

**Color**
```
--color-bg:        #FAFAF8   /* warm off-white, not pure white */
--color-surface:   #FFFFFF
--color-text:      #1C1E1B   /* near-black, slightly warm */
--color-muted:     #5B6058
--color-primary:   #1E3A34   /* deep ink-green — headings, nav, primary buttons */
--color-primary-hover: #162924
--color-accent:    #C4622B   /* burnt orange — CTAs, highlights, use sparingly */
--color-border:    #E2E0D8
--color-success:   #3A7D5C
--color-warning:   #B8862B
--color-error:     #B3413A
```
Never use purple/blue SaaS gradients, glassmorphism, or neon glow effects. No pure black (#000) or pure white (#FFF) as large fields — always the warm-tinted versions above. Avoid the generic "AI startup" look (dark mode + purple gradient + floating orbs).

**Typography**
- Headings: Sora or General Sans, weight 600–700
- Body: Inter, weight 400–500
- Scale: 14 / 16 / 18 / 24 / 32 / 48 / 64px — don't introduce sizes outside this scale
- Line height: 1.5 body, 1.15 headings
- Max line length for paragraphs: ~65-75 characters (`max-width: 65ch`)

**Spacing**
- 4px base unit. Use only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Section vertical padding: 96px desktop / 48px mobile minimum

**Radius & elevation**
- Cards/inputs: 8px radius
- Buttons: 6px radius
- Shadows: one subtle level only — `0 2px 8px rgba(28,30,27,0.08)`. Never stack multiple shadow layers.

---

## 2. Page structure (landing page)

Build/order sections exactly like this unless told otherwise:

1. **Nav** — logo left, 4-5 links max (e.g. Work, Services, Process, About, Contact), one filled CTA button right ("Talk to Us" / "Start a Project"). Sticky, becomes solid bg on scroll.
2. **Hero** — one concrete headline (what the agency builds + for whom, not "Revolutionizing Business with AI"), one supporting sentence, ONE primary CTA. Real photo of the team, workspace, or a client-facing product screenshot — never abstract "AI/tech" stock imagery. No secondary CTA competing for attention.
3. **Proof strip** — logos of real clients, or 3 hard numbers (projects shipped, years operating, industries served). If no real data exists yet, replace with founder/team credibility, not fabricated stats. Never invent numbers or client logos.
4. **Problem** — plain-language statement of the business pain point (manual processes, disconnected tools, slow ops). No jargon, no "leverage synergies."
5. **How we work** — 3-4 numbered steps of the actual engagement process (e.g. Discovery → Scope → Build → Ship & Support), icon + short label + one line. Emphasize human checkpoints (review calls, demos, code review) — this is what differentiates "human-reviewed" from "AI-generated."
6. **Services / product detail** — feature or service cards, one clear outcome per block (e.g. "Custom internal tools," "Workflow automation," "Legacy system integration"). Tie each to a business efficiency outcome, not a technology buzzword.
7. **Case study / testimonial** — real quote with name, role, company. Include a specific before/after metric if real. If unavailable, omit this section entirely rather than faking it.
8. **Team** — real photos, names, one-line role/background. This section is non-negotiable for a "human-reviewed" feel — an agency site with no visible humans reads as an AI-generated storefront.
9. **Final CTA** — restate the offer, one button, low-friction next step (e.g. "Book a 20-min call," not "Sign up now").
10. **Footer** — real address, phone, email, social/LinkedIn links, and legal links. A thin footer with no contact info reads as untrustworthy or fly-by-night.

---

## 3. Component rules

- **Buttons**: exactly two variants — primary (filled, `--color-primary` or `--color-accent`) and secondary (outline). Every button needs visible hover, focus-visible, and disabled states.
- **Forms**: every input has a visible label (not placeholder-only), inline validation with specific error text ("Enter a valid phone number," not "Invalid input"), and a clear loading state on submit. Contact/project-inquiry forms should ask for enough context (company, project type, budget range) to signal a real intake process, not a generic "message us" box.
- **Cards**: consistent padding (24px), consistent border or shadow — pick one, not both.
- **Images**: never use generic "AI/tech" stock photos (glowing circuits, floating holograms, robot hands). Use real or realistic photography of people, workspaces, and product UI. Fixed aspect ratios to prevent layout shift.
- **Icons**: one icon set only (e.g., Lucide). Don't mix icon styles.
- **"Human-reviewed" signals**: where relevant, surface small credibility details — a founder's name and photo on case studies, a "reviewed by [name]" note on technical write-ups, real dates on blog/case-study posts. These small touches are what separate the site from a templated AI-generated one; don't overdo them into gimmicks.

---

## 4. Copywriting rules (apply even when writing UI copy, not just code)

- Replace vague claims ("cutting-edge AI," "revolutionizing," "empowering," "next-gen") with specific ones ("custom inventory dashboard," "cut order-processing time by 40%," "integrated your CRM with your billing system").
- Every stat on the page must be real or explicitly marked as a projection/target. Never fabricate metrics, client counts, or logos.
- Microcopy on buttons should say the action, not "Learn More" everywhere — e.g. "Book a Call," "See Our Work," "Get a Quote."
- Avoid language that implies the software or the site itself was fully machine-generated ("AI-built," "auto-generated"). Frame the agency's use of AI (if mentioned at all) as a tool used by engineers, not a replacement for them — e.g. "our engineers use modern tooling to ship faster," not "AI builds your software."

---

## 5. Technical quality bar

- Mobile-first. Test at 375px width before desktop.
- No layout shift: images and embeds need explicit width/height or aspect-ratio CSS.
- Favicon, proper OG image (1200x630) that actually renders a real preview when the link is shared — verify this, don't assume.
- All interactive elements keyboard-navigable with visible focus rings.
- Lighthouse targets: Performance ≥85, Accessibility ≥95 on the built page.

---

## 6. Before marking any UI task done, self-check:

- [ ] Does any section use a fabricated stat, fake testimonial, fake client logo, or fake team member? → remove or flag to user.
- [ ] Any purple/blue gradient, neon glow, floating-orb/hologram imagery, or generic "AI startup" template look snuck in? → replace per token palette.
- [ ] Is there more than one primary CTA competing in the hero? → cut to one.
- [ ] Is there a visible team/human-credibility section? A site with zero human faces or names undercuts the "human-reviewed" goal.
- [ ] Does the footer have real contact info?
- [ ] Does copy avoid implying the product or site is fully AI-generated?
- [ ] Does it look OK at 375px width?

If any check fails, fix it before presenting the result to the user.