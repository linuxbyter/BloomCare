import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bloom Care Foundation Kenya — learn about our programs, partner with us, or get support for a child in your care.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact us"
        lead="Learn more about our programs, partner with us, or get support for a child in your care. We're here to help every step of the way."
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Contact details */}
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.5rem",
                  color: "var(--navy)",
                  marginBottom: "1.25rem",
                }}
              >
                Reach the foundation
              </h2>
              <dl style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
                <Detail label="Postal Address">P.O. Box 328-00206, Kenya</Detail>
                <Detail label="Physical Address">Mashuria House, Kajiado-North, Kenya</Detail>
                <Detail label="Phone">
                  <a href="tel:+254707329013" style={{ color: "var(--teal)", fontWeight: 600 }}>
                    +254 707 329 013
                  </a>
                </Detail>
                <Detail label="Email">
                  <a
                    href="mailto:info@bloomcarekenya.org"
                    style={{ color: "var(--teal)", fontWeight: 600 }}
                  >
                    info@bloomcarekenya.org
                  </a>
                </Detail>
              </dl>

              <div
                style={{
                  marginTop: "2rem",
                  padding: "1.25rem 1.5rem",
                  background: "var(--gray-50)",
                  border: "1px solid var(--gray-100)",
                  borderLeft: "4px solid var(--gold)",
                  borderRadius: "var(--radius)",
                  fontSize: "0.9375rem",
                  color: "var(--gray-500)",
                  lineHeight: 1.7,
                }}
              >
                Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013 · A registered Public
                Benefit Organisation of Kenya.
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.5rem",
                  color: "var(--navy)",
                  marginBottom: "1.25rem",
                }}
              >
                Send a message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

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
            Prefer to give directly?
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Donations go straight to therapy, equipment and caregiver training.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/donate" className="btn btn--primary">Donate Now</a>
            <a href="/programs" className="btn btn--ghost">See Our Programs</a>
          </div>
        </div>
      </section>
    </>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <dt
        style={{
          fontSize: "0.6875rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--navy)",
        }}
      >
        {label}
      </dt>
      <dd style={{ margin: 0 }}>{children}</dd>
    </div>
  );
}
