import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const newsContent = (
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
      News & Impact Stories
    </h1>
    <p
      style={{
        fontSize: "1.125rem",
        color: "var(--gray-400)",
        lineHeight: 1.8,
        marginBottom: "2rem",
      }}
    >
      Stay updated with Bloom Care Foundation Kenya's latest news, success stories from the field, and impact reports. Together, we're building a Kenya where every child has the chance to bloom.
    </p>
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ padding: "1.5rem", background: "rgba(232, 160, 32, 0.05)", borderRadius: "var(--radius)", border: "1px solid var(--gold-100)" }}>
        <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--gold)", marginBottom: "0.5rem" }}>
          Recent Milestones
        </h3>
        <ul style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
          <li>2026: Registered as PBO under Act No. 18 of 2013</li>
          <li>2026: Launched five core programs serving children across Kenya</li>
          <li>Ongoing: Weekly therapy sessions for 40+ children</li>
        </ul>
      </div>
      <div style={{ padding: "1.5rem", background: "rgba(232, 160, 32, 0.05)", borderRadius: "var(--radius)", border: "1px solid var(--gold-100)" }}>
        <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--gold)", marginBottom: "0.5rem" }}>
          Success Stories
        </h3>
        <p style={{ fontSize: "1rem", color: "var(--gray-400)", lineHeight: 1.8 }}>
          "Before Bloom Care, my son couldn't hold a spoon. After 6 months of therapy, he feeds himself and started school. They gave us hope when we had none."
        </p>
      </div>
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
        Read More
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

export default function NewsPage() {
  return (
    <main style={{ paddingTop: "8rem" }}>
      <Nav />
      <div>{newsContent}</div>
      <Footer />
    </main>
  );
}