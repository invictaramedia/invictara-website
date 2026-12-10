export default function ContactBlock({ withHeading = true }) {
  return (
    <div
      className="ivx-contact-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        gap: 48,
        alignItems: "start",
      }}
    >
      <div data-reveal className="ivx-reveal">
        {withHeading && (
          <>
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
              Hubungi Kami
            </p>
            <h2
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 34,
                margin: "0 0 20px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                lineHeight: 1.2,
              }}
            >
              Mau kolaborasi atau tanya soal Invictara?
            </h2>
          </>
        )}
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: "var(--text-mutedmore)",
            margin: "0 0 28px",
            maxWidth: 420,
          }}
        >
          Tim kami siap bantu jawab pertanyaan seputar partnership, media, maupun
          pendaftaran host baru.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <a
            href="https://wa.me/6285171133022"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--text)",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--accent)" aria-hidden="true">
              <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1120.2 12 8.2 8.2 0 0112 20.2z" />
            </svg>
            0851-7113-3022
          </a>
          <a
            href="mailto:connect@invictara.id"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--text)",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 6l10 7 10-7" />
            </svg>
            connect@invictara.id
          </a>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--text-mutedmore)",
              fontSize: 15,
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A6A6A3"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Jl. Aries No. 17, Ploso, Kec. Tambaksari, Surabaya, Jawa Timur 60133
          </div>
        </div>
      </div>

      <div
        data-reveal
        className="ivx-reveal"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          transitionDelay: "0.1s",
        }}
      >
        <a
          className="social-link"
          href="https://www.instagram.com/invictara.media/"
          target="_blank"
          rel="noopener"
          style={socialLinkStyle}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" />
          </svg>
          Instagram — @invictara.media
        </a>
        <a
          className="social-link"
          href="https://www.tiktok.com/@invictara.media"
          target="_blank"
          rel="noopener"
          style={socialLinkStyle}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16 3c.5 2.3 2 3.8 4.3 4v3c-1.6.1-3-.4-4.3-1.3v6.9A6.4 6.4 0 1110 9.1v3.2a3.1 3.1 0 102.1 2.9V3h3.9z" />
          </svg>
          TikTok — @invictara.media
        </a>
        <a
          className="social-link"
          href="https://www.linkedin.com/company/invictara-media-indonesia/"
          target="_blank"
          rel="noopener"
          style={socialLinkStyle}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3V9zm7 0h3.6v1.7h.05c.5-.9 1.8-1.9 3.6-1.9 3.9 0 4.65 2.5 4.65 5.8V21h-4v-5.7c0-1.4-.03-3.1-1.9-3.1-1.9 0-2.2 1.5-2.2 3V21H10V9z" />
          </svg>
          LinkedIn — Invictara Media Indonesia
        </a>
      </div>
    </div>
  );
}

const socialLinkStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  border: "1px solid rgba(245,245,244,0.12)",
  borderRadius: 8,
  padding: "14px 18px",
  color: "var(--text-muted)",
  fontSize: 14,
  fontWeight: 600,
};
