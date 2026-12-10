import PageHero from "@/components/PageHero";
import ContactBlock from "@/components/ContactBlock";

export const metadata = {
  title: "Kontak — Invictara",
};

export default function KontakPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Mari Terhubung"
        subtitle="Punya pertanyaan, mau kerja sama, atau tertarik gabung jadi bagian dari Invictara? Kami siap ngobrol."
      />
      <section style={{ padding: "90px 24px", maxWidth: 1040, margin: "0 auto", width: "100%" }}>
        <ContactBlock withHeading={false} />
      </section>
    </>
  );
}
