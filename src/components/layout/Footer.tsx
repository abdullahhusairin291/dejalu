import { site, ui } from "@/data/data";

export function Footer() {
  return (
    <footer className="wadah">
      <p data-pudar className="py-6 text-center text-sm text-perak md:text-base">
        © {new Date().getFullYear()} {site.name}.{" "}
        <span lang="en" className="inline-block">
          {ui.copyright}
        </span>
      </p>
    </footer>
  );
}
