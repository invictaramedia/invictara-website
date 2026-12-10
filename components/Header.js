import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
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
      <Link href="/kontak" className="btn-cta">
        Hubungi Kami
      </Link>
    </header>
  );
}
