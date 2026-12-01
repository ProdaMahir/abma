import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "../components/contact-section";

export default function Saksafon() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      {/* Hero Bölümü */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Gerçek ve Kesin Çalışan Saksafon Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1577369256636-2c077eec9abc?q=80&w=2070&auto=format&fit=crop" 
          alt="Saksafon Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü (Yazıların net okunması için) */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Saksafon</h1>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-primary mb-6">Saksafon Eğitimi Hakkında</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Saksafon, pirinçten üretilen ve ağızlığındaki kamış vasıtasıyla eşsiz bir tını çıkaran, "tahta üflemeli" çalgılar ailesine mensup bir enstrümandır. Adolphe Sax tarafından 1840’lı yıllarda tasarlanan bu enstrüman, caz ve pop müziğin ikonik seslerinden biri haline gelmiştir.
        </p>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitim Süreci ve Teknikler</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Akademimizde saksafon eğitimine başlangıç genellikle en çok kullanılan ve klasik batı müziği alanında da tercih edilen Alto Saksafon ile yapılmaktadır. Eğitim sürecimiz şu odak noktalarını kapsar:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
          <li>Doğru ağızlık kullanımı ve kamış seçimi.</li>
          <li>Diyafram desteği ve sağlıklı nefes teknikleri.</li>
          <li>Tuş mekanizmasına hakimiyet çalışmaları.</li>
          <li>Farklı saksafon türlerine (Alto, Tenor, Soprano vb.) geçiş adaptasyonu.</li>
          <li>Caz, pop ve klasik batı müziği repertuvarı çalışmaları.</li>
        </ul>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Kimler Katılabilir?</h3>
        <p className="text-muted-foreground leading-relaxed">
          Saksafonun büyüleyici dünyasına adım atmak isteyen her yaştan müziksever, doğru yöntemler ve uzman eğitmenler eşliğinde kısa sürede temel becerileri kazanabilir. Akademimizde, öğrencilerin müzikal ifadelerini geliştirmeleri ve teknik altyapılarını sağlam temellere oturtmaları hedeflenmektedir.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
