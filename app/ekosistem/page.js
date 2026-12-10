import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Ekosistem Bisnis — Invictara",
};

const pillars = [
  {
    id: "gaming-streaming",
    title: "Live Streaming Agency",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="15" height="11" rx="2" />
        <path d="M17 10l5-3v10l-5-3" />
      </svg>
    ),
    body:
      "Kami mengembangkan talent live streaming TikTok dari nol: proses rekrutmen yang selektif, pelatihan intensif, hingga pendampingan karier berkelanjutan. Setiap host yang bergabung dengan Invictara dibekali bukan cuma skill tampil di depan kamera, tapi juga pola pikir untuk terus berkembang.",
    highlights: [
      "Proses training terstruktur",
      "Sistem insentif yang transparan",
      "Lingkungan kerja yang suportif",
    ],
  },
  {
    id: "interactive-games",
    title: "Interactive Gaming",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <path d="M7 9v6M4 12h6" />
        <circle cx="16" cy="10.5" r="1" />
        <circle cx="18.5" cy="13" r="1" />
      </svg>
    ),
    body:
      "Lini hiburan interaktif Invictara menghadirkan pengalaman gaming yang menghubungkan talent dengan audiensnya secara lebih dekat dan seru — membuka peluang baru di luar format live streaming konvensional.",
    highlights: ["[Detail produk/program spesifik — menyusul seiring lini ini semakin matang]"],
  },
  {
    id: "invicnity",
    title: "Software Live Streaming (Invicnity)",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      </svg>
    ),
    body:
      "Invicnity adalah teknologi buatan tim internal Invictara sendiri, dirancang untuk membaca data live streaming secara real-time — membantu tim operasional mengambil keputusan lebih cepat dan akurat, tanpa bergantung pada pencatatan manual.",
    highlights: ["[Detail produk — menyusul begitu Invicnity siap diposisikan sebagai produk, bukan hanya tool internal]"],
  },
];

export default function EkosistemPage() {
  return (
    <>
      <PageHero eyebrow="Ekosistem Bisnis" title="Tiga Pilar yang Kami Bangun" />

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px 120px", display: "flex", flexDirection: "column", gap: 64 }}>
        {pillars.map((p, i) => (
          <div
            key={p.id}
            id={p.id}
            data-reveal
            className="ivx-reveal"
            style={{ scrollMarginTop: 100, transitionDelay: `${i * 0.08}s` }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div className="pillar-icon" style={{ width: 56, height: 56 }}>
                {p.icon}
              </div>
              <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: 28, margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>
                {p.title}
              </h2>
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "var(--text-muted)", margin: "0 0 20px" }}>{p.body}</p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {p.highlights.map((h) => (
                <li key={h} style={{ fontSize: 15, color: "var(--text-mutedmore)", lineHeight: 1.6 }}>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
