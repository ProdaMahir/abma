import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Testimonials } from "../components/testimonials";
import { ContactSection } from "../components/contact-section";
import { Link } from "react-router-dom";
interface HeroSlide {
  image: string;
  title: string;
  highlight: string;
  subtitle: string;
}

const heroSlides: HeroSlide[] = [
  {
    image: "/home-keman.jpg",
    title: "Müziğin Akademik Yolculuğu",
    highlight: "Kemanla Başlıyor",
    subtitle: "Zengin anlatım gücüyle yaylılar ve profesyonel eğitmen kadromuzla yeteneklerinizi sanata dönüştürüyoruz.",
  },
  {
    image: "/home-piyano.jpg",
    title: "Müziğin Akademik Yolculuğu",
    highlight: "Piyanoyla Şekilleniyor",
    subtitle: "Klasikten caza, sağlam teknik ve kişiye özel enstrüman eğitimleriyle sanatın merkezindesiniz.",
  },
  {
    image: "/home-vokal.jpg",
    title: "Müziğin Akademik Yolculuğu",
    highlight: "Vokalle Yükseliyor",
    subtitle: "Doğru nefes, vokal teknikleri ve sahne disipliniyle sesinizi profesyonel bir enstrümana dönüştürün.",
  },
];

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const allCourses = [
  {
    title: "Piyano",
    subtitle: "Klasikten caza, sağlam teknik",
    path: "/dersler/piyano",
    img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    title: "Keman",
    subtitle: "Zengin anlatım gücüyle yaylılar",
    path: "/dersler/keman",
    img: "/keman-galeri.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Viyolonsel",
    subtitle: "Derin ve büyüleyici tonlar",
    path: "/dersler/viyolonsel",
    img: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Konservatuvara Hazırlık",
    subtitle: "Akademik ve profesyonel disiplin",
    path: "/dersler/konservatuvar",
    img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-2",
  },
  {
    title: "Şan",
    subtitle: "Doğru nefes ve vokal teknikleri",
    path: "/dersler/san",
    img: "https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
  {
    title: "Solfej",
    subtitle: "Müzikal okuryazarlık ve kulak eğitimi",
    path: "/dersler/solfej",
    img: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Gitar",
    subtitle: "Klasik, akustik ve elektro",
    path: "/dersler/gitar",
    img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Ritim",
    subtitle: "Perküsyon ve vuruş disiplini",
    path: "/dersler/ritim",
    img: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Flüt",
    subtitle: "Nefeslilerin zarif sesi",
    path: "/dersler/flut",
    img: "/flut-banner.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Klarnet",
    subtitle: "Yumuşak ve koyu tınılar",
    path: "/dersler/klarnet",
    img: "/klarnet.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Saksafon",
    subtitle: "Caz ve blues ruhu",
    path: "/dersler/saksafon",
    img: "/saksafon.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Trombon",
    subtitle: "Bakır nefeslilerin gücü",
    path: "/dersler/trombon",
    img: "/trombon.jpg",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Akordiyon",
    subtitle: "Geleneksel ve modern ezgiler",
    path: "/dersler/akordiyon",
    img: "https://images.unsplash.com/photo-1563485572084-eb7405aa3b5a?q=80&w=800&auto=format&fit=crop",
    span: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "DJ Eğitimi",
    subtitle: "Modern prodüksiyon ve miks",
    path: "/dersler/dj",
    img: "/dj.jpg",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
];

const educators = [
  { i: "HK", n: "Handan Karaman", r: "Keman", b: "Marmara Üniversitesi Güzel Sanatlar mezunu, pedagojik formasyonlu uzman eğitmen.", path: "/egitmenler/handan-karaman" },
  { i: "MA", n: "Mert Altın", r: "DJ", b: "İstanbul ve Bodrum'un önde gelen mekanlarında resident DJ deneyimi.", path: "/egitmenler/mert-altin" },
  { i: "NO", n: "Nihan İnan Oral", r: "Şan", b: "Nazım Hikmet Korosu Genel Direktörü, profesyonel opera sanatçısı.", path: "/egitmenler/nihan-inan-oral" },
  { i: "SK", n: "Süzan Kızıklıoğlu", r: "Şan", b: "İstanbul Devlet Operası sanatçısı, konservatuvar deneyimli uzman.", path: "/egitmenler/suzan-kiziklioglu" },
  { i: "AA", n: "Arzu Asıl", r: "Piyano", b: "Konservatuvar mezunu, piyano eğitiminde pedagojik uzmanlık.", path: "/egitmenler/arzu-asil" },
  { i: "AB", n: "Atilla Berberoğlu", r: "Perküsyon", b: "Ritim ve perküsyon alanında sahne ve akademik eğitim tecrübesi.", path: "/egitmenler/atilla-berberoglu" },
  { i: "MB", n: "Musa Bakır", r: "Gitar", b: "Gitar teknikleri ve armoni alanında profesyonel yaklaşım.", path: "/egitmenler/musa-bakir" },
  { i: "YAG", n: "Yücel Ataç Güney", r: "Bateri", b: "Bateri ve perküsyon sanatçısı, modern ritim koçu.", path: "/egitmenler/yucel-atac-guney" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const currentSlideData = heroSlides[currentSlide] ?? heroSlides[0]!;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="bg-background text-foreground">
      <section
        id="anasayfa"
        className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-navy-deep"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={currentSlideData.image}
            alt="Hero Slider Görseli"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover z-0"
          />
        </AnimatePresence>

        {/* Siyah Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/40 z-10 pointer-events-none" />

        {/* İçerik (Z-20) */}
        <div className="relative z-20 mx-auto w-full max-w-5xl px-6 text-primary-foreground flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <p className="eyebrow text-gold">A.B. Müzik Akademisi · Sanatın Merkezi</p>
              <h1 className="mt-6 max-w-4xl text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1]">
                {currentSlideData.title}
                <br />
                <em className="text-gold font-normal italic">{currentSlideData.highlight}</em>
              </h1>
              <p className="mt-7 max-w-2xl mx-auto text-lg leading-snug text-primary-foreground/90 font-sans">
                {currentSlideData.subtitle}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center justify-center">
                <a
                  href="#iletisim"
                  className="bg-gold px-9 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-navy-deep shadow-elegant transition-colors duration-300 hover:bg-gold-soft sm:w-auto"
                >
                  Ön Görüşme Talebi
                </a>
                <a
                  href="#iletisim"
                  className="border border-primary-foreground/40 bg-black/20 backdrop-blur-sm px-9 py-4 text-center text-sm uppercase tracking-[0.16em] transition-colors duration-300 hover:border-gold hover:text-gold sm:w-auto"
                >
                  Dersler Hakkında Bilgi Al
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Kontrolleri / Göstergeler (Z-20) */}
        <div className="absolute bottom-10 left-6 right-6 z-20 mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 transition-all duration-300 rounded-full ${
                  currentSlide === idx ? "w-10 bg-gold" : "w-2 bg-white/50 hover:bg-white"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="h-10 w-10 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold hover:text-navy-deep hover:border-gold transition-all"
              aria-label="Önceki Slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSlide}
              className="h-10 w-10 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold hover:text-navy-deep hover:border-gold transition-all"
              aria-label="Sonraki Slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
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

      {/* DERSLERİMİZ BENTO GRID BÖLÜMÜ */}
      <section id="derslerimiz" className="bg-background py-28 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <p className="eyebrow text-gold">Derslerimiz</p>
              <h2 className="mt-2 text-3xl md:text-5xl lg:text-6xl font-serif">
                Size uygun enstrümanı seçin. <span className="text-muted-foreground font-sans text-xl md:text-2xl font-normal block sm:inline mt-2 sm:mt-0 sm:ml-4">Akademik disiplinle kişiye özel eğitim...</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
            {allCourses.map((course, idx) => (
              <Link
                key={idx}
                to={course.path}
                className={`group relative overflow-hidden rounded-2xl shadow-lg border border-border/50 block transition-transform duration-300 hover:scale-[1.02] ${course.span}`}
              >
                {course.title === "Viyolonsel" ? (
                  <>
                    <img
                      src="/chello.jpg"
                      alt="Viyolonsel"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 z-10" />
                  </>
                ) : (
                  <>
                    <img
                      src={course.img}
                      alt={course.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30" />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent z-10 pointer-events-none" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between z-20">
                  <div>
                    <h3 className="text-white font-serif text-2xl md:text-3xl group-hover:text-gold transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-white/90 text-sm mt-1 font-sans">
                      {course.subtitle}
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
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {educators.map((t) => (
            <Link key={t.n} to={t.path} className="group block h-full">
              <div className="flex items-center gap-6 rounded-lg border border-border bg-background p-6 transition-all hover:bg-secondary h-full">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-gold text-2xl font-bold text-gold font-serif">
                  {t.i}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary group-hover:text-gold transition-colors">{t.n}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold mb-2">{t.r}</p>
                  <p className="text-sm text-muted-foreground">{t.b}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Testimonials />
      <ContactSection />
    </div>
  );
}
