import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for the Bloom Care Foundation Kenya website — please read carefully before using this site.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        lead="By accessing or using this website, you accept and agree to be bound by these terms. They apply to all visitors, users and others who access or use the site."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <Section title="Acceptance of terms">
            By visiting this website, you accept these terms without limitation or
            qualification. If you do not accept these terms, you must discontinue
            use of the website immediately.
          </Section>

          <Section title="Intellectual property">
            All content included on this website — text, graphics, logos, button
            icons, images and software — is the property of Bloom Care Foundation
            Kenya or its content suppliers and is protected by applicable
            intellectual property laws.
          </Section>

          <Section title="Links to third-party websites">
            This website may contain links to third-party websites that are not
            owned or controlled by Bloom Care Foundation Kenya. We have no control
            over the content, privacy policies or practices of any third-party
            websites or services.
          </Section>

          <Section title="Donations">
            Donations made through this website are processed by our payment
            partner. By donating, you agree to the payment terms presented at
            checkout. Donation amounts are stated in Kenyan Shillings (KES).
          </Section>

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
            Ready to help?
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Support children with developmental conditions across Kenya.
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <h2
        style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "1.375rem",
          color: "var(--navy)",
          marginBottom: "0.75rem",
        }}
      >
        {title}
      </h2>
      <p style={{ fontSize: "1.0625rem", color: "var(--gray-400)", lineHeight: 1.85 }}>
        {children}
      </p>
    </div>
  );
}
