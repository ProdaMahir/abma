import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "../components/contact-section";

export default function Klarnet() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      {/* Hero Bölümü */}
      <div className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center overflow-hidden pt-20">
        {/* 1. KATMAN: Gerçek ve Kesin Çalışan Klarnet Görseli */}
        <img 
          src="https://images.unsplash.com/photo-1651232529463-9465ef1d34d4?q=80&w=2070&auto=format&fit=crop" 
          alt="Klarnet Eğitimi" 
          className="absolute inset-0 z-0 h-full w-full object-cover" 
        />
        
        {/* 2. KATMAN: Siyah Yarı Şeffaf Örtü (Yazıların net okunması için) */}
        <div className="absolute inset-0 z-10 bg-black/60"></div>
        
        {/* 3. KATMAN: Yazı İçeriği */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Derslerimiz</span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-white">Klarnet</h1>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-primary mb-6">Klarnet Eğitimi Hakkında</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Klarnet, melodi ve çeviklik açısından flüte yakın, tek dil sistemiyle çalınan eşsiz bir enstrümandır. Yumuşak ve koyu tınısıyla hem klasik müziğin hem de caz ve pop orkestralarının vazgeçilmez bir parçası olmuştur. 18. yüzyıldan günümüze uzanan zengin müzikal mirasıyla klarnet, konservatuvar literatüründe önemli bir yere sahiptir.
        </p>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitim Süreci ve Teknikler</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Akademimizde klarnet eğitimine ayna karşısında doğru duruş ve tutuş prensipleriyle başlanır. Eğitim sürecimiz şu temel odak noktalarını içerir:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
          <li>Doğru nefes kullanımı ve diyafram destekli üfleme teknikleri.</li>
          <li>Diziler, gamlar ve arpej çalışmaları ile teknik altyapının güçlendirilmesi.</li>
          <li>Yanak ve dudak kaslarını geliştirmeye yönelik egzersizler.</li>
          <li>Batı müziği ve Türk müziği repertuvarına yönelik parça çalışmaları.</li>
          <li>İleri seviye partisyonların teknik ve ifade açısından yorumlanması.</li>
        </ul>

        <h3 className="text-2xl font-serif text-primary mt-10 mb-4">Eğitimin Kazanımları</h3>
        <p className="text-muted-foreground leading-relaxed">
          Klarnet eğitimi sadece teknik bir beceri kazanımı değil, aynı zamanda farklı müzikal kültürleri tanıma ve icra etme imkanı sunar. Öğrencilerimiz, temel çalışmaları başarıyla tamamladıktan sonra klasik eserlerden modern parçalara kadar geniş bir repertuvarı özgürce yorumlayabilecek seviyeye ulaşırlar.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
