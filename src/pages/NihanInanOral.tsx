import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/nihan-inan.jpg";

export default function NihanInanOral() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Nihan İnan Oral</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Nihan İnan Oral" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              İstanbul doğumlu Türk soprano Nihan İnan Oral, kariyerine Nazım Hikmet Korosu Genel Direktörü olarak devam etmekte ve hem yerel hem de uluslararası çeşitli projelerde yer almaktadır.
            </p>
            <p>
              Eğitim hayatına Uludağ Üniversitesi Devlet Konservatuvarı'nda Viyola bölümü ile başlayan sanatçı, daha sonra İstanbul Üniversitesi Devlet Konservatuvarı'nda Opera ve Şan bölümünden 2014 yılında mezun olmuştur. Marmara Üniversitesi'nde Pedagojik Formasyon eğitimini tamamlamıştır.
            </p>
            <p>
              Kariyeri boyunca Montserrat Caballé gibi dünyaca ünlü isimlerle Masterclass çalışmalarında bulunmuş, pek çok prestijli orkestra ve koro ile dünya genelinde sahne almıştır. 2015 yılında Fazıl Say ile birlikte Nazım Hikmet Korosu'nu kurmuş ve koro, Donizetti Klasik Müzik Ödülleri'nde "Yılın Korosu" ödülüne aday gösterilmiştir.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
