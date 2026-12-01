import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function San() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Yepyeni Vokal / Mikrofon Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=2070&auto=format&fit=crop" 
          alt="Şan ve Vokal Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Şan ve Vokal</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Şan ve Vokal Eğitimi</h2>
        <p className="mb-6">
          Şarkı söylemek, insan yaşamının en temel ve en keyifli ifade biçimlerinden biridir. Ses eğitimi sadece profesyonel bir şarkıcı olmak için değil, aynı zamanda sesi daha güzel ve etkili kullanmak isteyen herkes için gereklidir.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Neden Şan Eğitimi Almalısınız?</h3>
        <p className="mb-4">
          Ses eğitiminin sunduğu faydalar yalnızca müzik icrasıyla sınırlı değildir;
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Etkili Konuşma:</strong> Sesin doğru kullanılması, sosyal ve iş hayatında başarılı bir iletişim sağlar.</li>
          <li><strong>Duygu Aktarımı:</strong> Bilgi ve duygu birikiminizi, nüanslara uygun ve etkili bir sesle karşı tarafa iletmenizi sağlar.</li>
          <li><strong>Teknik Gelişim:</strong> İnsan sesini güzel ve duygulu kullanabilmek için doğru nefes teknikleri ve diyafram çalışmaları uygulanır.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim Süreci</h3>
        <p className="mb-4">
          Akademimizde uyguladığımız doğru yöntemlerle, her yaştan öğrencinin ses potansiyelini keşfetmesi ve geliştirmesi hedeflenir. Müzikal ifade yeteneğinizi en üst düzeye çıkarmak için özenli ve dikkatli bir çalışma süreci izliyoruz.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
