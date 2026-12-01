import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/atillaberberoglu.jpg";

export default function AtillaBerberoglu() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Kesin Çalışan Arka Plan Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop" 
          alt="Atilla Berberoğlu" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Eğitmenlerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Atilla Berberoğlu</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Atilla Berberoğlu" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              1968 İstanbul doğumlu, Saint-Benoit Fransız Koleji ve daha sonra İstanbul Üniversitesi İşletme Fakültesi mezunudur.
            </p>
            <p>
              1985 yılından beri perküsyon ve tüm vurmalı sazlar (conga, tumba, cembe, bongo, kabasa, marakas, bateri, vs) sanatçısı ve eğitmeni olarak çalışmalarını sürdürmektedir.
            </p>
            <p>
              2004-2005 yılında Aytunç Bentürk Dance Academy’de Latin Dansları kariyerine başlamış olup, son olarak 2009 Murphy’s Cup Senior Şampiyonası birincisi olmuştur.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

