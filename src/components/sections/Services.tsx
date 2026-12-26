import { OpenStatus } from "@/components/ui/OpenStatus";
import { ToolShowcase } from "@/components/ui/ToolShowcase";
import { contact, gallery, services, ui } from "@/data/data";

const number = new Intl.NumberFormat("id-ID");
const formatTime = (time: string) => time.replace(":", ".");

export function Services() {
  const available = services.filter((service) => service.name);
  const { hours } = contact;

  return (
    <section id="services" className="-scroll-mt-[5.5rem] overflow-x-clip">
      <div
        data-bento
        className="wadah grid gap-3 py-20 md:py-24 lg:h-[calc(clamp(28rem,80svh,36rem)+12rem)] lg:grid-cols-[5fr_7fr] lg:gap-x-10"
      >
        <div className="flex min-w-0 flex-col gap-3">
          <h2 data-judul className="mb-5 font-display text-5xl leading-none lg:mb-auto lg:pb-5 lg:text-[clamp(3rem,4.8vw,4.75rem)]">
            {ui.servicesTitle}
          </h2>

          {available.length === 0 && <p className="text-lg">{ui.servicesEmpty}</p>}
          <div className="grid grid-cols-2 gap-3 lg:min-h-0 lg:flex-1">
            {available.map((service, i) => (
              <article
                key={service.name}
                data-petak
                className={`flex flex-col justify-between gap-8 rounded p-3.5 sm:p-6 ${i === 0 ? "bg-marun" : "bidang-terang bg-perak"}`}
              >
                <div>
                  <h3 className="font-display text-lg min-[22rem]:text-xl sm:text-3xl">{service.name}</h3>
                  {service.description && (
                    <p className="mt-2 max-w-[24ch] text-sm sm:text-base">{service.description}</p>
                  )}
                </div>
                {service.price === null ? (
                  <p>{ui.priceEmpty}</p>
                ) : (
                  <p className="font-display leading-none whitespace-nowrap">
                    <span className="block text-lg sm:text-2xl">Rp</span>
                    <span className="-ml-[0.03em] block pb-[0.1em] text-[10.4vw] leading-[0.9] lg:text-[clamp(3.25rem,5.6vw,6rem)]">
                      {number.format(service.price)}
                    </span>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div
            data-petak
            className="flex items-center justify-between gap-4 rounded border-2 max-[22rem]:flex-col max-[22rem]:items-start max-[22rem]:gap-2 border-perak p-3.5 sm:px-6 sm:py-4"
          >
            <div className="whitespace-nowrap">
              <h3 className="font-display text-xl sm:text-2xl">{ui.hoursTitle}</h3>
              <OpenStatus />
            </div>
            <div className="text-right max-[22rem]:text-left">
              <p>{hours.days}</p>
              <p className="font-display text-xl whitespace-nowrap sm:text-3xl">
                <time dateTime={hours.open}>{formatTime(hours.open)}</time>{" "}
                <span className="font-sans text-base">{ui.hoursSeparator}</span>{" "}
                <time dateTime={hours.close}>{formatTime(hours.close)}</time>
              </p>
            </div>
          </div>
        </div>

        <div data-petak className="h-[30rem] sm:h-[34rem] lg:order-first lg:h-auto lg:min-h-0">
          <ToolShowcase fallback={gallery.at(-1)} />
        </div>
      </div>
    </section>
  );
}
