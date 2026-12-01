import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/yucel-atac-guney.jpg";

export default function YucelAtacGuney() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Kesin Çalışan Arka Plan Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2070&auto=format&fit=crop" 
          alt="Yücel Ataç Güney" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Eğitmenlerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Yücel Ataç Güney</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Yücel Ataç Güney" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              1989 yılında doğan Yücel Ataç Güney, İnönü Üniversitesi Güzel Sanatlar ve Tasarım Fakültesi Müzik Teknolojileri Ana Bilim Dalı Bölümü’nden 2014 yılında mezun olmuştur. Ana enstrümanı olan davulun yanı sıra piyano eğitimi de alarak, müzik teknolojisi ve enstrüman hakimiyeti konusunda yetkinlik kazanmıştır.
            </p>
            <p>
              İnönü Üniversitesi Eğitim Fakültesi’nde aldığı pedagojik formasyon eğitimi ile uzman bir eğitimci ünvanı kazanmıştır. 2007 yılından bu yana aktif olarak müzik eğitimi vermektedir.
            </p>
            <p>
              Güney, eğitim süreci boyunca öğrencilerine sadece teknik bilgi aktarmakla kalmayıp, diğer enstrümanlarla eşlik ederek topluluk içerisinde çalabilme becerisi kazandırmaya odaklanmaktadır. Teknolog ve baterist kimliğiyle akademik ve uygulamalı müzik eğitimine katkı sağlamaktadır.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

