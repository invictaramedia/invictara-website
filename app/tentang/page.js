import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Tentang Kami — Invictara",
};

const coreValues = [
  {
    title: "Be The Best",
    desc: "Selalu mengejar standar tertinggi di setiap hal yang dikerjakan.",
  },
  {
    title: "Empower Each Other",
    desc: "Saling menguatkan, baik ke sesama tim internal maupun ke talent yang kami kembangkan.",
  },
  {
    title: "Self-Driven Growth",
    desc: "Pertumbuhan datang dari inisiatif dan dorongan diri sendiri, bukan sekadar menunggu arahan.",
  },
  {
    title: "True to Purpose",
    desc: "Setia pada tujuan awal, konsisten menjalankan apa yang sudah jadi komitmen.",
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Dari Mana Nama Invictara Berasal?"
        subtitle={
          <>
            Invictara adalah gabungan dua semangat: <strong style={{ color: "var(--text)" }}>Invictus</strong> —
            bahasa Latin untuk &ldquo;tak terkalahkan&rdquo; — dan{" "}
            <strong style={{ color: "var(--text)" }}>Tara</strong>, dari ungkapan Indonesia &ldquo;tiada
            tara&rdquo;, yang berarti tak tertandingi. Dua kata ini jadi fondasi cara kami bekerja: berjuang
            habis-habisan, dan tidak puas jadi biasa-biasa saja.
          </>
        }
      />

      <section style={{ maxWidth: 760, margin: "0 auto", padding: "80px 24px 0" }}>
        <div data-reveal className="ivx-reveal" style={{ marginBottom: 56 }}>
          <p style={eyebrowStyle}>Visi</p>
          <p style={bodyStyle}>[VISI INVICTARA — isi sesuai rumusan Visi final]</p>
        </div>
        <div data-reveal className="ivx-reveal" style={{ marginBottom: 72, transitionDelay: "0.08s" }}>
          <p style={eyebrowStyle}>Misi</p>
          <p style={bodyStyle}>[MISI INVICTARA — isi sesuai rumusan Misi final]</p>
        </div>
      </section>

      <section style={{ maxWidth: 1040, margin: "0 auto", padding: "0 24px 100px" }}>
        <div data-reveal className="ivx-reveal" style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ ...eyebrowStyle, color: "var(--accent)" }}>Core Value</p>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: 36, margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>
            B.E.S.T.
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 24,
          }}
        >
          {coreValues.map((v, i) => (
            <div
              key={v.title}
              data-reveal
              className="pillar-card ivx-reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: 18, margin: 0, fontWeight: 700, color: "var(--text)" }}>
                {v.title}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--text-mutedmore)", margin: 0 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        data-reveal
        className="ivx-reveal"
        style={{
          textAlign: "center",
          padding: "80px 24px 110px",
          borderTop: "1px solid var(--border)",
        }}
      >
        <p style={{ fontSize: 18, lineHeight: 1.8, color: "var(--text-muted)", maxWidth: 680, margin: "0 auto" }}>
          Invictara percaya bahwa siapa pun — tanpa batasan usia — bisa jadi bagian dari generasi yang membawa
          perubahan, selama punya semangat untuk terus bertumbuh.
        </p>
      </section>
    </>
  );
}

const eyebrowStyle = {
  fontSize: 13,
  letterSpacing: 2.5,
  textTransform: "uppercase",
  color: "var(--gold)",
  fontWeight: 700,
  margin: "0 0 14px",
};

const bodyStyle = {
  fontSize: 18,
  lineHeight: 1.8,
  color: "var(--text-muted)",
  margin: 0,
};
