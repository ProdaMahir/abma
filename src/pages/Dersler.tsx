import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import { Link } from "react-router-dom";

const courses = [
  { name: "Piyano", description: "Her seviyeye uygun, akademik disiplinle piyano eğitimi.", link: "/dersler/piyano" },
  { name: "Keman", description: "Teknik ve sanatsal becerileri geliştiren keman dersleri.", link: "/dersler/keman" },
  { name: "Viyolonsel", description: "Viyolonselin derin tınısını keşfetmek isteyenler için.", link: "/dersler/viyolonsel" },
  { name: "Konservatuara Hazırlık", description: "Profesyonel eğitmenlerle konservatuar sınavlarına hazırlık.", link: "/dersler/konservatuara-hazirlik" },
  { name: "Şan", description: "Ses tekniği, diyafram ve yorumlama odaklı şan eğitimi.", link: "/dersler/san" },
  { name: "Solfej", description: "Müzik teorisi ve nota okuma becerilerini geliştiren eğitim.", link: "/dersler/solfej" },
  { name: "Gitar", description: "Klasik, akustik veya elektro gitar eğitimi.", link: "/dersler/gitar" },
  { name: "Ritim Atölyesi", description: "Müzikal zamanlama ve ritim duygusunu geliştiren atölye.", link: "/dersler/ritim-atolyesi" },
  { name: "Flüt", description: "Üflemeli çalgılara ilgi duyanlar için profesyonel eğitim.", link: "/dersler/flut" },
  { name: "Klarnet", description: "Klarnet teknikleri ve repertuvar çalışması.", link: "/dersler/klarnet" },
  { name: "Saksafon", description: "Saksafonun eşsiz dünyasına giriş.", link: "/dersler/saksafon" },
  { name: "Trombon", description: "Trombon eğitimi ve teknik geliştirme.", link: "/dersler/trombon" },
  { name: "Akordiyon", description: "Geleneksel ve modern akordiyon teknikleri.", link: "/dersler/akordiyon" },
  { name: "DJ Eğitimi", description: "Modern prodüksiyon ve DJ'lik teknikleri.", link: "/dersler/dj" },
];

export default function Dersler() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section className="relative -mt-20 flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
          alt="Derslerimiz"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-deep/70" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold">Müzik Akademisi</p>
          <h1 className="mt-6 text-3xl md:text-5xl lg:text-7xl text-primary-foreground">Derslerimiz</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const card = (
              <div
                key={course.name}
                className="group flex flex-col rounded-lg border border-border bg-background p-8 transition-all hover:border-gold hover:shadow-lg h-full"
              >
                <h3 className="mb-3 text-2xl font-bold text-primary group-hover:text-gold transition-colors">
                  {course.name}
                </h3>
                <p className="text-muted-foreground">{course.description}</p>
              </div>
            );

            return course.link ? (
              <Link to={course.link} key={course.name} className="cursor-pointer">
                {card}
              </Link>
            ) : (
              card
            );
          })}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
