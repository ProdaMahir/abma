import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

const instructors = [
  { name: "Arzu Asıl", specialty: "Piyano" },
  { name: "Atilla Berberoğlu", specialty: "Perküsyon" },
  { name: "Handan Karaman", specialty: "Keman" },
  { name: "Mert Altın", specialty: "DJ" },
  { name: "Musa Bakır", specialty: "Gitar" },
  { name: "Nihan İnan Oral", specialty: "Şan" },
  { name: "Süzan Kızlıkoğlu", specialty: "Şan" },
  { name: "Yücel Ataç Güney", specialty: "Bateri" },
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
          <h1 className="mt-6 text-5xl text-primary-foreground md:text-7xl">Eğitmenlerimiz</h1>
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
            return (
              <div
                key={instructor.name}
                className="group flex items-center gap-6 rounded-lg border border-border bg-background p-6 transition-all hover:bg-secondary/50"
              >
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
          })}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
