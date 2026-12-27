import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const newsContent = (
  <div style={{ padding: "2rem var(--pad-x)" }}>
    <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem" }}>
      News & Stories
    </h1>
    <p style={{ fontSize: "1.0625rem", color: "var(--gray-500)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
      Stay updated with Bloom Care Foundation Kenya's latest news, success stories, and impact reports from the field.
    </p>
    <div style={{ marginBottom: "1.5rem" }}>
      <h3 style={{ fontSize: "1.0625rem", fontWeight: 600, color: "var(--navy)", marginBottom: "0.5rem" }}>
        Latest Milestones
      </h3>
      <ul style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
        <li>2026: Registered as PBO under Act No. 18 of 2013</li>
        <li>2026: Launched five core programs serving children across Kenya</li>
        <li>Ongoing: Therapy sessions and caregiver training programs</li>
      </ul>
    </div>
    <div style={{ display: "flex", gap: 12, marginBottom: "1.5rem" }}>
      <a href="/donate" className="btn btn--primary" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
        Support Our Work
      </a>
      <a href="/">Return Home</a>
    </div>
    <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5 }}>
      Reg. No. NGO-7WULB5J · PBO Act No. 18 of 2013
    </p>
  </div>
);

export default function NewsPage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Nav />
      <div>{newsContent}</div>
      <Footer />
    </main>
  );
}