import { BarberStripe } from "@/components/ui/BarberStripe";
import { GalleryCarousel } from "@/components/ui/GalleryCarousel";
import { gallery, ui } from "@/data/data";
import { withBlur } from "@/lib/blur";

export async function Gallery() {
  const photos = await Promise.all(gallery.map(withBlur));

  return (
    <section id="gallery" className="relative -scroll-mt-[5.5rem] overflow-clip bg-marun-tua jahitan pt-[5.5rem] pb-16 md:pb-20">
      <BarberStripe />
      <div
        aria-hidden="true"
        className="cahaya pointer-events-none absolute top-1/2 left-1/2 h-[120%] w-[180vw] -translate-1/2 md:w-[90vw]"
      />
      <div className="wadah relative">
        <h2
          id="gallery-title"
          data-judul
          className="pb-8 text-center font-display text-5xl leading-none lg:text-[clamp(3rem,4.8vw,4.75rem)]"
        >
          {ui.galleryTitle}
        </h2>
      </div>
      <GalleryCarousel photos={photos} labelledBy="gallery-title" />
    </section>
  );
}
