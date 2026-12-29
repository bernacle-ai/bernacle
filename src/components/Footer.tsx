import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <span className="logo-text">Bernacle</span>
            <p>We build custom software and digital tools for businesses that need solutions built around how they actually work.</p>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/bernacle/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zm2-5a2 2 0 110 4 2 2 0 010-4z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/bernacle.ai/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services#websites">Custom Websites</Link></li>
              <li><Link href="/services#ai">AI Systems</Link></li>
              <li><Link href="/services#inventory">Inventory Tools</Link></li>
              <li><Link href="/services#marketing">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/plans">Plans</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:info@bernacle.com">info@bernacle.com</a></li>
              <li><a href="tel:+918300643821">+91 83006 43821</a></li>
              <li><span style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px" }}>Tamil Nadu, India</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Bernacle. All rights reserved.</p>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "13px" }}>Built in Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
