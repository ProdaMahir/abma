import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "../components/contact-section";

export default function Dj() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      {/* Hero Bölümü */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Kesin Çalışan Arka Plan Görseli (DJ Mikser Detayı) */}
        <img 
          src="https://images.unsplash.com/photo-1571397133301-3f838ea96f56?q=80&w=2070&auto=format&fit=crop" 
          alt="DJ Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">DJ Eğitimi</h1>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-primary mb-6">Profesyonel DJ Eğitimi</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Dünyanın en popüler ve yaratıcı mesleklerinden biri olan DJ'lik, doğru teknikler ve güncel teknoloji bilgisi ile profesyonel bir kariyere dönüşebilir. AB Müzik Akademisi olarak, en son teknoloji cihazlar ve güncel mix teknikleriyle, DJ adaylarına sektörde fark yaratacak bir eğitim sunuyoruz.
        </p>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitim Müfredatı</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Dört haftalık yoğun programımızda, teorik bilgilerden uygulamalı tekniklere kadar geniş bir yelpazede eğitim veriyoruz:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
          <li><strong>Temel Ekipman Hakimiyeti:</strong> Mixer, CD player, turntable, mikrofon ve ses sistemleri bağlantıları.</li>
          <li><strong>Ritim Bilgisi:</strong> Parçaların temel yapıtaşları ve periyodik değişimleri analiz etme.</li>
          <li><strong>Efekt Kullanımı:</strong> Flanger, echo, delay gibi temel efektlerin profesyonel uygulaması.</li>
          <li><strong>Müzik Kültürü:</strong> Pop, house, techno, jazz ve r&b gibi farklı türleri tanıma ve mixleme teknikleri.</li>
          <li><strong>Uygulamalı Mix:</strong> Sahne performansı ve mix esnasında dikkat edilmesi gereken teknik unsurlar.</li>
        </ul>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Neden Akademimiz?</h3>
        <p className="text-muted-foreground leading-relaxed">
          Kursumuz 4 hafta sürmekte olup, öğrencilerin teorik öğrendiklerini pratikle birleştirmeleri için yoğun uygulamalı dersler içermektedir. Profesyonel eğitmenlerimiz, sektördeki yenilikleri yakından takip ederek öğrencilerimizi modern müzik dünyasına tam donanımlı olarak hazırlamaktadır.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
