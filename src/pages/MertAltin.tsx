import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import educatorPhoto from "../assets/mert-altin.jpg";

export default function MertAltin() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
        className="relative -mt-20 flex min-h-[50vh] items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Mert Altın</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Image */}
          <div className="md:col-span-1">
            <img 
              src={educatorPhoto} 
              alt="Mert Altın" 
              className="w-full h-auto rounded-lg shadow-elegant"
            />
          </div>
          {/* Right Column - Bio */}
          <div className="md:col-span-2 text-muted-foreground leading-relaxed space-y-6">
            <p>
              Mert Altın, 2004 yılında tatil köyleri discolarında DJ’lik kariyerine başladı. 2 yıl çeşitli turistik bölgelerde performans sergiledikten sonra profesyonel müzik yaşamına İstanbul’da devam etmeye karar verdi.
            </p>
            <p>
              Başta Deep House ve Commercial House olmak üzere çaldığı müziklerle kısa sürede büyük bir kitle tarafından sevildi ve birçok etkinlikte, gece kulübünde kabindeki yerini aldı. Özellikle İstanbul ve Bodrum gece hayatının önemli mekanlarında Resident ve Guest DJ olarak performans gösterdi.
            </p>
            <p>
              Aynı zamanda Türkiye’nin ilk latin müzik çalan DJ’leri arasında olan Mert Altın, bu alandaki kariyerine Murphy’s Dance Bar’da düzenlenen latin gecelerinde performans sergileyerek başladı.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
