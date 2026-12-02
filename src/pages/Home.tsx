import heroPiano from "../assets/hero-piano.jpg";
import { Testimonials } from "../components/testimonials";
import { ContactSection } from "../components/contact-section";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const branches = [
  {
    title: "Klasik Bale",
    subtitle: "Zarafetin ve disiplinin temeli",
    path: "/dersler/bale",
    img: "/bale.jpg",
    span: "col-span-1 md:col-span-1 md:row-span-2",
  },
  {
    title: "Yetişkin Bale",
    subtitle: "Her yaşta bedeninizi ve ruhunuzu esnetin",
    path: "/dersler/yetiskin-bale",
    img: "/yetiskin-bale.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Müzik",
    subtitle: "Enstrüman ve vokal eğitimleri",
    path: "/dersler/piyano",
    img: "/muzik.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Modern Dans & K-Pop",
    subtitle: "Ritim ve enerjinin buluşma noktası",
    path: "/dersler/dans",
    img: "/dans.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Kurumsal Atölyeler",
    subtitle: "Sanatla güçlenen ekipler",
    path: "/dersler/kurumsal",
    img: "/kurumsal.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
];

const teachers = [
  { i: "HK", n: "Handan Karaman", r: "Keman & Piyano", b: "Marmara Üniversitesi Güzel Sanatlar mezunu, pedagojik formasyonlu uzman eğitmen.", path: "/egitmenler/handan-karaman", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop" },
  { i: "MA", n: "Mert Altın", r: "DJ & Müzik Prodüksiyon", b: "İstanbul ve Bodrum'un önde gelen mekanlarında resident DJ deneyimi.", path: "/egitmenler/mert-altin", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" },
  { i: "NO", n: "Nihan İnan Oral", r: "Şan & Vokal", b: "Nazım Hikmet Korosu Genel Direktörü, profesyonel opera sanatçısı.", path: "/egitmenler/nihan-inan-oral", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" },
  { i: "SK", n: "Süzan Kızıklıoğlu", r: "Şan & Ses Eğitimi", b: "İstanbul Devlet Operası sanatçısı, konservatuvar deneyimli uzman.", path: "/egitmenler/suzan-kiziklioglu", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop" },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <section
        id="anasayfa"
        className="relative -mt-20 flex min-h-[100svh] md:min-h-screen w-full flex-col justify-center overflow-hidden bg-navy-deep pt-20"
      >
        <img 
          src="/home-keman.jpg" 
          alt="Ana Sayfa Keman" 
          width={1536}
          height={1024}
          fetchPriority="high"
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-navy-deep/60 md:bg-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-navy-deep/70 via-transparent to-navy-deep md:bg-linear-to-t md:from-navy-deep/55 md:via-transparent md:to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-16 text-primary-foreground md:py-24">
          <p className="eyebrow">A.B. Müzik Akademisi · Sanatın Merkezi</p>
          <h1 className="mt-6 max-w-4xl text-4xl md:text-7xl lg:text-8xl leading-[1.06]">
            Müziğin <em className="text-gold">Akademik Yolculuğu</em>
            <br />
            Bizimle Başlıyor
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            Profesyonel eğitmen kadromuz, konservatuvara hazırlık disiplini ve kişiye özel enstrüman
            eğitimleriyle yeteneklerinizi sanata dönüştürüyoruz.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#iletisim"
              className="bg-gold px-9 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-navy-deep shadow-elegant transition-colors duration-300 hover:bg-gold-soft sm:w-auto"
            >
              Ön Görüşme Talebi
            </a>
            <a
              href="#iletisim"
              className="border border-primary-foreground/40 px-9 py-4 text-center text-sm uppercase tracking-[0.16em] transition-colors duration-300 hover:border-gold hover:text-gold sm:w-auto"
            >
              Dersler Hakkında Bilgi Al
            </a>
          </div>
        </div>
      </section>

      <section id="hakkimizda" className="mx-auto grid max-w-6xl gap-16 px-6 py-28 md:grid-cols-2">
        <div>
          <p className="eyebrow">Felsefemiz</p>
          <h2 className="mt-4 text-3xl md:text-5xl lg:text-7xl">Her nota, bir hikâyenin başlangıcıdır.</h2>
        </div>
        <div className="space-y-6 text-muted-foreground">
          <p>
            AB Müzik Akademisi, müziği akademik bir disiplin ve estetik bir değer olarak ele alır.
            Konservatuvar hazırlık süreçlerinden hobi amaçlı enstrüman eğitimine kadar, her yaş
            grubuna sanatsal bir vizyon katmayı amaçlıyoruz.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              ["20+", "Uzman eğitmen"],
              ["1000+", "Mezun öğrenci"],
              ["15", "Enstrüman"],
            ].map(([a, b]) => (
              <div key={b}>
                <div className="font-serif text-4xl text-primary">{a}</div>
                <div className="mt-1 text-xs uppercase tracking-widest">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANŞLARIMIZ BENTO GRID BÖLÜMÜ */}
      <section id="derslerimiz" className="bg-secondary/20 py-28 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <p className="eyebrow text-gold">Branşlarımız</p>
              <h2 className="mt-2 text-3xl md:text-5xl lg:text-6xl font-serif">
                Her tutkuya bir sahne. <span className="text-muted-foreground font-sans text-xl md:text-2xl font-normal block sm:inline mt-2 sm:mt-0 sm:ml-4">Klasik baleden K-Pop'a...</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
            {branches.map((branch, idx) => (
              <Link
                key={idx}
                to={branch.path}
                className={`group relative overflow-hidden rounded-2xl shadow-lg border border-border/50 block ${branch.span}`}
              >
                <img
                  src={branch.img}
                  alt={branch.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                  <div>
                    <h3 className="text-white font-serif text-2xl md:text-3xl group-hover:text-gold transition-colors">
                      {branch.title}
                    </h3>
                    <p className="text-white/90 text-sm mt-1 font-sans">
                      {branch.subtitle}
                    </p>
                  </div>
                  <div className="h-10 w-10 shrink-0 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 transition-all duration-300 group-hover:bg-gold group-hover:text-navy-deep group-hover:border-gold">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="egitmenlerimiz" className="mx-auto max-w-6xl px-6 py-28">
        <p className="eyebrow">Eğitmenlerimiz</p>
        <h2 className="mt-4 max-w-2xl text-3xl md:text-5xl lg:text-7xl">
          Sahne deneyimini pedagojiyle buluşturan bir ekip.
        </h2>
        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2">
          {teachers.map((t) => (
            <article key={t.n} className="flex gap-6 bg-background p-8 transition-colors hover:bg-secondary">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-gold/40 font-serif text-xl text-gold">
                {t.i}
              </span>
              <div>
                <h3 className="text-2xl">{t.n}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{t.r}</p>
                <p className="mt-3 text-sm text-muted-foreground">{t.b}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Testimonials />
      <ContactSection />
    </div>
  );
}
