import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const aboutContent = (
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
      About Bloom Care Foundation
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "1.5rem",
      }}
    >
      Bloom Care Foundation Kenya is a registered Public Benefit Organisation (PBO No. NGO-7WULB5J) dedicated to supporting children with autism, sensory processing disorders, developmental delays, and intellectual disabilities — and their families — across Kenya. We believe every child deserves the chance to bloom, regardless of their family's ability to pay.
    </p>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      We provide comprehensive therapy, caregiver training, sensory equipment, and nutritional support through five interconnected programs. Our commitment is absolute: no child is ever turned away for inability to pay.
    </p>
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
        href="/programs"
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
        See Our Programs
      </a>
    </div>
    <p
      style={{
        fontSize: "0.9375rem",
        color: "var(--gray-400)",
        lineHeight: 1.6,
      }}
    >
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013 · P.O. Box 328-00206, Kenya
    </p>
  </div>
);

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{aboutContent}</div>
      <Footer />
    </main>
  );
}