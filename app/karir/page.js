import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Karir — Gabung Jadi Host Invictara",
};

const whyUs = [
  "Pelatihan intensif dari Trainer berpengalaman",
  "Sistem insentif & bonus yang transparan",
  "Jenjang karier yang jelas (Training → Probasi → Normal)",
  "Lingkungan kerja yang suportif, bukan sekadar transaksional",
];

const whoWeWant = [
  "Percaya diri tampil di depan kamera",
  "Komunikatif dan punya energi positif",
  "Siap belajar dan berkembang",
  "Terbuka untuk segala usia — yang penting semangatnya",
];

export default function KarirPage() {
  return (
    <>
      <PageHero
        eyebrow="Karir"
        title="Siap Jadi Host Live Streaming Bersama Invictara?"
        subtitle="Live streaming bukan cuma soal nongol di kamera — ini soal membangun karier, menemukan panggungmu sendiri, dan tumbuh bareng tim yang benar-benar mendukungmu. Di Invictara, kamu nggak jalan sendirian: ada Trainer yang membimbing, sistem insentif yang jelas, dan komunitas host yang saling menguatkan."
      />

      <section
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "80px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 40,
        }}
      >
        <div data-reveal className="ivx-reveal">
          <h2 style={headingStyle}>Kenapa Gabung Invictara?</h2>
          <ul style={listStyle}>
            {whyUs.map((item) => (
              <li key={item} style={listItemStyle}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="ivx-reveal" style={{ transitionDelay: "0.1s" }}>
          <h2 style={headingStyle}>Siapa yang Kami Cari?</h2>
          <ul style={listStyle}>
            {whoWeWant.map((item) => (
              <li key={item} style={listItemStyle}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        data-reveal
        className="ivx-reveal"
        style={{
          textAlign: "center",
          padding: "80px 24px 110px",
          borderTop: "1px solid var(--border)",
          background: "linear-gradient(180deg, rgba(227,52,47,0.10), transparent)",
        }}
      >
        <p style={{ fontSize: 17, color: "var(--text-muted)", maxWidth: 560, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Tertarik? Kirim pesan &ldquo;INTERVIEW&rdquo; ke WhatsApp kami, dan tim rekrutmen akan segera
          menghubungimu.
        </p>
        <a href="https://wa.me/[NOMOR WHATSAPP REKRUTMEN]" className="btn-cta btn-cta-lg">
          Chat via WhatsApp
        </a>
      </section>
    </>
  );
}

const headingStyle = {
  fontFamily: "Inter, sans-serif",
  fontSize: 22,
  margin: "0 0 20px",
  fontWeight: 700,
  letterSpacing: "-0.3px",
};

const listStyle = {
  margin: 0,
  padding: 0,
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: 14,
};

const listItemStyle = {
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  fontSize: 15,
  lineHeight: 1.6,
  color: "var(--text-mutedmore)",
};
