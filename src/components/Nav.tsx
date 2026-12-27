"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/annual-report", label: "Annual Report" },
  { href: "/constitution", label: "Constitution" },
  { href: "/news", label: "News" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/safeguarding", label: "Safeguarding" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: scrolled ? "rgba(255, 255, 255, 0.9)" : "var(--navy)",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: "2px solid var(--gold)",
        transition: "all 0.4s ease",
        height: "8rem",
        padding: "0 var(--pad-x)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100%",
          padding: "0 var(--pad-x)",
        }}
      >
        {/* Logo + Name - creative, gold accent */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Link
            href="/"
            style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}
          >
            <img
              src="/images/logo.jpg"
              alt="Bloom Care"
              width={44}
              height={44}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                boxShadow: "0 4px 20px rgba(43, 174, 142, 0.4)",
                transition: "transform 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "var(--gold)",
                letterSpacing: "0.02em",
              }}
            >
              bloom<span style={{ color: "var(--white)" }}>care</span>
            </span>
          </Link>
        </div>

        {/* Main Navigation - creative hover effects */}
        <nav
          className="hidden md:flex items-center gap-8"
          style={{ display: "flex", alignItems: "center" }}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "var(--gray-300)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                transition: "color 0.3s ease, letter-spacing 0.3s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--gold)";
                e.currentTarget.style.textShadow = "0 0 15px var(--gold)";
              }}
              onMouseLeave={(e) => {
                const isScrolled = window.scrollY > 50;
                e.currentTarget.style.color = isScrolled ? "var(--navy)" : "var(--gray-300)";
                e.currentTarget.style.textShadow = "none";
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Donate Button - prominent, gold on navy */}
        <div style={{ marginRight: "-2rem" }}>
          <Link
            href="/donate"
            style={{
              padding: "14px 32px",
              fontSize: "0.9375rem",
              fontWeight: 600,
              background: "var(--navy)",
              color: "var(--gold)",
              border: "2px solid var(--gold)",
              borderRadius: "var(--radius)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 20px rgba(232, 160, 32, 0.4)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile hamburger - gold accent */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          style={{
            background: "var(--navy)",
            border: "2px solid var(--gold)",
            borderRadius: "var(--radius)",
            width: "56px",
            height: "56px",
            cursor: "pointer",
            padding: 0,
            color: "var(--gold)",
          }}
        >
          <svg
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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
    </header>
  );
}