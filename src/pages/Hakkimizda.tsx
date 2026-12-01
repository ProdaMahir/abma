import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Hakkimizda() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative -mt-20 flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
          alt="Hikayemiz"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-deep/70" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold">Hakkımızda</p>
          <h1 className="mt-6 text-3xl md:text-3xl md:text-5xl lg:text-7xl lg:text-7xl text-primary-foreground md:text-7xl">Hikayemiz</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-3xl font-bold text-primary">Köklü Bir Sanat Geleneği</h2>
        <p className="mb-6">
          Müzik hayatına Yonca Evcimik ile başlayıp, Birkaç İyi Adam adlı müzik ve vokal grubu ile devam eden Aytunç Bentürk, 
          1999 yılında Acıbadem’deki FFDC (Footsteps Form & Dance Center)’i kurdu.
        </p>
        <p className="mb-6">
          2004 yılında Koşuyolu’ndaki kendi adını taşıyan ABDA (Aytunç Benturk Dance Academy)’yi kurduktan sonra dansın 
          olmazsa olmazı olan müzik alanında da faaliyet göstermek amacıyla 2011 yılında ABMA 
          (Aytunç Bentürk Müzik Akademisi)’ni de bünyesine ekledi.
        </p>
        <p>
          Halen Koşuyolu’nda Milli Eğitim Bakanlığı’na bağlı olarak faaliyetlerini sürdüren akademimizde, 
          alanlarında uzman eğitmenler tarafından her yaş grubu için programlar hazırlanmakta ve eğitim-öğretim 
          sağlanmaktadır.
        </p>
      </section>

      <section className="bg-secondary/50 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Vizyonumuz</p>
            <p className="mt-4 text-muted-foreground">
              Sanatı evrensel bir dille birleştirerek, bireylerin yaratıcılığını akademik disiplinle harmanlamak ve 
              geleceğin sanatçılarını yetiştirmek.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Misyonumuz</p>
            <p className="mt-4 text-muted-foreground">
              Her yaş grubuna, her seviyede ve alanında uzman eğitmenlerle, bilimsel ve sanatsal yöntemlere dayalı 
              kaliteli bir müzik eğitimi sunmak.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
