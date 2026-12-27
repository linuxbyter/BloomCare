import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";

const contactContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      Contact Us
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "2rem" }}>
      Get in touch with Bloom Care Foundation Kenya to learn more about our programs, partner with us, or get support for a child in your care.
    </p>
    <ContactForm />
    <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid var(--gray-100)" }}>
      <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
        <strong>Postal Address:</strong> P.O. Box 328-00206, Kenya<br/>
        <strong>Physical Address:</strong> Mashuria House, Kajiado-North, Kenya<br/>
        <strong>Phone:</strong> +254 700 000 000<br/>
        <strong>Email:</strong> info@bloomcarekenya.org
      </p>
    </div>
    <div style={{ marginTop: "2rem", display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
      <a href="mailto:info@bloomcarekenya.org" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Send Email
      </a>
      <a href="/donate" className="btn btn--outline" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Donate Now
      </a>
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{contactContent}</div>
      <Footer />
    </main>
  );
}