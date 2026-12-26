import Image from "next/image";
import { BarberStripe } from "@/components/ui/BarberStripe";
import { about, ui } from "@/data/data";
import { withBlur } from "@/lib/blur";
import { photoStyle } from "@/lib/photo";

export async function About() {
  const [image, detail] = await Promise.all([about.image, about.detail].map(withBlur));

  return (
    <section id="about" className="-scroll-mt-[5.5rem] overflow-clip relative bg-marun jahitan">
      <BarberStripe />
      <div className="wadah grid gap-12 py-20 md:grid-cols-2 md:items-center md:gap-10 md:py-24 lg:gap-20">
        <div data-masuk>
          <h2 data-judul className="font-display text-5xl leading-none lg:text-7xl">{about.title}</h2>
          <p className="mt-6 max-w-[36ch] text-xl leading-relaxed whitespace-pre-line lg:mt-8 lg:text-2xl lg:leading-relaxed">
            {about.body || ui.aboutEmpty}
          </p>
        </div>

        <div className="relative pb-14 pl-[16%] md:pb-10">
          <div data-buka className="relative aspect-[4/5] overflow-hidden rounded bg-marun-tua lg:aspect-auto lg:h-[clamp(24rem,72svh,40rem)]">
            {image.src ? (
              <div data-parallax="6" className="absolute inset-x-0 -inset-y-[20%]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 80vw, 130vw"
                  style={photoStyle(image)}
                  className="object-cover"
                />
              </div>
            ) : (
              <p className="grid h-full place-items-center p-4 text-center">{ui.imageEmpty}</p>
            )}
          </div>
          {detail.src && (
            <div
              data-parallax="-4"
              data-tumbuh
              className="absolute bottom-0 left-0 aspect-square w-[46%] md:w-[40%] overflow-hidden rounded outline-8 outline-marun lg:outline-12"
            >
              <Image
                src={detail.src}
                alt={detail.alt}
                fill
                sizes="(min-width: 768px) 35vw, 70vw"
                style={photoStyle(detail)}
                className="object-cover brightness-[0.88]"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
