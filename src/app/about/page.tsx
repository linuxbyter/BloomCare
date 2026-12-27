import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const aboutContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      About Bloom Care Foundation
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      Bloom Care Foundation Kenya is a registered Public Benefit Organisation (PBO No. NGO-7WULB5J) dedicated to supporting children with autism, sensory processing, developmental delays, and intellectual disabilities and their families across Kenya.
    </p>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      We provide therapy, caregiver training, sensory equipment and nutritional support through five interconnected programs, ensuring no child is turned away for inability to pay.
    </p>
    <div style={{ display: "flex", gap: 12, marginBottom: "1.5rem" }}>
      <a href="/donate" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Donate Now
      </a>
      <a href="/programs" className="btn btn--outline" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        See Our Programs
      </a>
    </div>
    <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013 · P.O. Box 328-00206, Kenya
    </p>
  </div>
);

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{aboutContent}</div>
      <Footer />
    </main>
  );
}