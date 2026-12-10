import Link from "next/link";
import Image from "next/image";
import ContactBlock from "@/components/ContactBlock";

export const metadata = {
  title: "Invictara — Tak Terkalahkan, Tak Tertandingi",
};

export default function HomePage() {
  return (
    <>
      <section
        className="ivx-hero"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "100px 24px 70px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 0%, rgba(227,52,47,0.28), transparent 55%), radial-gradient(circle at 85% 15%, rgba(212,175,55,0.10), transparent 45%)",
            pointerEvents: "none",
          }}
        />
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: 0.05,
            pointerEvents: "none",
          }}
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 400 400"
          aria-hidden="true"
        >
          <defs>
            <pattern id="vpattern" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M10 5 L30 50 L50 5" fill="none" stroke="#E3342F" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#vpattern)" />
        </svg>

        <div
          className="ivx-intro"
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(212,175,55,0.55)",
            color: "var(--gold)",
            fontSize: 12,
            letterSpacing: 2.5,
            fontWeight: 600,
            padding: "8px 20px",
            borderRadius: 999,
            marginBottom: 36,
            animationDelay: "0.05s",
          }}
        >
          WE ARE THE BEST
        </div>
        <div
          className="ivx-intro"
          style={{ position: "relative", marginBottom: 20, animationDelay: "0.1s" }}
        >
          <Image src="/images/logo-icon.png" alt="" width={64} height={43} priority />
        </div>
        <h1
          className="ivx-intro"
          style={{
            position: "relative",
            fontFamily: "'Sixsound', 'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 112,
            lineHeight: 1,
            margin: "0 0 28px",
            letterSpacing: "1px",
            animationDelay: "0.14s",
          }}
        >
          INVICTARA
        </h1>
        <p
          className="ivx-intro"
          style={{
            position: "relative",
            fontSize: 25,
            color: "#E8E8E6",
            margin: "0 0 10px",
            fontWeight: 500,
            animationDelay: "0.22s",
          }}
        >
          Tak Terkalahkan, Tak Tertandingi
        </p>
        <p
          className="ivx-intro"
          style={{
            position: "relative",
            fontSize: 13,
            color: "var(--text-faintest)",
            letterSpacing: 2,
            textTransform: "uppercase",
            margin: "0 0 48px",
            animationDelay: "0.28s",
          }}
        >
          Undefeated Spirit, Unrivaled Power
        </p>
        <div
          className="ivx-intro"
          style={{
            position: "relative",
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: 72,
            animationDelay: "0.36s",
          }}
        >
          <Link href="/karir" className="btn-light">
            Gabung Jadi Host
          </Link>
          <Link href="/ekosistem" className="btn-outline">
            Jelajahi Ekosistem Kami
          </Link>
        </div>

        <div
          className="ivx-photo-grid ivx-intro"
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 16,
            width: "100%",
            maxWidth: 1040,
            animationDelay: "0.44s",
          }}
        >
          <div data-picture-slot="" className="ivx-photo-slot">
            Momen Live Studio
          </div>
          <div data-picture-slot="" className="ivx-photo-slot">
            Tim &amp; Host Invictara
          </div>
          <div data-picture-slot="" className="ivx-photo-slot">
            Behind The Scenes
          </div>
        </div>
      </section>

      <section
        id="tentang"
        className="ivx-tentang"
        style={{
          position: "relative",
          padding: "100px 24px 90px",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          background: "linear-gradient(180deg, rgba(227,52,47,0.05), transparent 60%)",
        }}
      >
        <div data-reveal className="ivx-reveal" style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              width: 48,
              height: 3,
              background: "var(--accent)",
              margin: "0 auto 24px",
              borderRadius: 2,
            }}
          />
          <p
            style={{
              fontSize: 13,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: "var(--gold)",
              fontWeight: 700,
              margin: "0 0 18px",
            }}
          >
            Value Based Company
          </p>
          <h2
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 48,
              margin: "0 0 28px",
              fontWeight: 800,
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}
          >
            Kami adalah <span style={{ color: "var(--accent)" }}>Value Giver</span>
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: "var(--text-muted)", margin: "0 0 16px" }}>
            Invictara lahir dari semangat <strong style={{ color: "var(--text)" }}>Invictus</strong> — tak
            terkalahkan — dan <strong style={{ color: "var(--text)" }}>Tara</strong>, dari ungkapan &ldquo;tiada
            tara&rdquo;. Tapi lebih dari itu, fokus kami bukan sekadar tumbuh — melainkan menjadi dampak nyata
            di setiap hal yang kami kerjakan.
          </p>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: "var(--text-muted)", margin: 0 }}>
            Identitas kami adalah menjadi sumber nilai — bagi talent yang kami kembangkan, tim yang kami
            bangun, dan industri live streaming yang kami jalani di Indonesia.
          </p>
        </div>

        <div
          data-reveal
          className="ivx-stats-grid ivx-reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 24,
            maxWidth: 760,
            margin: "56px auto 0",
            transitionDelay: "0.12s",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 34, fontWeight: 800, color: "var(--accent)" }}>
              [TAHUN BERDIRI]
            </div>
            <div style={{ fontSize: 13, color: "var(--text-faintest)", marginTop: 6 }}>Berdiri Sejak</div>
          </div>
          <div
            style={{
              textAlign: "center",
              borderLeft: "1px solid rgba(245,245,244,0.1)",
              borderRight: "1px solid rgba(245,245,244,0.1)",
            }}
          >
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 34, fontWeight: 800, color: "var(--accent)" }}>
              [TOTAL JAM TAYANG]
            </div>
            <div style={{ fontSize: 13, color: "var(--text-faintest)", marginTop: 6 }}>Total Jam Tayang</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 34, fontWeight: 800, color: "var(--accent)" }}>
              24/7
            </div>
            <div style={{ fontSize: 13, color: "var(--text-faintest)", marginTop: 6 }}>Dukungan Teknis</div>
          </div>
        </div>
      </section>

      <section
        id="ekosistem-wrap"
        style={{ padding: "100px 24px 120px", maxWidth: 1200, margin: "0 auto", width: "100%" }}
      >
        <div data-reveal className="ivx-reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <p
            style={{
              fontSize: 13,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              margin: "0 0 14px",
            }}
          >
            Ekosistem Bisnis
          </p>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: 40, margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>
            Tiga Pilar yang Kami Bangun
          </h2>
        </div>

        <div
          className="ivx-ekosistem-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 24 }}
        >
          <Link
            href="/ekosistem#gaming-streaming"
            data-reveal
            className="pillar-card ivx-reveal"
          >
            <div className="pillar-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="7" width="15" height="11" rx="2" />
                <path d="M17 10l5-3v10l-5-3" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: 20, margin: 0, fontWeight: 700, letterSpacing: "-0.2px", color: "var(--text)" }}>
              Live Streaming Agency
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-mutedmore)", margin: 0 }}>
              Mengembangkan talent/host TikTok Live profesional, dari perekrutan, training, hingga karier yang
              berkelanjutan.
            </p>
          </Link>

          <Link
            href="/ekosistem#interactive-games"
            data-reveal
            className="pillar-card ivx-reveal"
            style={{ transitionDelay: "0.1s" }}
          >
            <div className="pillar-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="6" width="20" height="12" rx="4" />
                <path d="M7 9v6M4 12h6" />
                <circle cx="16" cy="10.5" r="1" />
                <circle cx="18.5" cy="13" r="1" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: 20, margin: 0, fontWeight: 700, letterSpacing: "-0.2px", color: "var(--text)" }}>
              Interactive Gaming
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-mutedmore)", margin: 0 }}>
              Lini hiburan interaktif yang menghubungkan talent dengan audiensnya lewat pengalaman gaming yang
              seru dan engaging.
            </p>
          </Link>

          <Link
            href="/ekosistem#invicnity"
            data-reveal
            className="pillar-card ivx-reveal"
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="pillar-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E3342F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "Inter, sans-serif", fontSize: 20, margin: 0, fontWeight: 700, letterSpacing: "-0.2px", color: "var(--text)" }}>
              Software Live Streaming
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-mutedmore)", margin: 0 }}>
              Invicnity, teknologi buatan tim internal untuk membaca data live streaming secara real-time dan
              mendukung operasional yang efisien.
            </p>
          </Link>
        </div>
      </section>

      <section
        id="karir"
        data-reveal
        className="ivx-reveal"
        style={{
          position: "relative",
          padding: "100px 24px",
          textAlign: "center",
          background: "linear-gradient(180deg, rgba(227,52,47,0.10), transparent)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: 36, margin: "0 0 16px", fontWeight: 700, letterSpacing: "-0.5px" }}>
          Siap Jadi Bagian dari Invictara?
        </h2>
        <p style={{ fontSize: 16, color: "#B9B9B6", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.6 }}>
          Entah sebagai talent, mitra brand, atau partner bisnis — kami selalu terbuka untuk yang punya
          semangat yang sama: tak terkalahkan, tak tertandingi.
        </p>
        <Link href="/kontak" className="btn-cta btn-cta-lg">
          Hubungi Kami
        </Link>
      </section>

      <section id="kontak" style={{ padding: "90px 24px", maxWidth: 1040, margin: "0 auto", width: "100%" }}>
        <ContactBlock />
      </section>
    </>
  );
}
