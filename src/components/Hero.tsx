"use client";

import Link from "next/link";

export default function Hero() {
  // Pre-set KES donation amounts (matching donations page)
  const presetAmounts = [500, 1000, 2500, 5000];

  return (
    <section
      style={{
        background: "var(--white)",
        position: "relative",
      }}
    >
      <div
        className="container"
        style={{
          padding: "4rem 2rem",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--teal)",
            marginBottom: "1.25rem",
          }}
        >
          Public Benefit Organisation · Kenya
        </p>
        <h1
          style={{
            fontSize: "clamp(2.2rem, 4.5vw, 3.25rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            color: "var(--navy)",
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Every child deserves the chance to bloom
        </h1>
        <p
          style={{
            fontSize: "1.0625rem",
            color: "var(--gray-500)",
            lineHeight: 1.75,
            marginBottom: "2rem",
            maxWidth: 480,
          }}
        >
          We provide therapy, caregiver training and sensory equipment for
          children with autism and developmental conditions — and their
          families — across Kenya.
        </p>

        {/* Pre-set donation amounts in hero */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: "2rem" }}>
          {presetAmounts.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => alert(`Donating KES ${val.toLocaleString()} — thank you!`)}
              style={{
                padding: "12px 24px",
                borderRadius: "var(--radius)",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                border: "1.5px solid var(--gray-100)",
                background: "var(--white)",
                color: "var(--navy)",
                transition: "all 200ms ease",
                whiteSpace: "nowrap",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              KES {val.toLocaleString()}
            </button>
          ))}
        </div>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/donate" className="btn btn--primary">
            Donate Now
          </Link>
          <Link href="/programs" className="btn btn--outline">
            See Our Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
