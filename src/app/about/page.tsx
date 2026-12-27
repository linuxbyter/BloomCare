import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bloom Care Foundation Kenya is a registered Public Benefit Organisation supporting children with autism, sensory processing disorders and developmental delays — and their families — across Kenya.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Every child deserves the chance to bloom"
        lead="Bloom Care Foundation Kenya is a registered Public Benefit Organisation dedicated to children with autism, sensory processing disorders, developmental delays and intellectual disabilities — and their families — across Kenya."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "1.5rem",
            }}
          >
            We provide comprehensive therapy, caregiver training, sensory equipment
            and nutritional support through five interconnected programs. Our
            commitment is absolute: <strong style={{ color: "var(--navy)" }}>no child
            is ever turned away for inability to pay.</strong>
          </p>

          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "1.5rem",
              color: "var(--navy)",
              margin: "2.5rem 0 1rem",
            }}
          >
            Our promise to families
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "1.5rem",
            }}
          >
            Families carrying a diagnosis often face a double burden: the emotional
            weight of caring for a child with additional needs, and the practical
            cost of therapy that few Kenyan households can sustain. We remove the
            second burden entirely — through weekly therapy sessions, sensory
            equipment, caregiver training and nutritional support, delivered free of
            charge to the families who need it most.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "1.5rem",
              color: "var(--navy)",
              margin: "2.5rem 0 1rem",
            }}
          >
            Where we work
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginBottom: "1.5rem",
            }}
          >
            Our programs run across five operational counties in Kenya, working with
            schools, hospitals and community spaces to reach children where they
            already are — not just families who can afford to travel to a clinic.
          </p>

          <div
            style={{
              marginTop: "2.5rem",
              paddingTop: "1.5rem",
              borderTop: "2px solid var(--gold)",
              fontSize: "0.9375rem",
              color: "var(--gray-500)",
              lineHeight: 1.7,
            }}
          >
            Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013 · P.O. Box 328-00206, Kenya
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

function CTA() {
  return (
    <section
      style={{
        background: "var(--navy)",
        padding: "4rem 0",
        textAlign: "center",
        borderTop: "3px solid var(--teal)",
      }}
    >
      <div className="container">
        <h2
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
            color: "var(--white)",
            marginBottom: "0.75rem",
          }}
        >
          Help a child bloom
        </h2>
        <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
          Your generosity gives a Kenyan child therapy, equipment and hope.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/donate" className="btn btn--primary">Donate Now</a>
          <a href="/contact" className="btn btn--ghost">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
