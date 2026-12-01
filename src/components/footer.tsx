import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300 border-t border-primary-foreground/10">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="inline-block font-serif text-2xl font-bold tracking-wider text-primary-foreground">
              A.B. MÜZİK <span className="text-gold">AKADEMİSİ</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Konservatuvar hazırlık disiplini, profesyonel eğitmen kadrosu ve kişiye özel enstrüman eğitimleriyle sanatın merkezi.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-deep/80 border border-gold/40 text-gold hover:bg-gold hover:text-navy-deep transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-deep/80 border border-gold/40 text-gold hover:bg-gold hover:text-navy-deep transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-deep/80 border border-gold/40 text-gold hover:bg-gold hover:text-navy-deep transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground mb-4">Hızlı Menü</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/hakkimizda" className="hover:text-gold transition-colors">Hakkımızda</Link>
              </li>
              <li>
                <Link to="/dersler" className="hover:text-gold transition-colors">Dersler</Link>
              </li>
              <li>
                <Link to="/egitmenler" className="hover:text-gold transition-colors">Eğitmenlerimiz</Link>
              </li>
              <li>
                <Link to="/fotograflar" className="hover:text-gold transition-colors">Fotoğraflar</Link>
              </li>
              <li>
                <Link to="/iletisim" className="hover:text-gold transition-colors">İletişim</Link>
              </li>
            </ul>
          </div>

          {/* Popular Programs */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground mb-4">Popüler Dersler</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/dersler/piyano" className="hover:text-gold transition-colors">Piyano Eğitimi</Link>
              </li>
              <li>
                <Link to="/dersler/keman" className="hover:text-gold transition-colors">Keman Eğitimi</Link>
              </li>
              <li>
                <Link to="/dersler/gitar" className="hover:text-gold transition-colors">Gitar Eğitimi</Link>
              </li>
              <li>
                <Link to="/dersler/san" className="hover:text-gold transition-colors">Şan ve Vokal</Link>
              </li>
              <li>
                <Link to="/dersler/konservatuara-hazirlik" className="hover:text-gold transition-colors">Konservatuvar Hazırlık</Link>
              </li>
              <li>
                <Link to="/dersler/dj" className="hover:text-gold transition-colors">DJ & Prodüksiyon</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground mb-4">İletişim</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span>İstanbul / Türkiye</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <span>+90 (216) 000 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold shrink-0" />
                <span>info@abmuzikakademisi.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-16 border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 AB Müzik Akademisi - Tüm Hakları Saklıdır.</p>
          <div className="flex gap-6">
            <Link to="/iletisim" className="hover:text-gold transition-colors">Gizlilik Politikası</Link>
            <Link to="/iletisim" className="hover:text-gold transition-colors">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
