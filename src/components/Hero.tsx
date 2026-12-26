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
        overflow: "hidden",
      }}
    >
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "4rem 2rem",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        {/* Abstract background shapes */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "40px",
            overflow: "hidden",
          }}
        >
          {/* Gold sphere */}
          <div
            style={{
              position: "absolute",
              width: 400,
              height: 400,
              borderRadius: "var(--radius-lg)",
              background: "radial-gradient(circle at 30% 20%, #FCD34D 0%, transparent 50%)",
              top: -100,
              left: -100,
            }}
          />
          {/* Rose sphere */}
          <div
            style={{
              position: "absolute",
              width: 350,
              height: 350,
              borderRadius: "var(--radius-lg)",
              background: "radial-gradient(circle at 70% 70%, #FB7185 0%, transparent 50%)",
              bottom: -50,
              right: -50,
            }}
          />
          {/* Navy accent stripe */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 80,
              background: "linear-gradient(to top, var(--navy) 0%, transparent 50%)",
              opacity: 0.3,
            }}
          />
        </div>

        {/* Text content */}
        <div style={{ marginBottom: "3rem" }}>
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

        {/* "What Your Donation Does" mini-list */}
        <div
          style={{
            marginTop: "3rem",
            paddingTop: "2rem",
            borderTop: "1px solid var(--gray-100)",
            color: "var(--gray-500)",
            fontSize: "0.875rem",
            lineHeight: 1.7,
          }}
        >
          <div style={{ fontWeight: 600, color: "var(--navy)", marginBottom: "0.75rem" }}>
            What Your Donation Supports:
          </div>
          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "0.5rem" }}>
            <span style={{ flexShrink: 0 }}>
              ₦{presetAmounts[0].toLocaleString()} → 1 therapy session
            </span>
            <span style={{ flexShrink: 0 }}>
              ₦{presetAmounts[1].toLocaleString()} → Sensory equipment
            </span>
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <span style={{ flexShrink: 0 }}>
              ₦{presetAmounts[2].toLocaleString()} → Caregiver training
            </span>
            <span style={{ flexShrink: 0 }}>
              ₦{presetAmounts[3].toLocaleString()} → Full monthly support
            </span>
          </div>
        </div>
      </div>

      {/* Decorative abstract shapes outside container */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          borderRadius: "40px",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        {/* Floating teal circle */}
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "var(--radius-lg)",,
            background: "var(--teal)",
            opacity: 0.08,
            top: 50,
            left: 50,
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Gold circle */}
        <div
          style={{
            position: "absolute",
            width: 200,
            height: 200,
            borderRadius: "var(--radius-lg)",,
            background: "var(--gold)",
            opacity: 0.06,
            bottom: 50,
            right: 50,
            transform: "translate(50%, 50%)",
          }}
        />
      </div>
    </section>
  );
}
