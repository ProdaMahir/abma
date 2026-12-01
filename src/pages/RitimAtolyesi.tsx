import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function RitimAtolyesi() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        <img 
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2070&auto=format&fit=crop" 
          alt="Ritim Atölyesi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Ritim Atölyesi</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Ritim ve Perküsyon Eğitimi</h2>
        <p className="mb-6">
          Perküsyon ya da vurmalı çalgılar, müzikte ritim yapısını oluşturmak için kullanılan en temel araçlardır. İnsan sesinden sonra müzik tarihinin en eski enstrümanları arasında yer alan vurmalı çalgılar, ritmi belirlemenin yanı sıra melodik zenginlik sunar.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Neler Öğrenilir?</h3>
        <p className="mb-4">
          Atölye çalışmalarımızda farklı kültürlere ve yapılarına göre gruplandırılmış enstrümanları tanıyor ve icra ediyoruz:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Orkestra Perküsyonu:</strong> Timpani, Ksilofon, Vibrafon, Davul ve Ziller.</li>
          <li><strong>Etnik/Folklorik Perküsyon:</strong> Cajon, Djembe, Tabla ve Latin perküsyonları.</li>
          <li><strong>Modern/Yaygın Perküsyon:</strong> Bateri ve popüler müzik ekipmanları.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim Hedefleri</h3>
        <p className="mb-4">
          Atölye katılımcıları; ritim duygularını geliştirmeyi, müzikal zamanlamayı kavramayı ve topluluk içerisinde uyumlu çalma becerisi edinmeyi öğrenirler. Her yaş grubundan katılımcıya açık olan bu atölye, müziğin enerjisini keşfetmek için harika bir fırsattır.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
