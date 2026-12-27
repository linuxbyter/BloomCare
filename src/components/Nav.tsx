"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

// Subscribes to the scroll position without setState-in-effect
function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 50,
    () => false
  );

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        height: "5rem",
        background: scrolled ? "rgba(255, 255, 255, 0.92)" : "var(--navy)",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: "2px solid var(--gold)",
        transition: "background 0.35s ease, backdrop-filter 0.35s ease",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          height: "100%",
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          aria-label="Bloom Care Foundation Kenya — home"
          style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
        >
          <img
            src="/images/logo.jpg"
            alt=""
            width={40}
            height={40}
            className="brand-logo"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 4px 16px rgba(43, 174, 142, 0.4)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
              fontSize: "1.375rem",
              fontWeight: 700,
              color: "var(--gold)",
              letterSpacing: "0.01em",
              lineHeight: 1,
            }}
          >
            bloom<span style={{ color: "var(--white)" }}>care</span>
          </span>
        </Link>

        {/* Primary navigation — hidden on small screens, shown from lg up */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link${pathname === link.href ? " is-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: donate + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Link
            href="/donate"
            className="nav-donate"
            style={{
              padding: "12px 26px",
              fontSize: "0.875rem",
              fontWeight: 700,
              background: "var(--navy)",
              color: "var(--gold)",
              border: "2px solid var(--gold)",
              borderRadius: "var(--radius)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              whiteSpace: "nowrap",
              transition: "background 0.25s ease, color 0.25s ease",
            }}
          >
            Donate Now
          </Link>

          <button
            type="button"
            className="hamburger lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            style={{
              background: "var(--navy)",
              border: "2px solid var(--gold)",
              borderRadius: "var(--radius)",
              width: 48,
              height: 48,
              cursor: "pointer",
              padding: 0,
              color: "var(--gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.25s ease, color 0.25s ease",
            }}
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            aria-label="Mobile navigation"
            style={{
              position: "fixed",
              top: "5rem",
              left: 0,
              right: 0,
              background: "var(--navy)",
              borderBottom: "2px solid var(--gold)",
              overflow: "hidden",
              zIndex: 199,
            }}
          >
            <div
              className="container"
              style={{
                display: "flex",
                flexDirection: "column",
                paddingTop: "0.5rem",
                paddingBottom: "1rem",
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link${pathname === link.href ? " is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "0.9rem 0",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    fontSize: "0.9375rem",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
