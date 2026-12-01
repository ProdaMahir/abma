import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Piyano() {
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
        {/* Garantili Şeffaf Karanlık Katman */}
        <div className="absolute inset-0 bg-black/70 z-0" />
        
        {/* Yazılar */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif text-white">Piyano</h1>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Piyano Eğitimi Hakkında</h2>
        <p className="mb-6">
          Tüm dünyada müzik otoritelerince "öğretmen enstrüman" olarak kabul gören piyano, sahip olduğu çekiçli mekanizma sayesinde tellere vurarak ses veren klavyeli çalgıdır. 1700’lü yıllarda İtalya’da Bartolommeo Cristofori tarafından geliştirilmiştir.
        </p>
        <p className="mb-6">
          Üç ile beş yaş arası başlanılan piyano eğitimi, kişinin fiziksel, sosyal ve ruhsal gelişiminde büyük fayda sağlamaktadır. Görme ve duyma duyularımızı, kas hareketlerimizi kullanabilmenin yanı sıra beynimizin birden fazla bölgesini çalıştırarak çok yönlü bir koordinasyon yeteneği kazandırır.
        </p>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim İçeriği ve Yöntem</h3>
        <p className="mb-4">
          Piyano dersimiz başlangıçta duruş ve gövde kontrolü ile başlar. İskemle yüksekliğinin ayarlanması, dirsek ve bilek koordinasyonu temel alınır. Eğitim sürecimiz şu aşamalardan oluşur:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Temel teknik çalışmalar ve ellerin koordinasyonu</li>
          <li>Nota eğitimi ve müzik teorisi</li>
          <li>Solo ve eşlik çalışmaları</li>
          <li>Klasik bestecilerin eserlerini seslendirme</li>
        </ul>
      </section>

      <ContactSection />
    </div>
  );
}
