import Link from "next/link";
import BernacleMark from "@/components/brand/BernacleMark";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="swiss-container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__logo" aria-label="BERNACLE — Home">
              <BernacleMark variant="horizontal" size="md" />
            </Link>
            <p className="site-footer__desc">
              AI engineering and technology studio turning fragmented data,
              complex documents, and repetitive workflows into reliable software
              systems.
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Index</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/portfolio">Work</Link>
              </li>
              <li>
                <Link href="/plans">Process</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Capabilities</h2>
            <ul>
              <li>
                <Link href="/services#ai">Applied AI &amp; Agents</Link>
              </li>
              <li>
                <Link href="/services#data">Data &amp; Knowledge</Link>
              </li>
              <li>
                <Link href="/services#inventory">Private AI &amp; Engineering</Link>
              </li>
              <li>
                <Link href="/services#websites">Digital Product &amp; Web</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Inquire</h2>
            <Link href="/contact" className="site-footer__cta">
              Start a Project <span aria-hidden="true">→</span>
            </Link>
            <p className="site-footer__pending">
              <a href="mailto:sales@bernacle.com">sales@bernacle.com</a>
              <br />
              Coimbatore, Tamil Nadu, India
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="swiss-mono-micro">
            © {new Date().getFullYear()} BERNACLE. All rights reserved.
          </p>
          <p className="swiss-mono-micro">AI Engineering &amp; Technology Studio</p>
        </div>
      </div>
    </footer>
  );
}
