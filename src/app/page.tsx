import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";

const team = [
  { initials: "AK", name: "Agnes Nyawira Kionga", role: "Chairperson", bg: "var(--navy)" },
  { initials: "AM", name: "Alice Njeri Mukiri", role: "Secretary", bg: "var(--teal)" },
  { initials: "JM", name: "Julia Wanjiru Mukundi", role: "Treasurer", bg: "var(--purple)" },
  { initials: "EK", name: "Everline Wangari Pius", role: "Director", bg: "var(--rose)" },
  { initials: "PM", name: "Peter Makau Musyoka", role: "Director", bg: "var(--gold)" },
  { initials: "SM", name: "Sospeter Mbugua Kimani", role: "Director", bg: "var(--green)" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Founding board */}
      <section className="section section--alt">
        <div className="container">
          <h2
            className="section-title"
            style={{ borderBottom: "1px solid var(--gray-100)", paddingBottom: "0.5rem" }}
          >
            Our Founding Board
          </h2>
          <p
            style={{
              fontSize: "0.875rem",
              color: "var(--gray-500)",
              lineHeight: 1.6,
              marginBottom: "1.5rem",
            }}
          >
            A committed team of Kenyan professionals constituted under the PBO Act
            No. 18 of 2013.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1rem",
            }}
            role="list"
          >
            {team.map((m) => (
              <div
                key={m.name}
                style={{
                  border: "1px solid var(--gray-100)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem 1rem",
                  textAlign: "center",
                  background: "var(--white)",
                  transition: "transform 200ms ease, box-shadow 200ms ease",
                }}
                role="listitem"
                className="board-card"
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
                <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--navy)" }}>
                  {m.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--teal)",
                    fontWeight: 600,
                    marginTop: 4,
                  }}
                >
                  {m.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <h2 className="section-title">Get in touch</h2>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--gray-500)",
              lineHeight: 1.75,
              marginBottom: "2rem",
            }}
          >
            Questions about our programs, or want to support a child in your care?
            Send us a message.
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
