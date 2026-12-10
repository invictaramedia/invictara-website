export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section
      className="ivx-page-hero"
      style={{
        position: "relative",
        padding: "90px 24px 60px",
        textAlign: "center",
        overflow: "hidden",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 0%, rgba(227,52,47,0.22), transparent 55%)",
          pointerEvents: "none",
        }}
      />
      {eyebrow && (
        <p
          className="ivx-intro"
          style={{
            position: "relative",
            fontSize: 13,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: "var(--gold)",
            fontWeight: 700,
            margin: "0 0 18px",
          }}
        >
          {eyebrow}
        </p>
      )}
      <h1
        className="ivx-intro"
        style={{
          position: "relative",
          fontFamily: "Inter, sans-serif",
          fontSize: 56,
          margin: "0 0 20px",
          fontWeight: 800,
          letterSpacing: "-1px",
          lineHeight: 1.1,
          animationDelay: "0.08s",
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="ivx-intro"
          style={{
            position: "relative",
            fontSize: 17,
            lineHeight: 1.7,
            color: "var(--text-muted)",
            maxWidth: 640,
            margin: "0 auto",
            animationDelay: "0.16s",
          }}
        >
          {subtitle}
        </p>
      )}
    </section>
  );
}
