import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/arzu_asil-300x300.jpg";

export default function ArzuAsil() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Arzu Asıl</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Arzu Asıl" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              Avusturya’da dünyaya gelen Arzu Asıl ilk müzik eğitimini burada almış olup; Türkiye’ye döndüğünde Hacettepe Üniversitesi Devlet Konservatuvarı Piyano Bölümü’ne kabul edilerek Prof. Selçuk Gündemir ile akademik eğitimine başlamıştır.
            </p>
            <p>
              Lise eğitimini Bilkent Üniversitesi Müzik ve Sahne Sanatları Fakültesi Piyano Bölümünde; lisans eğitimini ise Mimar Sinan Güzel Sanatlar Üniversitesi Piyano Bölümü’nde tamamlamıştır. Lisans eğitimini takiben çeşitli eğitim kurumlarında oda müziği konserleri ve resitaller icra etmiştir.
            </p>
            <p>
              1993 yılında Kocaeli Büyükşehir Belediyesi Konservatuvarı’nda Piyano Bölümü kurulması için çalışmalarda bulunan Asıl, 1999 yılına kadar konservatuvarda piyano öğretmenliği yapmış ve öğrencileri ile çok sayıda konser vermiştir. Mersin Devlet Opera ve Balesi Müdürlüğü’nün açmış olduğu sınavı kazanan sanatçı bu kurumda koro piyanisti ve korrepetitörlük görevlerinde bulunmuştur.
            </p>
            <p>
              Halen çeşitli müzik okullarında piyano eğitmenliği görevine devam etmektedir.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
