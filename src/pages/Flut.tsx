import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

export default function Flut() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <div 
        className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center pt-20"
        style={{
          backgroundImage: 'url("/flut-banner.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Flüt</h1>
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-20 leading-relaxed text-muted-foreground">
        <h2 className="mb-8 text-2xl font-bold text-primary">Flüt Eğitimi</h2>
        <p className="mb-6">
          Flüt, metal malzemeden yapılmasına rağmen "tahta nefesli" çalgılar grubuna dahil olan, müzik tarihinin en çevik ve hünerli enstrümanlarından biridir. Üç parçadan oluşan yapısı ve özgün tınısı ile orkestraların vazgeçilmez bir üyesidir.
        </p>
        
        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Eğitim Süreci ve Teknikler</h3>
        <p className="mb-4">
          Flüt eğitiminde temel, enstrümanın doğru duruşu ve nefes kontrolü üzerine kuruludur. Eğitim süreci şu temel basamakları içerir:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Duruş ve Tutuş:</strong> Flütün bedene göre doğru açılarda tutulması ve üfleme deliğinin doğru konumlandırılması.</li>
          <li><strong>Nefes Teknikleri:</strong> Diyaframın etkin kullanımı ve temiz ses çıkarma egzersizleri.</li>
          <li><strong>Dil Teknikleri:</strong> Müzikal ifade ve artikülasyon çalışmaları.</li>
          <li><strong>Müzikal Repertuvar:</strong> Gamlar, arpejler ve seviyeye uygun klasik eserlerin lirik ve dramatik unsurlarla yorumlanması.</li>
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-bold text-primary">Neden Flüt?</h3>
        <p className="mb-4">
          Boehm sistemi sayesinde gelişmiş akustik özelliklere sahip olan modern flütler, öğrencilere geniş bir teknik kontrol imkanı sunar. Akademimizde teknik çalışmaların yanı sıra, eserlerin müzikal duyguyla birleştirilmesi üzerine odaklanıyoruz.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
