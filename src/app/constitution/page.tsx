import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const constitutionContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      Constitution
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      Bloom Care Foundation Kenya is constituted under the PBO Act No. 18 of 2013 as a registered Non-Governmental Organisation. Our constitution governs our operations, governance structure, and commitment to transparency and accountability.
    </p>
    <ul style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      <li>Registered as an NGO under Kenyan law</li>
      <li>Governed by a founding board of Kenyan professionals</li>
      <li>Committed to serving children with developmental conditions regardless of ability to pay</li>
      <li>Operating under Ministry of Social Services guidelines</li>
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

export default function ConstitutionPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{constitutionContent}</div>
      <Footer />
    </main>
  );
}