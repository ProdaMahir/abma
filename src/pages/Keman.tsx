import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Keman() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div 
        className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        
        {/* İçerik */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Keman</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Keman Eğitimi Hakkında</h2>
        <p className="mb-6">
          Keman, yayla çalınan telli bir çalgıdır ve 14. yüzyılda Kuzey İtalya'da ortaya çıkmıştır. Violin ailesinin en yüksek tondan çalan, en küçük üyesidir. Eşsiz ses rengiyle çok zengin bir anlatım gücüne sahiptir. Dört teli bulunur (sol, re, la, mi).
        </p>
        <p className="mb-6">
          Yaylı enstrümanların en tiz seslisi olan kemanı, her yaşta insanın öğrenmesi ve çalması mümkündür. Orkestralarda, solo ve eşlik görevlerinde yer alan keman, disiplinli bir çalışma süreci gerektirir.
        </p>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim Süreci</h3>
        <p className="mb-4">
          Keman çalmayı öğrenmek emek ister. Eğitim süreci şu temel aşamaları içerir:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Doğru yay tutuşu ve yay çekme teknikleri</li>
          <li>Temel müzik bilgisi ve nota eğitimi</li>
          <li>Arşe kullanımı ve reçine uygulamaları</li>
          <li>Bireysel performans ve orkestra eşlik çalışmaları</li>
        </ul>
      </section>

      <ContactSection />
    </div>
  );
}
