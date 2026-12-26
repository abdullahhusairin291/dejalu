import Image from "next/image";
import { nav, site, ui } from "@/data/data";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-2 z-50 md:top-4">
      <div data-awal="turun" className="relative mx-auto w-full max-w-[90rem] px-2 md:px-10 lg:px-16">
        <div className="pointer-events-auto flex h-14 items-center justify-between gap-1 rounded-full border border-putih/20 bg-kaca/65 px-4 backdrop-blur-xl md:h-16 md:px-8">
          <a href="#hero" className="flex min-h-11 min-w-11 items-center font-display text-xl">
            {site.logo ? (
              <Image
                src={site.logo}
                alt={site.name}
                width={1316}
                height={1195}
                sizes="62px"
                loading="eager"
                className="h-10 w-auto md:h-12"
              />
            ) : (
              site.name
            )}
          </a>
          <nav aria-label={ui.navLabel} className="max-md:hidden">
            <ul className="flex gap-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="flex min-h-11 min-w-11 items-center justify-center px-1 whitespace-nowrap garis-jalan active:text-perak"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
