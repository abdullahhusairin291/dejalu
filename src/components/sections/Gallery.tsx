import { GalleryCarousel } from "@/components/ui/GalleryCarousel";
import { gallery, ui } from "@/data/data";

export function Gallery() {
  return (
    <section id="gallery" className="overflow-x-clip pb-20 md:pb-24">
      <div className="wadah">
        <h2
          id="gallery-title"
          data-judul
          className="pb-8 text-center font-display text-5xl leading-none lg:text-[clamp(3rem,4.8vw,4.75rem)]"
        >
          {ui.galleryTitle}
        </h2>
      </div>
      <GalleryCarousel photos={gallery} labelledBy="gallery-title" />
    </section>
  );
}
