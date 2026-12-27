"use client";

import Link from "next/link";

export default function Hero() {
  // Pre-set KES donation amounts (matching donations page)
  const presetAmounts = [500, 1000, 2500, 5000];

  return (
    <section
      style={{
        background: "linear-gradient(180deg, #1B2D6B 0%, #2BAE8E 100%)",
        position: "relative",
        overflow: "hidden",
        padding: "8rem 2rem 6rem",
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "2rem",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Creative wave/fluid shape at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "40%",
            background: "url('/images/logo.jpg') no-repeat center/cover",
            borderRadius: "min(60%, 400px) min(60%, 400px) 0 0",
            opacity: 0.05,
          }}
        />
        {/* Gold accent circle */}
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "var(--gold)",
            opacity: 0.08,
            top: -100,
            right: -100,
            transform: "translate(50%, -50%)",
          }}
        />
        {/* Rose accent circle */}
        <div
          style={{
            position: "absolute",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "var(--rose)",
            opacity: 0.05,
            bottom: -50,
            left: -50,
            transform: "translate(50%, 50%)",
          }}
        />

        {/* Text content with creative typography */}
        <div style={{ padding: "2rem 0" }}>
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: "1.5rem",
              textShadow: "0 2px 10px rgba(232, 160, 32, 0.5)",
            }}
          >
            Public Benefit Organisation · Kenya
          </p>
          <h1
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
              fontSize: "clamp(3rem, 8vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "var(--white)",
              marginBottom: "2rem",
              letterSpacing: "-0.03em",
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
            }}
          >
            Every child deserves the chance to bloom
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: 1.7,
              marginBottom: "2rem",
              maxWidth: 600,
            }}
          >
            We provide therapy, caregiver training and sensory equipment for children
            with autism and developmental conditions — and their families — across
            Kenya. No child is ever turned away for inability to pay. Your
            generosity gives them hope, support, and a chance to shine.
          </p>

          {/* Donation CTA - creative, no popup */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: "2rem" }}>
            {presetAmounts.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => window.location.href = `/donate?amount=${val}`}
                style={{
                  padding: "14px 28px",
                  borderRadius: "var(--radius)",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "2px solid var(--gold)",
                  background: "rgba(255, 255, 255, 0.2)",
                  color: "var(--gold)",
                  transition: "all 200ms ease",
                  whiteSpace: "nowrap",
                  backdropFilter: "blur(8px)",
                  minWidth: "130px",
                }}
              >
                KES {val.toLocaleString()}
              </button>
            ))}
          </div>

          {/* CTA buttons - navy gold combo */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              href="/donate"
              style={{
                padding: "16px 36px",
                borderRadius: "var(--radius)",
                fontSize: "1rem",
                fontWeight: 600,
                background: "var(--gold)",
                color: "var(--navy)",
                border: "none",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                transition: "all 0.3s ease",
                boxShadow: "0 8px 25px rgba(232, 160, 32, 0.5)",
              }}
            >
              Donate Now
            </Link>
            <Link
              href="/programs"
              style={{
                padding: "16px 36px",
                borderRadius: "var(--radius)",
                fontSize: "1rem",
                fontWeight: 600,
                background: "var(--white)",
                color: "var(--navy)",
                border: "2px solid var(--gold)",
                transition: "all 0.3s ease",
              }}
            >
              See Our Programs
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle navy gradient at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "8rem",
          background: "linear-gradient(transparent, var(--navy))",
        }}
      />
    </section>
  );
}