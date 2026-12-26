import Image from "next/image";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact, hero, services, site, ui } from "@/data/data";
import { withBlur } from "@/lib/blur";

const number = new Intl.NumberFormat("id-ID");
const formatTime = (time: string) => time.replace(":", ".");

export async function Hero() {
  const { blur } = await withBlur(hero.image);
  const prices = services.filter((service) => service.name && service.price !== null).slice(0, 2);
  const facts = [
    ...prices.map(({ name, price }) => ({ label: name, value: `Rp${number.format(price ?? 0)}` })),
    {
      label: ui.hoursTitle,
      value: `${formatTime(contact.hours.open)} - ${formatTime(contact.hours.close)}`,
    },
  ];

  return (
    <section
      id="hero"
      className="relative flex h-svh min-h-[40rem] items-end overflow-clip lg:min-h-[34rem] lg:items-center"
    >
      {hero.image.src && (
        <div data-lapis className={`absolute -inset-5 ${hero.flipImage ? "hero-foto-balik lg:right-[-32%] lg:left-[22%]" : "lg:right-[-18%]"}`}>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            sizes="(min-width: 1024px) 100vw, 160vw"
            style={{ backgroundImage: blur && `url("${blur}")` }}
            loading="eager"
            fetchPriority="high"
            className={`bg-cover bg-[position:52%_0%] object-cover object-[52%_0%] ${hero.flipImage ? "-scale-x-100 lg:bg-[position:100%_12%] lg:object-[100%_12%]" : "lg:bg-[position:0%_22%] lg:object-[0%_22%]"}`}
          />
        </div>
      )}
      <div className="hero-gelap absolute inset-0" />

      <div className="wadah relative pb-6 lg:pt-20 lg:pb-0">
        <div>
          <h1 data-awal="buka" className="huruf-logam -mr-[0.08em] max-w-[6em] pr-[0.08em] pb-[0.12em] font-display text-[clamp(2.75rem,15vw,5.5rem)] leading-none lg:text-[min(6vw,13svh,5.75rem)]">
            {hero.headline || site.name}
          </h1>
          <p data-awal="naik" className="mt-1 text-lg font-semibold lg:mt-2 lg:text-2xl">
            {hero.subheadline || site.tagline}
          </p>
          {hero.body && <p data-awal="naik" className="mt-1 max-w-[52ch] text-pretty lg:max-w-[32ch] lg:text-lg xl:max-w-[52ch]">{hero.body}</p>}
          <div data-awal="naik" className="mt-4 flex flex-wrap gap-3 lg:mt-6">
            <WhatsAppButton variant="marun" className="max-sm:flex-1 border-putih/30!" />
            {contact.mapsUrl && (
              <ButtonLink
                href={contact.mapsUrl}
                variant="kaca"
                className={contact.whatsapp ? "max-sm:hidden" : "max-sm:flex-1"}
              >
                {ui.mapsButton}
              </ButtonLink>
            )}
          </div>
          <dl data-awal="naik" className="mt-4 flex max-w-md justify-between gap-2 border-t border-putih/25 pt-3 sm:justify-start sm:gap-8 lg:mt-6 lg:pt-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm">{fact.label}</dt>
                <dd className="text-[0.9375rem] font-semibold whitespace-nowrap tabular-nums lg:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
