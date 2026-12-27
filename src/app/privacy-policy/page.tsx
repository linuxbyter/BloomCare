import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const privacyContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      Privacy Policy
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      This privacy policy covers how Bloom Care Foundation Kenya collects, uses, discloses, and safeguards your information when you interact with our website and services.
    </p>
    <ul style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      <li><strong>Information we collect:</strong> Name, email, phone number, and donation details when you choose to support us.</li>
      <li><strong>How we use your information:</strong> To process donations, send receipts, communicate about our programs, and improve our services.</li>
      <li><strong>Data protection:</strong> All donor information is stored securely and not shared with third parties without consent.</li>
      <li><strong>Your rights:</strong> You may request access to, correction of, or deletion of your personal information at any time.</li>
    </ul>
    <div style={{ display: "flex", gap: 12, marginBottom: "1.5rem" }}>
      <a href="/donate" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Donate Now
      </a>
      <a href="/">Return Home</a>
    </div>
    <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013
    </p>
  </div>
);

export default function PrivacyPolicyPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{privacyContent}</div>
      <Footer />
    </main>
  );
}