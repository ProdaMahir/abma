import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/musabakir.jpg";

export default function MusaBakir() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-3xl md:text-5xl lg:text-7xl lg:text-7xl md:text-7xl font-serif text-white">Musa Bakır</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Musa Bakır" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:grid-cols-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              Müzik çalışmalarına özel elektrogitar dersleri alarak başlayan Musa Bakır, ilerleyen yıllarda Zeki Onaran’la Caz ve Klasik Batı Müziği Armonisi alanlarında çalıştı. 1998’de Akademi İstanbul Müzik Bölümü’ne girdi ve burada solfej, yardımcı piyano, armoni, müzik teorisi gibi pek çok alanda eğitim aldı.
            </p>
            <p>
              2002 yılında İTÜ MİAM’da başladığı müzik yüksek lisans eğitimini başarıyla tamamladı. Akademik çalışmaları yanı sıra birçok kurumda eğitmenlik görevinde bulundu. 2004 yılından itibaren Kocaeli Büyükşehir Belediye Konservatuarı’nda öğretim görevlisi olarak müzik teorisi, armoni ve solfej dersleri verdi.
            </p>
            <p>
              2009 yılında “Elektrogitar ve Sweep Picking” adlı metot kitabı yayınlanan Musa Bakır, aynı zamanda LCM Popular Music Theory Grade 8 sertifikasını üstün dereceyle elde etmiştir. Müzik dünyasının önemli isimleriyle rock/pop ensemble çalışmaları yürütmüştür.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
