import { SiteNav } from "@/components/site-nav";
import { ContactSection } from "@/components/contact-section";

const videos = [
  { title: "Yılsonu Gösterisi Performansı", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { title: "Müzik ve Dans Gösterisi", url: "https://www.youtube.com/embed/ScMzIvxBSi4" },
  { title: "Akademi Yılsonu Finali", url: "https://www.youtube.com/embed/jNQXAC9IVRw" },
  { title: "Canlı Açılış Performansı", url: "https://www.youtube.com/embed/p1JPKLa-Ofc" },
];

export default function Videolar() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      {/* Hero */}
      <section className="relative -mt-20 flex min-h-[50vh] items-center justify-center overflow-hidden pt-20">
        <img
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop"
          alt="Performanslarımız"
          className="absolute inset-0 h-full w-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-navy-deep/80 z-10" />
        <div className="relative z-20 mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold">Performanslarımız</p>
          <h1 className="mt-6 text-3xl md:text-5xl lg:text-7xl text-primary-foreground">Videolar</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {videos.map((video, index) => (
            <div key={index} className="flex flex-col gap-4">
              <div className="aspect-video w-full overflow-hidden rounded-xl shadow-elegant">
                <iframe
                  src={video.url}
                  title={video.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="text-xl font-bold text-primary">{video.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
