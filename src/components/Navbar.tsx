"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="var(--color-accent)"/>
            <path d="M10 16L16 10L22 16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 10V22" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logo-text">Bernacle</span>
        </Link>

        <nav className={`nav-menu${open ? " active" : ""}`}>
          <Link href="/services" className="nav-link" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/portfolio" className="nav-link" onClick={() => setOpen(false)}>Portfolio</Link>
          <Link href="/blog"     className="nav-link" onClick={() => setOpen(false)}>Blog</Link>
          <Link href="/about"    className="nav-link" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact"  className="nav-link cta-button" onClick={() => setOpen(false)}>Get Started</Link>
        </nav>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(p => !p)}
        >
          <span className="bar" style={open ? { transform: "rotate(45deg) translate(5px,5px)" } : {}} />
          <span className="bar" style={open ? { opacity: 0 } : {}} />
          <span className="bar" style={open ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}} />
        </button>
      </div>
    </header>
  );
}
