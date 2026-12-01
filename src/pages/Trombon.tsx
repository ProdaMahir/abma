import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "../components/contact-section";

export default function Trombon() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      {/* Hero Bölümü */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Kesin Çalışan Arka Plan Görseli (Trombon / Sahnede Müzisyen) */}
        <img 
          src="https://images.unsplash.com/photo-1785440945796-3acf10608cea?q=80&w=2070&auto=format&fit=crop" 
          alt="Trombon Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Trombon</h1>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-primary mb-6">Trombon Eğitimi Hakkında</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Trombon, üflemeli bakır nefesli çalgılar grubunun en dikkat çekici enstrümanlarından biridir. İtalyanca "büyük trompet" anlamına gelen trombon, boru uzunluğunu değiştiren "kulis" adı verilen sürgüsü sayesinde eşsiz bir ses aralığına sahiptir. 15. yüzyıldan günümüze uzanan derin bir müzik geleneğine sahip olan trombon, operalardan solo konserlere kadar geniş bir yelpazede yer alır.
        </p>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitim Süreci ve Teknikler</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Akademimizde trombon eğitimi, enstrümanın temel yapısının kavranması ve doğru nefes tekniklerinin uygulanması ile başlar. Çalışmalarımızda odaklandığımız noktalar:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
          <li>Fincan biçimli ağızlığa dudakların doğru yerleştirilmesi ve titreşim teknikleri.</li>
          <li>"Kulis" (sürgü) kullanımı ile entonasyon ve doğru nota geçişleri.</li>
          <li>Bakır nefesli çalgılar için diyafram destekli güç çalışmaları.</li>
          <li>Solo eserler ve orkestral partisyonların teknik yorumlanması.</li>
          <li>Trombonun tarihsel gelişimi ve müzikal ifade biçimleri.</li>
        </ul>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Neden Trombon?</h3>
        <p className="text-muted-foreground leading-relaxed">
          Trombon, sadece teknik gücüyle değil, dramatik etkisiyle de müziğin merkezinde yer alan bir enstrümandır. Mozart’tan günümüze uzanan zengin repertuvarıyla öğrencilerimiz, trombonu hem orkestra ortamında hem de solo olarak icra etmenin sanatsal derinliğini deneyimleme fırsatı bulurlar.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
