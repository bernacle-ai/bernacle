"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BernacleMark from "@/components/brand/BernacleMark";

const NAV_ITEMS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/services", label: "Services", index: "02" },
  { href: "/portfolio", label: "Work", index: "03" },
  { href: "/plans", label: "Process", index: "04" },
  { href: "/about", label: "About", index: "05" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        toggleRef.current?.focus();
      }
      wasOpenRef.current = false;
      document.body.style.overflow = "";
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";

    // Wait one animation frame so visibility: visible is active before focus.
    const focusFrame = requestAnimationFrame(() => {
      drawerFirstLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key === "Tab") {
        const drawerLinks = drawerRef.current
          ? Array.from(drawerRef.current.querySelectorAll<HTMLElement>("a[href]"))
          : [];
        const focusables: HTMLElement[] = [
          ...(toggleRef.current ? [toggleRef.current] : []),
          ...drawerLinks,
        ];
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !focusables.includes(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !focusables.includes(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="swiss-container site-header__inner">
        <Link
          href="/"
          className="site-header__brand"
          aria-label="BERNACLE — Home"
          onClick={() => setOpen(false)}
        >
          <BernacleMark variant="horizontal" size="sm" />
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`site-header__link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <Link
            href="/contact"
            className="site-header__cta"
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            Start a Project <span aria-hidden="true">→</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="site-header__toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="site-header__toggle-label">
              {open ? "Close" : "Menu"}
            </span>
            <span className={`site-header__toggle-icon${open ? " is-open" : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Overlay */}
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        className={`site-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="swiss-container site-drawer__inner">
          <nav aria-label="Mobile navigation" className="site-drawer__nav">
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  ref={idx === 0 ? drawerFirstLinkRef : undefined}
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  className={`site-drawer__link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="site-drawer__index">{item.index}</span>
                  <span>{item.label}</span>
                  <span className="site-drawer__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              );
            })}
            <Link
              href="/contact"
              tabIndex={open ? 0 : -1}
              className={`site-drawer__link${isActive("/contact") ? " is-active" : ""}`}
              aria-current={isActive("/contact") ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="site-drawer__index">06</span>
              <span>Start a Project</span>
              <span className="site-drawer__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </nav>

          <div className="site-drawer__meta">
            <span className="swiss-mono-meta">
              AI ENGINEERING &amp; TECHNOLOGY STUDIO
            </span>
            <span className="site-drawer__note">
              sales@bernacle.com · Coimbatore, Tamil Nadu, India
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
