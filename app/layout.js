import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollRevealInit from "@/components/ScrollRevealInit";

export const metadata = {
  title: "Invictara — Tak Terkalahkan, Tak Tertandingi",
  description:
    "Invictara adalah ekosistem bisnis live entertainment di Surabaya: Live Streaming Agency, Interactive Gaming, dan Software Live Streaming (Invicnity).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        <ScrollRevealInit />
        <Header />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
