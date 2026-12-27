import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const safeguardingContent = (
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
      Safeguarding Commitment
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      Bloom Care Foundation Kenya is committed to safeguarding and promoting the welfare of children. We ensure that all staff, volunteers, and partners share this commitment and follow strict safeguarding protocols.
    </p>
    <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--gold)", marginBottom: "1rem" }}>
        Our Safeguarding Standards
      </h3>
      <ul>
        <li>All staff undergo enhanced DBS-style background checks</li>
        <li>We have a designated Safeguarding Officer for all programs</li>
        <li>Clear procedures for reporting concerns or allegations</li>
        <li>Safe recruitment practices for all volunteers and workers</li>
        <li>Code of conduct aligned with Kenyan child protection laws</li>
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
        Support Our Work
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

export default function SafeguardingPage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{safeguardingContent}</div>
      <Footer />
    </main>
  );
}