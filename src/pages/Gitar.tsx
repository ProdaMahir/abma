import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Gitar() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        <img 
          src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop" 
          alt="Gitar Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Gitar</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Gitar Eğitimi</h2>
        <p className="mb-6">
          Gitar, çok yönlü yapısı ve zengin tınısıyla dünyanın en popüler enstrümanlarından biridir. İspanya'dan dünyaya yayılan bu enstrüman, müzikal ifadeyi geliştirmek için mükemmel bir araçtır. 6 yaş ve üzeri tüm yaş gruplarına yönelik eğitimler veriyoruz.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Gitar Türlerimiz</h3>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Klasik Gitar:</strong> Enstrümanın atası olarak kabul edilir. Nota, akor ve klasik eserlerin seslendirilmesi üzerine odaklanır.</li>
          <li><strong>Akustik Gitar:</strong> Pop, rock ve hafif batı müziği tarzlarında tercih edilir. Pena veya tırnakla çalınabilir.</li>
          <li><strong>Elektro Gitar:</strong> Güçlü amfilikatörlerle kullanılan, rock, caz ve metal gibi türlerin vazgeçilmezidir.</li>
          <li><strong>Bas Gitar:</strong> Dört telli yapısıyla müziğin ritmik ve harmonik temelini destekleyen, günümüz müziğinin vazgeçilmezidir.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim Hedefleri</h3>
        <p className="mb-4">
          Eğitim sürecimiz, öğrencinin müzik yeteneğine ve hızına bağlı olarak; teknik çalışmalar, el koordinasyonu ve nota bilgisiyle harmanlanmış bir müfredat sunar. Ünlü bestecilerin eserlerini seslendirebilecek seviyeye gelmenizi hedefliyoruz.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
