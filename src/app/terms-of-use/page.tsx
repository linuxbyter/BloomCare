import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const termsContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      Terms of Use
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      Please read these terms carefully before using this website. By accessing or using this website, you accept and agree to be bound by these terms of use.
    </p>
    <ul style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      <li><strong>Acceptance of terms:</strong> By visiting this website, you accept these terms without limitation or qualification.</li>
      <li><strong>Intellectual property:</strong> All content included on this website, such as text, graphics, logos, button icons, images, and software, is the property of Bloom Care Foundation Kenya or its content suppliers and is protected by applicable intellectual property laws.</li>
      <li><strong>Restricted use:</strong> You are prohibited from posting or transmitting any unlawful, threatening, or copyrighted material.</li>
      <li><strong>Links to third-party websites:</strong> This website may contain links to third-party websites that are not owned or controlled by Bloom Care Foundation Kenya.</li>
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

export default function TermsOfUsePage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{termsContent}</div>
      <Footer />
    </main>
  );
}