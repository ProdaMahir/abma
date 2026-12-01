import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "../components/contact-section";

export default function Akordiyon() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      {/* Hero Bölümü */}
      <div className="relative -mt-20 flex min-h-[60vh] md:min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Gerçek, net anlaşılan klasik Akordiyon Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1563485572084-eb7405aa3b5a?q=80&w=2070&auto=format&fit=crop" 
          alt="Akordiyon Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Akordiyon</h1>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-primary mb-6">Akordiyon Eğitimi Hakkında</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Akordiyon, körüğü harekete geçirmekle yaratılan hava akımının, serbest metal dillerini titreştirmesiyle ses çıkaran, derin ve zengin tınılı havalı bir çalgıdır. İki klavye ve bir körükten oluşan yapısıyla, müzisyene aynı anda hem melodi hem de eşlik imkanı sunan bu enstrüman, solo performanslar ve orkestralar için oldukça etkileyici bir seçenektir.
        </p>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitim Süreci ve Teknikler</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Akademimizde akordiyon eğitimine, enstrümanın temel duruşu, körük kullanımı ve tuş mekanizmasına hakimiyet ile başlanır. Eğitim sürecimiz şu temel basamakları içerir:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
          <li>Doğru körük açma-kapama teknikleri ve hava akışı kontrolü.</li>
          <li>Klavye (tuş) hakimiyeti ve sağ/sol el koordinasyonu.</li>
          <li>Temel nota bilgisi ve akor yapıları üzerine pratik çalışmalar.</li>
          <li>Diyatonik ve kromatik akordiyon sistemlerinin temel farklılıkları.</li>
          <li>Repertuvar odaklı eserlerin lirik ve ritmik yorumlanması.</li>
        </ul>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Akordiyonun Müzikal Derinliği</h3>
        <p className="text-muted-foreground leading-relaxed">
          19. yüzyıldan bu yana sürekli gelişen akordiyon, günümüzde "konser akordiyonu" seviyesine kadar ulaşmış ve George Auric gibi büyük bestecilerin ilgisini çekmiştir. Öğrencilerimiz, doğru yöntemlerle bu çok yönlü enstrümanın sağladığı sanatsal özgürlüğü keşfederken, farklı müzik türlerini icra etme yetkinliğine sahip olurlar.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
