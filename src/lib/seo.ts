import { contact, services, site } from "@/data/data";

const rupiah = new Intl.NumberFormat("id-ID");

export const baseUrl = site.url.replace(/\/+$/, "");
const absolute = (path: string) => (baseUrl && path ? `${baseUrl}${path}` : undefined);

const priced = services.flatMap(({ name, description, price }) =>
  name && price !== null ? [{ name, description, price }] : [],
);
const prices = priced.map((service) => service.price);
const lowest = prices.length ? Math.min(...prices) : null;
const highest = prices.length ? Math.max(...prices) : null;

export const seoTitle = site.title || site.name;
export const seoDescription = [
  site.description,
  lowest !== null && `Mulai Rp${rupiah.format(lowest)}.`,
]
  .filter(Boolean)
  .join(" ");

// JSON.stringify membuang nilai undefined, jadi hanya data yang terisi yang sampai ke Google.
export function barbershopJsonLd() {
  const { address, geo, hours } = contact;

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": baseUrl ? `${baseUrl}/#barbershop` : undefined,
    name: site.name,
    description: site.description || undefined,
    url: baseUrl || undefined,
    logo: absolute(site.logo),
    image: absolute(site.shareImage.src),
    telephone: contact.phone || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street || undefined,
      addressLocality: address.city || undefined,
      addressRegion: address.province || undefined,
      postalCode: address.postalCode || undefined,
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
    hasMap: contact.mapsUrl || undefined,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.schemaDays,
      opens: hours.open,
      closes: hours.close,
    },
    priceRange:
      lowest === null || highest === null
        ? undefined
        : `Rp${rupiah.format(lowest)} - Rp${rupiah.format(highest)}`,
    makesOffer: priced.map((service) => ({
      "@type": "Offer",
      price: service.price,
      priceCurrency: "IDR",
      itemOffered: {
        "@type": "Service",
        name: `${site.tagline} ${service.name}`,
        description: service.description || undefined,
      },
    })),
    sameAs: contact.instagram ? [contact.instagram] : undefined,
  };
}
