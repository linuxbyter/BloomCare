import "./globals.css";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const team = [
  { initials: "AK", name: "Agnes Nyawira Kionga", role: "Chairperson", bg: "var(--navy)" },
  { initials: "AM", name: "Alice Njeri Mukiri", role: "Secretary", bg: "var(--teal)" },
  { initials: "JM", name: "Julia Wanjiru Mukundi", role: "Treasurer", bg: "var(--purple)" },
  { initials: "EK", name: "Everline Wangari Pius", role: "Director", bg: "var(--rose)" },
  { initials: "PM", name: "Peter Makau Musyoka", role: "Director", bg: "var(--gold)" },
];

export default function HomePage() {
  return (
    <main style={{ paddingTop: "64px" }}>
      <Hero />
      <Programs />
      <div style={{ padding: "2rem var(--pad-x)" }}>
        <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "1rem", borderBottom: "1px solid var(--gray-100)", paddingBottom: "0.5rem" }}>
          Our Founding Board
        </h2>
        <p style={{ fontSize: "0.875rem", color: "var(--gray-500)", lineHeight: 1.5, marginBottom: "1.5rem" }}>
          A committed team of Kenyan professionals constituted under the PBO Act No. 18 of 2013.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }} role="list">
          {team.map((m, i) => (
            <div
              key={m.name}
              style={{
                border: "1px solid var(--gray-100)",
                borderRadius: "var(--radius-lg)",
                padding: "1.75rem 1rem",
                textAlign: "center",
                background: "var(--white)",
              }}
              role="listitem"
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: m.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  color: "var(--white)",
                  margin: "0 auto 1rem",
                }}
              >
                {m.initials}
              </div>
              <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--navy)" }}>{m.name}</h4>
              <p style={{ fontSize: "0.8125rem", color: "var(--teal)", fontWeight: 600, marginTop: 4 }}>{m.role}</p>
            </div>
          ))}
        </div>
      </div>
      <Contact />
      <Footer />
    </main>
  );
}