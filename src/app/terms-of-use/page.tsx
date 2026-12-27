import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const termsContent = (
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
      Terms of Use
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      Please read these terms carefully before using this website. By accessing or using this website, you accept and agree to be bound by these terms of use. These terms apply to all visitors, users, and others who access or use the website.
    </p>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        Acceptance of Terms
      </h3>
      <p>
        By visiting this website, you accept these terms without limitation or qualification. If you do not accept these terms, you must discontinue use of the website immediately.
      </p>
    </div>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        Intellectual Property
      </h3>
      <p>
        All content included on this website, such as text, graphics, logos, button icons, images, and software, is the property of Bloom Care Foundation Kenya or its content suppliers and is protected by applicable intellectual property laws.
      </p>
    </div>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        Links to Third-Party Websites
      </h3>
      <p>
        This website may contain links to third-party websites that are not owned or controlled by Bloom Care Foundation Kenya. We have no control over the content, privacy policies, or practices of any third-party websites or services.
      </p>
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

export default function TermsOfUsePage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{termsContent}</div>
      <Footer />
    </main>
  );
}