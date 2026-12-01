import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Solfej() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        <img 
          src="https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=2070&auto=format&fit=crop" 
          alt="Solfej ve Müzik Teorisi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Solfej</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Solfej ve Müzik Teorisi Eğitimi</h2>
        <p className="mb-6">
          Solfej, bir müzik eserinin notalarını okuyarak seslendirme yöntemidir. 11. yüzyılda Arezzolu Guido tarafından geliştirilen bu sistem, günümüzde dünya genelinde temel müzik eğitimi için en çok kullanılan yöntemdir.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Neler Öğrenilir?</h3>
        <p className="mb-4">
          Solfej derslerinde, müzikal bir altyapının oluşumu ve gelişimi için gerekli olan temel beceriler kazandırılır:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Nota Okuma:</strong> Anahtarlar, ses aralıkları ve nota değerleri.</li>
          <li><strong>Ritim Eğitimi:</strong> Müzikal zamanlama ve ritim duygusunun geliştirilmesi.</li>
          <li><strong>Kulak Eğitimi:</strong> İşitme, algılama, duyum çalışmaları ve deşifre.</li>
          <li><strong>Teori:</strong> Tonalite bilgisi, değiştirme işaretleri ve müzik formülleri.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Neden Önemlidir?</h3>
        <p className="mb-4">
          Solfej eğitimi, kişinin ritim duygusunu ve müzik kulağını geliştirerek sanatına büyük katkı sağlar. Bir enstrüman öğrenmek isteyenler için bu eğitimin alınması, teknik gelişimi hızlandırır ve müzikal bilginin kalıcı olmasını sağlar. Temel bilgilerin edinilmesi 2-4 ay gibi bir sürede gerçekleşmektedir.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
