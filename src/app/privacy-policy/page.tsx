import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const privacyContent = (
  <div style={{ padding: "3rem var(--pad-x)" }}>
    <h1
      style={{
        fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
        fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
        fontWeight: 700,
        color: "var(--navy)",
        marginBottom: "1.5rem",
        letterSpacing: "-0.03em",
      }}
    >
      Privacy Policy
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      This privacy policy covers how Bloom Care Foundation Kenya collects, uses, discloses, and safeguards your information when you interact with our website and services. We are committed to protecting your privacy and ensuring data security.
    </p>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>

        Information We Collect
      </h3>
      <ul>
        <li>Name and contact information when you choose to support us</li>
        <li>Donation details for processing and receipt generation</li>
        <li>Communication preferences for updates and news</li>
      </ul>
    </div>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        How We Use Your Information
      </h3>
      <ul>
        <li>To process donations and generate tax-compliant receipts</li>
        <li>To communicate about our programs, events, and impact stories</li>
        <li>To improve our services based on feedback and engagement</li>
      </ul>
    </div>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        Your Rights & Protection
      </h3>
      <ul>
        <li>You may request access to, correction of, or deletion of your personal information</li>
        <li>All donor information is stored securely and never sold or traded</li>
        <li>We comply with Kenyan data protection regulations and PBO requirements</li>
      </ul>
    </div>
    <div style={{ display: "flex", gap: 16, marginBottom: "2rem" }}>
      <a
        href="/donate"
        style={{
          padding: "14px 28px",
          fontSize: "1rem",
          fontWeight: 600,
          background: "var(--gold)",
          color: "var(--navy)",
          border: "none",
          borderRadius: "var(--radius)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 20px rgba(232, 160, 32, 0.4)",
        }}
      >
        Donate Now
      </a>
      <a
        href="/"
        style={{
          padding: "14px 28px",
          fontSize: "1rem",
          fontWeight: 600,
          background: "transparent",
          color: "var(--gold)",
          border: "2px solid var(--gold)",
          borderRadius: "var(--radius)",
          transition: "all 0.3s ease",
        }}
      >
        Back to Home
      </a>
    </div>
    <p
      style={{
        fontSize: "0.9375rem",
        color: "var(--gray-400)",
        lineHeight: 1.6,
      }}
    >
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013
    </p>
  </div>
);

export default function PrivacyPolicyPage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{privacyContent}</div>
      <Footer />
    </main>
  );
}