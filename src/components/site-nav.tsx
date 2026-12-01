import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/dersler", label: "Derslerimiz" },
  { href: "/egitmenler", label: "Eğitmenlerimiz" },
  { href: "/fotograflar", label: "Fotoğraflar" },
  { href: "/videolar", label: "Videolar" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-[100] w-full transition-all duration-500",
        scrolled
          ? "border-b border-gold/20 bg-navy-deep/95 shadow-elegant backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a
          href="/"
          className="font-serif text-2xl tracking-tight text-primary-foreground"
        >
          AB <span className="text-gold">Müzik</span> Akademisi
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm tracking-wide text-primary-foreground/75 transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#iletisim"
            className="inline-block border border-gold/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:bg-gold hover:text-navy-deep"
          >
            Dersler Hakkında Bilgi Al
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Menüyü aç/kapat"
          className="flex h-10 w-10 items-center justify-center text-primary-foreground md:hidden"
        >
          <span className="sr-only">Menü</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-gold/20 bg-navy-deep/98 backdrop-blur-md md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-primary-foreground/10 py-3.5 text-sm tracking-wide text-primary-foreground/80 last:border-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#iletisim"
                onClick={() => setOpen(false)}
                className="mt-4 mb-2 inline-block bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-navy-deep"
              >
                Dersler Hakkında Bilgi Al
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
