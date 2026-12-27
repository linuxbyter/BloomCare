import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News",
  description:
    "News, milestones and impact stories from Bloom Care Foundation Kenya — therapy, caregiver training and sensory support for children across Kenya.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News & Stories"
        title="News & impact stories"
        lead="Stay updated with our latest milestones, success stories from the field and reports from the communities we serve."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div
            style={{
              background: "var(--gray-50)",
              border: "1px solid var(--gray-100)",
              borderLeft: "4px solid var(--teal)",
              borderRadius: "var(--radius)",
              padding: "1.5rem 1.75rem",
              marginBottom: "1.5rem",
            }}
          >
            <p
              style={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--teal)",
                marginBottom: "0.5rem",
              }}
            >
              Milestones
            </p>
            <ul
              style={{
                fontSize: "1rem",
                color: "var(--gray-400)",
                lineHeight: 1.9,
                listStyle: "disc",
                paddingLeft: "1.25rem",
              }}
            >
              <li>2026: Registered as a PBO under Act No. 18 of 2013</li>
              <li>2026: Launched five core programs serving children across Kenya</li>
              <li>Ongoing: Weekly therapy sessions for 40+ children</li>
            </ul>
          </div>

          <div
            style={{
              background: "var(--gray-50)",
              border: "1px solid var(--gray-100)",
              borderLeft: "4px solid var(--rose)",
              borderRadius: "var(--radius)",
              padding: "1.5rem 1.75rem",
              marginBottom: "1.5rem",
            }}
          >
            <p
              style={{
                fontSize: "0.6875rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--rose)",
                marginBottom: "0.5rem",
              }}
            >
              Success story
            </p>
            <p
              style={{
                fontSize: "1.0625rem",
                color: "var(--gray-400)",
                lineHeight: 1.85,
                fontStyle: "italic",
              }}
            >
              &ldquo;Before Bloom Care, my son couldn&rsquo;t hold a spoon. After six
              months of therapy, he feeds himself and started school. They gave us
              hope when we had none.&rdquo;
            </p>
          </div>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--gray-400)",
              lineHeight: 1.85,
              marginTop: "2rem",
            }}
          >
            For press enquiries or to share your own story, contact{" "}
            <a
              href="mailto:info@bloomcarekenya.org"
              style={{ color: "var(--teal)", fontWeight: 600 }}
            >
              info@bloomcarekenya.org
            </a>
            .
          </p>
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
            Be part of the next story
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: "2rem" }}>
            Your donation writes the next chapter for a child in Kenya.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/donate" className="btn btn--primary">Donate Now</a>
            <a href="/contact" className="btn btn--ghost">Contact Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
