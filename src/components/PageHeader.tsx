/**
 * Shared page banner used by every sub-page so the whole site
 * shares one visual language (matches /programs and /donate heroes).
 */
export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section
      style={{
        background: "var(--navy)",
        padding: "7.5rem 0 3.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(43,174,142,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(43,174,142,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />
      <div className="container" style={{ position: "relative" }}>
        <p
          style={{
            fontSize: "0.6875rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#7dffd6",
            marginBottom: "0.75rem",
          }}
        >
          {eyebrow}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
            color: "var(--white)",
            lineHeight: 1.15,
            marginBottom: lead ? "1rem" : 0,
            maxWidth: 720,
          }}
        >
          {title}
        </h1>
        {lead && (
          <p
            style={{
              fontSize: "0.9375rem",
              color: "rgba(255, 255, 255, 0.6)",
              lineHeight: 1.8,
              maxWidth: 640,
            }}
          >
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
