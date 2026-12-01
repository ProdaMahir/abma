import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import { Link } from "react-router-dom";

const instructors = [
  { name: "Arzu Asıl", specialty: "Piyano", path: "/egitmenler/arzu-asil" },
  { name: "Atilla Berberoğlu", specialty: "Perküsyon", path: "/egitmenler/atilla-berberoglu" },
  { name: "Handan Karaman", specialty: "Keman", path: "/egitmenler/handan-karaman" },
  { name: "Mert Altın", specialty: "DJ", path: "/egitmenler/mert-altin" },
  { name: "Musa Bakır", specialty: "Gitar", path: "/egitmenler/musa-bakir" },
  { name: "Nihan İnan Oral", specialty: "Şan", path: "/egitmenler/nihan-inan-oral" },
  { name: "Süzan Kızıklıoğlu", specialty: "Şan", path: "/egitmenler/suzan-kiziklioglu" },
  { name: "Yücel Ataç Güney", specialty: "Bateri", path: "/egitmenler/yucel-atac-guney" },
];

export default function Egitmenler() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section className="relative -mt-20 flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
          alt="Eğitmenlerimiz"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-deep/70" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold">Uzman Kadromuz</p>
          <h1 className="mt-6 text-3xl md:text-5xl lg:text-7xl text-primary-foreground">Eğitmenlerimiz</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {instructors.map((instructor) => {
            const initials = instructor.name
              .split(" ")
              .map((n) => n[0])
              .join("");

            const content = (
              <div className="group flex items-center gap-6 rounded-lg border border-border bg-background p-6 transition-all hover:bg-secondary/50 h-full">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-gold text-2xl font-bold text-gold">
                  {initials}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    {instructor.name}
                  </h3>
                  <p className="text-sm font-semibold uppercase tracking-widest text-gold mb-2">
                    {instructor.specialty}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Alanında uzman eğitmenimiz {instructor.name}, {instructor.specialty} branşında profesyonel eğitim vermektedir.
                  </p>
                </div>
              </div>
            );

            return instructor.path ? (
              <Link key={instructor.name} to={instructor.path} className="block h-full">
                {content}
              </Link>
            ) : (
              <div key={instructor.name} className="block h-full">
                {content}
              </div>
            );
          })}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
