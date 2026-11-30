import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import s1 from "@/assets/student-1.jpg";
import s2 from "@/assets/student-2.jpg";
import s3 from "@/assets/student-3.jpg";

const items = [
  { img: s1, n: "Zeynep A.", r: "Keman · 3 yıldır öğrencimiz", q: "Elif Hoca sayesinde ilk konserimde sahneye korkmadan çıktım. Burada müzik bir ödev değil, bir tutku." },
  { img: s2, n: "Murat T.", r: "Gitar · Yetişkin programı", q: "34 yaşında başlamak için geç olduğunu düşünüyordum. Kişiye özel program ve sabırlı eğitmenlerle her hafta ilerledim." },
  { img: s3, n: "Can D.", r: "Piyano · 10 yaşında", q: "Derslere gelmeyi en çok sevdiğim gün cumartesi! Artık en sevdiğim şarkıları kendim çalabiliyorum." },
];

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (!api) return;
    const on = () => setCur(api.selectedScrollSnap());
    api.on("select", on);
    const t = setInterval(() => api.scrollNext(), 7000);
    return () => { api.off("select", on); clearInterval(t); };
  }, [api]);

  return (
    <section id="deneyimler" className="bg-secondary py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow">Referanslar</p>
        <h2 className="mt-4 text-4xl md:text-5xl">Öğrencilerimizin Deneyimleri</h2>
        <Carousel setApi={setApi} opts={{ loop: true }} className="mt-14">
          <CarouselContent>
            {items.map((t) => (
              <CarouselItem key={t.n}>
                <div className="grid items-center gap-10 md:grid-cols-[320px_1fr] md:gap-16">
                  <img src={t.img} alt={`${t.n} portresi`} width={816} height={816} loading="lazy" className="aspect-square w-full max-w-[320px] object-cover shadow-elegant" />
                  <figure>
                    <span className="font-serif text-7xl leading-none text-gold">“</span>
                    <blockquote className="font-serif text-2xl italic leading-snug md:text-4xl">{t.q}</blockquote>
                    <figcaption className="mt-8">
                      <div className="font-serif text-xl">{t.n}</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{t.r}</div>
                    </figcaption>
                  </figure>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-10 flex items-center gap-4">
            <CarouselPrevious className="static translate-y-0 rounded-none border-gold/50" />
            <CarouselNext className="static translate-y-0 rounded-none border-gold/50" />
            <div className="ml-4 flex gap-2">
              {items.map((t, i) => (
                <button key={t.n} aria-label={`${i + 1}. yorum`} onClick={() => api?.scrollTo(i)} className={`h-0.5 w-8 transition-colors ${i === cur ? "bg-gold" : "bg-border"}`} />
              ))}
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
