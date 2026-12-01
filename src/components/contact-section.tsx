import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(1, "Adınızı yazın").max(100),
  email: z.string().trim().email("Geçerli bir e-posta girin").max(255),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/, "Geçerli bir telefon girin"),
  message: z.string().trim().min(1, "Mesajınızı yazın").max(1000),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const socials = [
  { n: "Instagram", h: "https://instagram.com/" },
  { n: "YouTube", h: "https://youtube.com/" },
  { n: "Facebook", h: "https://facebook.com/" },
  { n: "Spotify", h: "https://spotify.com/" },
];

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const r = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    form.reset();
    toast.success("Mesajınız alındı. En kısa sürede size dönüş yapacağız.");
  }

  const field = (name: keyof Errors, label: string, el: React.ReactNode) => (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <div className="mt-2">{el}</div>
      {errors[name] && <span className="mt-1 block text-xs text-destructive">{errors[name]}</span>}
    </label>
  );
  const inputCls = "rounded-none border-border bg-background focus-visible:ring-gold";

  return (
    <section id="iletisim" className="border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow">İletişim</p>
        <h2 className="mt-4 text-4xl md:text-5xl">Müzik Akademisi ile Tanışın</h2>
        <p className="mt-4 text-muted-foreground">Ön görüşme talebi için formu doldurun, sizi arayalım.</p>

        <div className="mt-14 grid gap-14 md:grid-cols-2">
          <form onSubmit={submit} noValidate className="space-y-6">
            {field("name", "Ad Soyad", <Input name="name" maxLength={100} className={inputCls} />)}
            <div className="grid gap-6 sm:grid-cols-2">
              {field("email", "E-posta", <Input name="email" type="email" maxLength={255} className={inputCls} />)}
              {field("phone", "Telefon", <Input name="phone" type="tel" maxLength={20} className={inputCls} />)}
            </div>
            {field("message", "Mesajınız", <Textarea name="message" rows={5} maxLength={1000} className={inputCls} />)}
            <button type="submit" className="w-full bg-gold px-9 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-navy-deep transition-colors hover:bg-gold-soft sm:w-auto">
              Gönder
            </button>
          </form>

          <div className="space-y-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-elegant border border-border">
              <iframe 
                src="https://maps.google.com/maps?q=Mehmet%20Akman%20Sokak,%2055,%20Ko%C5%9Fuyolu,%20Kad%C4%B1k%C3%B6y,%2034718%20%C4%B0stanbul&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                className="absolute inset-0 h-full w-full border-0" 
                frameBorder={0} 
                allowFullScreen
                title="Google Harita"
              />
            </div>
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-gold">Adres</dt>
                <dd className="mt-2 text-sm leading-relaxed">Mehmet Akman Sokak, 55,<br />Koşuyolu, Kadıköy, 34718 İstanbul</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-gold">Telefon & E-posta</dt>
                <dd className="mt-2 text-sm leading-relaxed">
                  <a href="tel:+902165451337" className="block hover:text-gold">+90 (216) 545 13 37</a>
                  <a href="mailto:info@abmuzikakademisi.com" className="block hover:text-gold">info@abmuzikakademisi.com</a>
                </dd>
              </div>
            </dl>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Bizi takip edin</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a key={s.n} href={s.h} target="_blank" rel="noreferrer" className="border border-border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors hover:border-gold hover:text-gold">{s.n}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
