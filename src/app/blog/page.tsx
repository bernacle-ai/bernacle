import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Legacy BERNACLE blog archive withheld from search indexing pending content verification and redesign.",
  alternates: {
    canonical: "/blog",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function Blog() {
  return (
    <main>
      <section className="page-header" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <h1>Blog</h1>
          
          {/* Category Nav */}
          <div style={{ display: 'flex', gap: '24px', marginTop: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
            <Link href="/blog" style={{ color: 'var(--color-accent)', fontWeight: 600, borderBottom: '2px solid var(--color-accent)', paddingBottom: '4px' }}>All</Link>
            <Link href="#" style={{ color: 'var(--text-muted-dark)', fontWeight: 500 }}>Company</Link>
            <Link href="#" style={{ color: 'var(--text-muted-dark)', fontWeight: 500 }}>Product</Link>
            <Link href="#" style={{ color: 'var(--text-muted-dark)', fontWeight: 500 }}>Engineering</Link>
            <Link href="#" style={{ color: 'var(--text-muted-dark)', fontWeight: 500 }}>Community</Link>
            <Link href="#" style={{ color: 'var(--text-muted-dark)', fontWeight: 500 }}>Series</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          
          <div className="bento-grid" style={{ gridAutoRows: 'auto' }}>
            
            {/* Featured Post (Left) */}
            <div className="bento-card blog-card--featured" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'var(--bg-dark-2)', height: '280px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-light)' }}>
                {/* Placeholder Image Graphic */}
                <h2 style={{ fontSize: '48px', color: '#fff', textAlign: 'center', opacity: 0.8 }}>Bernacle <span style={{ color: 'var(--color-accent)' }}>x</span> Future</h2>
                <div style={{ position: 'absolute', top: '24px', left: '24px', background: '#fff', color: 'var(--text-primary)', padding: '4px 12px', fontSize: '12px', fontWeight: 600, borderRadius: '4px' }}>
                  <span style={{ color: 'var(--color-accent)', marginRight: '6px' }}>■</span> COMPANY
                </div>
              </div>
              <div style={{ padding: '32px' }}>
                <h3 className="bento-card-title lg" style={{ marginBottom: '16px' }}>ModCon 2026: Bernacle&apos;s Developer Conference</h3>
                <p className="bento-card-desc">June 17, 2026</p>
              </div>
            </div>

            {/* Side Post (Right) */}
            <div className="bento-card bento-card--third" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'var(--color-ink)', height: '280px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-light)' }}>
                <h2 style={{ fontSize: '32px', color: '#fff', opacity: 0.8 }}>v26.4</h2>
                <div style={{ position: 'absolute', top: '24px', left: '24px', background: '#fff', color: 'var(--text-primary)', padding: '4px 12px', fontSize: '12px', fontWeight: 600, borderRadius: '4px' }}>
                  <span style={{ color: '#F5A623', marginRight: '6px' }}>■</span> PRODUCT
                </div>
              </div>
              <div style={{ padding: '32px' }}>
                <h3 className="bento-card-title" style={{ marginBottom: '16px' }}>Announcing Core Update 26.4</h3>
                <p className="bento-card-desc">June 10, 2026</p>
              </div>
            </div>

            {/* Standard Post 1 */}
            <div className="bento-card bento-card--third" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '32px', flex: 1 }}>
                <div style={{ marginBottom: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  <span style={{ color: '#E83E8C', marginRight: '6px' }}>■</span> ENGINEERING
                </div>
                <h3 className="bento-card-title">How we scaled our inference engine</h3>
                <p className="bento-card-desc" style={{ marginTop: '16px' }}>May 28, 2026</p>
              </div>
            </div>

            {/* Standard Post 2 */}
            <div className="bento-card bento-card--third" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '32px', flex: 1 }}>
                <div style={{ marginBottom: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  <span style={{ color: '#00C4B6', marginRight: '6px' }}>■</span> COMMUNITY
                </div>
                <h3 className="bento-card-title">Join our new Discord Server</h3>
                <p className="bento-card-desc" style={{ marginTop: '16px' }}>May 15, 2026</p>
              </div>
            </div>
            
            {/* Standard Post 3 */}
            <div className="bento-card bento-card--third" style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '32px', flex: 1 }}>
                <div style={{ marginBottom: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--color-accent)', marginRight: '6px' }}>■</span> COMPANY
                </div>
                <h3 className="bento-card-title">Bernacle named a Top Workplace</h3>
                <p className="bento-card-desc" style={{ marginTop: '16px' }}>May 02, 2026</p>
              </div>
            </div>

          </div>
          
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div className="cta-band-text">
              <h2>Subscribe to our newsletter</h2>
              <p>Get the latest updates on product releases, engineering deep-dives, and company news.</p>
            </div>
            <div className="cta-band-actions blog-newsletter-wrap">
              <div className="blog-newsletter-form">
                <input
                  type="email"
                  aria-label="Email address"
                  placeholder="Enter your email"
                  className="blog-newsletter-input"
                />
                <button className="btn btn-primary">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
