import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Constitution",
  description:
    "The constitution and governance structure of Bloom Care Foundation Kenya, constituted under the PBO Act No. 18 of 2013.",
};

export default function ConstitutionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Governance"
        title="Constitution"
        lead="Bloom Care Foundation Kenya is constituted under the PBO Act No. 18 of 2013 as a registered Non-Governmental Organisation."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "1.5rem",
            }}
          >
            Our constitution governs our operations, governance structure and our
            commitment to transparency and accountability. It sets out how the
            foundation is led, how decisions are made and how we remain accountable
            to the children and families we serve.
          </p>

          <div
            style={{
              background: "var(--gray-50)",
              border: "1px solid var(--gray-100)",
              borderLeft: "4px solid var(--gold)",
              borderRadius: "var(--radius)",
              padding: "1.5rem 1.75rem",
              margin: "2rem 0",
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
              Key provisions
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
              <li>Registered as an NGO under Kenyan law (Reg. No. NGO-7WULB5J)</li>
              <li>Governed by a founding board of Kenyan professionals</li>
              <li>Committed to serving children with developmental conditions regardless of ability to pay</li>
              <li>Operating under Ministry of Social Services guidelines</li>
              <li>Bound by the PBO Act No. 18 of 2013 reporting and accountability requirements</li>
            </ul>
          </div>

          <div
            style={{
              marginTop: "2.5rem",
              paddingTop: "1.5rem",
              borderTop: "2px solid var(--gold)",
              fontSize: "0.9375rem",
              color: "var(--gray-500)",
              lineHeight: 1.7,
            }}
          >
            Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013
          </div>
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
            Questions about our governance?
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            We welcome scrutiny — get in touch with the foundation.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" className="btn btn--primary">Contact Us</a>
            <a href="/annual-report" className="btn btn--ghost">Annual Report</a>
          </div>
        </div>
      </section>
    </>
  );
}
