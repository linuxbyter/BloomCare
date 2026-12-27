import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Bloom Care Foundation Kenya collects, uses, discloses and safeguards your information when you interact with our website and services.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lead="This policy covers how Bloom Care Foundation Kenya collects, uses, discloses and safeguards your information. We are committed to protecting your privacy and ensuring data security."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <Section title="Information we collect">
            <li>Name and contact information when you choose to support us</li>
            <li>Donation details for processing and receipt generation</li>
            <li>Communication preferences for updates and news</li>
          </Section>

          <Section title="How we use your information">
            <li>To process donations and generate tax-compliant receipts</li>
            <li>To communicate about our programs, events and impact stories</li>
            <li>To improve our services based on feedback and engagement</li>
          </Section>

          <Section title="Your rights & protection">
            <li>You may request access to, correction of, or deletion of your personal information</li>
            <li>All donor information is stored securely and never sold or traded</li>
            <li>We comply with Kenyan data protection regulations and PBO requirements</li>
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
            Questions about this policy? Email{" "}
            <a href="mailto:info@bloomcarekenya.org" style={{ color: "var(--teal)", fontWeight: 600 }}>
              info@bloomcarekenya.org
            </a>
            <br />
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
            Give with confidence
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Your data and your donation are handled with care.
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
      <ul
        style={{
          fontSize: "1rem",
          color: "var(--gray-400)",
          lineHeight: 1.9,
          listStyle: "disc",
          paddingLeft: "1.25rem",
        }}
      >
        {children}
      </ul>
    </div>
  );
}
