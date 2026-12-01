import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/Suzan-Kiziklioglu-300x300.jpg";

export default function SuzanKiziklioglu() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Süzan Kızıklıoğlu</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Süzan Kızıklıoğlu" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              Süzan Kızıklıoğlu, Mimar Sinan Üniversitesi Devlet Konservatuarı Şan ve Opera bölümünden 1979 yılında mezun olmuş ve İstanbul Devlet Opera ve Balesi’nde solist sanatçı olarak görev yapmıştır.
            </p>
            <p>
              Kariyeri boyunca Salzburg Mozarteum ve İspanya Rodriguez Music Academy gibi prestijli kurumlarda Master Class eğitimleri almış, Leyla Gencer gibi dünya çapında sanatçılarla şan tekniği ve yorum çalışmaları gerçekleştirmiştir.
            </p>
            <p>
              Marmara Üniversitesi ve Anadolu Üniversitesi Devlet Konservatuarı gibi seçkin eğitim kurumlarında uzun yıllar boyunca Şan, Ses Eğitimi ve Yorum dersleri vermiştir. Carmen, Nabucco ve Sihirli Flüt gibi sayısız eserde başrol üstlenmiş, opera ve müzikal performanslarıyla sahnede yer almaya devam etmektedir.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
