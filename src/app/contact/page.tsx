import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";

const contactContent = (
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
      Contact Us
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      Get in touch with Bloom Care Foundation Kenya to learn more about our programs, partner with us, or get support for a child in your care. We're here to help every step of the way.
    </p>
    <ContactForm />
    <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "2px solid var(--gold)" }}>
      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--navy)", marginBottom: "1.5rem" }}>
        Get in Touch
      </h3>
      <div style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
        <p>
          <strong>Postal Address:</strong> P.O. Box 328-00206, Kenya
        </p>
        <p>
          <strong>Physical Address:</strong> Mashuria House, Kajiado-North, Kenya
        </p>
        <p>
          <strong>Phone:</strong> +254 700 000 000
        </p>
        <p>
          <strong>Email:</strong> <a href="mailto:info@bloomcarekenya.org" style={{ color: "var(--gold)", textDecoration: "none" }}>info@bloomcarekenya.org</a>
        </p>
      </div>
    </div>
    <div style={{ marginTop: "2rem", display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
      <a
        href="mailto:info@bloomcarekenya.org"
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
        Email Us
      </a>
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
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{contactContent}</div>
      <Footer />
    </main>
  );
}