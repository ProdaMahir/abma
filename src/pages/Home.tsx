import heroPiano from "../assets/hero-piano.jpg";
import { Testimonials } from "../components/testimonials";
import { ContactSection } from "../components/contact-section";
import { Link } from "react-router-dom";

const programs = [
  { n: "01", t: "Piyano", d: "Klasikten caza, sağlam teknik ve müzikal ifade.", path: "/dersler/piyano", img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop" },
  { n: "02", t: "Keman", d: "Zengin anlatım gücüyle yaylı ailesinin en tiz sesi.", path: "/dersler/keman", img: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?q=80&w=800&auto=format&fit=crop" },
  { n: "03", t: "Gitar", d: "Klasik, akustik ve elektro gitarda kişisel yol haritası.", path: "/dersler/gitar", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=800&auto=format&fit=crop" },
  { n: "04", t: "Trombon", d: "Bakır nefeslilerin gür ve dramatik sesi.", path: "/dersler/trombon", img: "https://images.unsplash.com/photo-1516280440502-65f536af50f6?q=80&w=800&auto=format&fit=crop" },
  { n: "05", t: "Klarnet", d: "Yumuşak ve koyu tınısıyla müzikal derinlik.", path: "/dersler/klarnet", img: "https://images.unsplash.com/photo-1595069906974-f9ae70c64eb7?q=80&w=800&auto=format&fit=crop" },
  { n: "06", t: "Saksafon", d: "Cazdan popa, saksafonun büyüleyici sesi.", path: "/dersler/saksafon", img: "https://images.unsplash.com/photo-1522881450255-70fff49af6f0?q=80&w=800&auto=format&fit=crop" },
  { n: "07", t: "DJ Eğitimi", d: "Modern prodüksiyon ve DJ'lik teknikleri.", path: "/dersler/dj", img: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=800&auto=format&fit=crop" },
];

const featuredGallery = [
  { title: "Piyano Çalışma Odası", img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1200&auto=format&fit=crop", cat: "Enstrüman" },
  { title: "Akademide Konser ve Dinleti", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop", cat: "Sahne" },
  { title: "Keman Eğitimi Pratiği", img: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?q=80&w=1200&auto=format&fit=crop", cat: "Yaylılar" },
  { title: "DJ ve Prodüksiyon Stüdyosu", img: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=1200&auto=format&fit=crop", cat: "Modern" },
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
        className="relative -mt-20 flex min-h-[60vh] md:min-h-[50vh] md:min-h-[60vh] md:min-h-[50vh] items-center overflow-hidden bg-navy-deep pt-20"
      >
        <img
          src={heroPiano}
          alt="Karanlık bir stüdyoda, altın rengi bir spot ışığının aydınlattığı kuyruklu piyano"
          width={1536}
          height={1024}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-navy-deep/60 md:bg-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-navy-deep/70 via-transparent to-navy-deep md:bg-linear-to-t md:from-navy-deep/55 md:via-transparent md:to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-16 text-primary-foreground md:py-24">
          <p className="eyebrow">A.B. Müzik Akademisi · Sanatın Merkezi</p>
          <h1 className="mt-6 max-w-3xl text-3xl md:text-5xl lg:text-7xl leading-[1.06]">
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

      {/* 1. GALERİ ÖNİZLEME */}
      <section className="bg-secondary/30 py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow text-gold">Atmosferimiz</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-serif">Akademimizden Kareler</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Müzik Stüdyosu", img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" },
              { title: "Piyano Tuşları", img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop" },
              { title: "Akustik Gitar", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop" },
              { title: "Keman Performansı", img: "https://images.unsplash.com/photo-1460036521480-a5bb373d5ce4?q=80&w=2070&auto=format&fit=crop" },
            ].map((item, idx) => (
              <div key={idx} className="overflow-hidden rounded-xl border border-border group relative h-72 shadow-md">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-primary-foreground font-serif text-lg">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="derslerimiz" className="bg-primary py-28 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Derslerimiz</p>
          <h2 className="mt-4 text-3xl md:text-5xl lg:text-7xl">Size uygun enstrümanı seçin.</h2>
          <div className="mt-16 grid gap-px bg-primary-foreground/10 md:grid-cols-3">
            {programs.map((p) => (
              <div key={p.n} className="group bg-primary p-10 transition-colors hover:bg-navy-deep">
                <span className="font-serif text-gold">{p.n}</span>
                <h3 className="mt-6 text-3xl group-hover:text-gold">{p.t}</h3>
                <p className="mt-3 text-sm text-primary-foreground/70">{p.d}</p>
              </div>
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
