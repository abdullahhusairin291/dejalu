import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapFrame } from "@/components/ui/MapFrame";
import { contact, site, ui } from "@/data/data";

const formatTime = (time: string) => time.replace(":", ".");

export function Location() {
  const { address, hours } = contact;

  return (
    <section id="location" className="bidang-terang -scroll-mt-[5.5rem] overflow-clip bg-perak">
      <div className="wadah grid gap-10 pt-[6.5rem] pb-20 lg:grid-cols-[5fr_7fr] lg:items-center lg:pt-[5.5rem] lg:pb-20">
        <div data-masuk>
          <h2 data-judul className="font-display text-5xl leading-none lg:text-[clamp(3rem,4.8vw,4.75rem)]">{ui.locationTitle}</h2>
          <address className="mt-6 text-xl leading-relaxed not-italic">
            {address.street}
            <br />
            {address.district}, {address.city}
            <br />
            {address.province} {address.postalCode}
          </address>
          <p className="mt-4 text-xl font-semibold">
            {hours.days}, <time dateTime={hours.open}>{formatTime(hours.open)}</time>{" "}
            {ui.hoursSeparator} <time dateTime={hours.close}>{formatTime(hours.close)}</time>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {contact.mapsUrl && (
              <ButtonLink href={contact.mapsUrl} variant="marun">
                {ui.mapsButton}
              </ButtonLink>
            )}
            <WhatsAppButton variant="hitam" />
            {contact.instagram && (
              <ButtonLink href={contact.instagram} variant="garis">
                {ui.instagramButton}
              </ButtonLink>
            )}
          </div>
        </div>
        {contact.mapsEmbed && (
          <div data-buka className="relative h-[24rem] overflow-hidden rounded bg-pelat text-putih sm:h-[28rem] lg:h-[clamp(24rem,72svh,38rem)]">
            <MapFrame src={contact.mapsEmbed} title={`${ui.mapTitle} ${site.name}`} />
          </div>
        )}
      </div>
    </section>
  );
}
