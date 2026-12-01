import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/handan-karaman.jpg";

export default function HandanKaraman() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Handan Karaman</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Handan Karaman" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              1990 yılında İstanbul’da doğan Handan Karaman, keman eğitimine 2003 yılında Sait Demirkol ile başlamış, ardından Prof. Cemalettin Göbelez ve diğer değerli eğitmenlerle çalışmalarını sürdürerek yetkinliğini geliştirmiştir.
            </p>
            <p>
              2015 yılında Marmara Üniversitesi Güzel Sanatlar Fakültesi Keman Bölümü’nden mezun olmuş, aynı yıl Atatürk Eğitim Fakültesi’nde pedagojik formasyon eğitimini tamamlamıştır. Öğrenim süreci boyunca pek çok farklı oda orkestrası ile sahne deneyimi kazanmıştır.
            </p>
            <p>
              İstanbul’un köklü müzik merkezlerinde 4 yaş ve üzeri öğrencilere keman, piyano ve solfej eğitmenliği yapmıştır. Barış İçin Müzik, Aytunç Bentürk Müzik Akademi ve Kadıköy Güzel Sanatlar gibi saygın kurumlarda deneyim kazanan Karaman, öğrencilerini London College of Music ve Royal Academy sınavlarına hazırlamaktadır.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
