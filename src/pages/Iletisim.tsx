import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Iletisim() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section 
  className="relative -mt-20 flex min-h-[50vh] w-full flex-col items-center justify-center pt-20"
  style={{
    backgroundImage: 'url("/iletisim-banner.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}
>
  {/* Siyah Yarı Şeffaf Örtü */}
  <div className="absolute inset-0 bg-black/60 z-0"></div>
  
  {/* Yazı İçeriği */}
  <div className="relative z-10 flex flex-col items-center text-center px-6">
    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Bizimle İletişime Geçin</p>
    <h1 className="font-serif text-3xl md:text-3xl md:text-5xl lg:text-7xl lg:text-7xl text-white md:text-7xl">İletişim</h1>
  </div>
</section>

      {/* Info & Map */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-bold text-primary">İletişim Bilgileri</h2>
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-gold shrink-0" />
              <p className="text-muted-foreground">Mehmet Akman Sokak, 55, Koşuyolu, Kadıköy, 34718 İstanbul</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-gold shrink-0" />
              <p className="text-muted-foreground">+90 (216) 545 13 37</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-gold shrink-0" />
              <p className="text-muted-foreground">info@abmuzikakademisi.com</p>
            </div>
          </div>
          
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-elegant">
            <iframe
              src="https://maps.google.com/maps?q=Mehmet%20Akman%20Sokak,%2055,%20Ko%C5%9Fuyolu,%20Kad%C4%B1k%C3%B6y,%20%C4%B0stanbul&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              frameBorder={0}
              allowFullScreen
              title="Google Harita"
            />
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
