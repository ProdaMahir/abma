import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Viyolonsel() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div 
        className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("/chello-banner.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-5xl text-white md:text-7xl">Viyolonsel</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Viyolonsel Eğitimi Hakkında</h2>
        <p className="mb-6">
          Viyolonsel; keman, viyola ve kontrbas ile aynı aileden gelen yaylı bir enstrümandır. 16. yüzyılda Fransa'da ortaya çıkan bu zarif çalgının atası, 7 telli bir enstrüman olan 'viola da gamba'dır. Şekliyle insan vücudunu andıran viyolonsel, insan sesine en yakın tınıya sahip enstrümanlardan biri olarak kabul edilir.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Enstrümanın Özellikleri</h3>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Fa anahtarından çalınan, derin ve zengin bir tınısı vardır.</li>
          <li>Günümüzde klasik müziğin yanı sıra Türk Sanat Müziği ve Caz gibi farklı türlerde de icra edilmektedir.</li>
          <li>Elektro çello formuyla modern müzikte de yerini almaktadır.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Kimler Katılabilir?</h3>
        <p className="mb-4">
          Yaylı enstrümanların arasında kendine has ses rengiyle öne çıkan viyolonseli, yaş sınırı olmaksızın öğrenmek ve çalmak isteyen herkes eğitimlerimize katılabilir.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
