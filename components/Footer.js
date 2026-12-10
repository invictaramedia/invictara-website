export default function Footer() {
  return (
    <footer className="site-footer">
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        <span>© 2026 Invictara. All rights reserved.</span>
        <a
          className="staff-link"
          href="https://os.invictara.id"
          target="_blank"
          rel="noopener"
          style={{
            color: "#6A6A67",
            fontSize: 12,
            borderLeft: "1px solid rgba(245,245,244,0.12)",
            paddingLeft: 18,
          }}
        >
          Login OS (Staff)
        </a>
      </div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <a
          className="footer-link"
          href="https://www.instagram.com/invictara.media/"
          target="_blank"
          rel="noopener"
        >
          Instagram
        </a>
        <a
          className="footer-link"
          href="https://www.tiktok.com/@invictara.media"
          target="_blank"
          rel="noopener"
        >
          TikTok
        </a>
        <a
          className="footer-link"
          href="https://www.linkedin.com/company/invictara-media-indonesia/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
