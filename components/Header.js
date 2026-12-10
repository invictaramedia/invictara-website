import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="site-header">
      <Link
        href="/"
        className="site-logo"
        style={{ display: "flex", alignItems: "center", gap: 10 }}
      >
        <Image src="/images/logo-icon.png" alt="" width={28} height={19} priority />
        INVICTARA
      </Link>
      <nav className="site-nav">
        <Link className="nav-link" href="/ekosistem#gaming-streaming">
          Gaming Streaming
        </Link>
        <Link className="nav-link" href="/ekosistem#interactive-games">
          Interactive Games
        </Link>
        <Link className="nav-link" href="/ekosistem#invicnity">
          Invicnity
        </Link>
        <Link className="nav-link" href="/tentang">
          Tentang
        </Link>
        <Link className="nav-link" href="/karir">
          Karir
        </Link>
      </nav>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <a
          href="https://os.invictara.id"
          target="_blank"
          rel="noopener"
          className="btn-outline-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 018 0v4" />
          </svg>
          Login OS
        </a>
        <Link href="/kontak" className="btn-cta">
          Hubungi Kami
        </Link>
      </div>
    </header>
  );
}
