import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

const photos = [
  "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516280440502-65f536af50f6?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595069906974-f9ae70c64eb7?q=80&w=2070&auto=format&fit=crop",
];

export default function Fotograflar() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section className="relative -mt-20 flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2070&auto=format&fit=crop"
          alt="Müzik Akademisi"
          className="absolute inset-0 h-full w-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-navy-deep/80 z-10" />
        <div className="relative z-20 mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold">Müzik Akademisi</p>
          <h1 className="mt-6 text-3xl md:text-5xl lg:text-7xl text-primary-foreground">Fotoğraflar</h1>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-lg shadow-lg border border-border"
            >
              <img
                src={photo}
                alt={`Akademimizden Kare ${index + 1}`}
                className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
