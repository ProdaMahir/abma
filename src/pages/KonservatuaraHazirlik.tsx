import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function KonservatuaraHazirlik() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        <img 
          src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2070&auto=format&fit=crop" 
          alt="Konservatuara Hazırlık" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Konservatuara Hazırlık</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Akademik Müzik Eğitimi</h2>
        <p className="mb-6">
          Konservatuarlar ve eğitim fakültelerinin sınav komiteleri seçkin akademisyen ve sanatçı kurulundan oluşur. Sınavlar bu kurul tarafından titizlikle yapılır. Başarının anahtarı ise disiplinli bir çalışmadır.
        </p>
        <p className="mb-6">
          Konservatuara hazırlık eğitimi sınav yapısına uygun olarak iki ana bölümden oluşur: akademik teori ve enstrüman/şan performansı.
        </p>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Ders İçeriği</h3>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Solfej:</strong> Nota okuma, partisyon tanıma ve tonalite bilgisi.</li>
          <li><strong>Dikte:</strong> İşitilen notaları kurallara uygun şekilde yazma çalışmaları.</li>
          <li><strong>Deşifre:</strong> İlk defa görülen bir partisyonu sesli veya bona olarak okuma.</li>
          <li><strong>Duyum:</strong> Akorların, melodilerin ve ritim kalıplarının çözümlenmesi.</li>
          <li><strong>Teori:</strong> Majör, minör diziler, armonik yapılar ve müzikal formüller.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Performans Aşaması</h3>
        <p className="mb-4">
          Teori ve uygulama sınavından başarıyla geçen öğrenciler, ana branşlarında (Piyano, Keman, Şan, Gitar vb.) dinlenmeye hak kazanırlar. Bu aşamada adayların, seçtikleri enstrümanda iki ila üç klasik eseri teknik ve lirik yorumla kusursuz çalması beklenir.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
