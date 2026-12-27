import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Annual Report",
  description:
    "Bloom Care Foundation Kenya's annual report — our impact, programs and financial stewardship, reported transparently under the PBO Act No. 18 of 2013.",
};

export default function AnnualReportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Transparency"
        title="Annual Report"
        lead="As a registered PBO under the PBO Act No. 18 of 2013, we transparently report our activities, outcomes and finances to our donors and community."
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
            Bloom Care Foundation Kenya publishes an annual report each year covering
            our programs, reach and financial stewardship. The report is available to
            every donor, partner and member of the public on request.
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
              What the report covers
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
              <li>Program reach: therapy sessions, children supported, counties served</li>
              <li>Caregiver training and sensory room installations completed</li>
              <li>Income, expenditure and audited financial statements</li>
              <li>Governance and board oversight for the reporting year</li>
            </ul>
          </div>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "1.5rem",
            }}
          >
            To request a copy of the latest annual report, contact us at{" "}
            <a
              href="mailto:info@bloomcarekenya.org"
              style={{ color: "var(--teal)", fontWeight: 600 }}
            >
              info@bloomcarekenya.org
            </a>{" "}
            and we will send it to you promptly.
          </p>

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
            Support our work
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Every shilling is reported, accounted for and put to work for children.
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
