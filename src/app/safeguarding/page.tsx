import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safeguarding",
  description:
    "Bloom Care Foundation Kenya's safeguarding commitment — strict protocols protecting the welfare of every child we work with.",
};

export default function SafeguardingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Child Protection"
        title="Our safeguarding commitment"
        lead="Bloom Care Foundation Kenya is committed to safeguarding and promoting the welfare of children. All staff, volunteers and partners share this commitment and follow strict safeguarding protocols."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "2rem",
            }}
          >
            The children we work with are among the most vulnerable in Kenya. Every
            decision we make places their safety first — from who we hire, to where
            therapy takes place, to how concerns are raised and investigated.
          </p>

          <div
            style={{
              background: "var(--gray-50)",
              border: "1px solid var(--gray-100)",
              borderLeft: "4px solid var(--teal)",
              borderRadius: "var(--radius)",
              padding: "1.5rem 1.75rem",
              marginBottom: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "1.25rem",
                color: "var(--navy)",
                marginBottom: "0.75rem",
              }}
            >
              Our safeguarding standards
            </h2>
            <ul
              style={{
                fontSize: "1rem",
                color: "var(--gray-400)",
                lineHeight: 1.9,
                listStyle: "disc",
                paddingLeft: "1.25rem",
              }}
            >
              <li>All staff undergo enhanced background checks before working with children</li>
              <li>A designated Safeguarding Officer oversees every program</li>
              <li>Clear, confidential procedures for reporting concerns or allegations</li>
              <li>Safe recruitment practices for all volunteers and workers</li>
              <li>Code of conduct aligned with Kenyan child protection laws</li>
            </ul>
          </div>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
            }}
          >
            If you have a concern about the safety of a child in any of our
            programs, contact our Safeguarding Officer immediately at{" "}
            <a
              href="mailto:info@bloomcarekenya.org"
              style={{ color: "var(--teal)", fontWeight: 600 }}
            >
              info@bloomcarekenya.org
            </a>
            . All reports are treated confidentially.
          </p>
        </div>
      </section>

      <section
        style={{
          background: "var(--navy)",
          padding: "4rem 0",
          textAlign: "center",
          borderTop: "3px solid var(--teal)",
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              color: "var(--white)",
              marginBottom: "0.75rem",
            }}
          >
            Safe children, supported families
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Help us keep every child in our care safe and thriving.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/donate" className="btn btn--primary">Donate Now</a>
            <a href="/contact" className="btn btn--ghost">Contact Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
