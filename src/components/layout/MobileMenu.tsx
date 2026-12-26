"use client";

import { useEffect, useRef, useState } from "react";
import { nav, ui } from "@/data/data";

const line =
  "absolute right-0 h-0.5 rounded-full bg-current transition-[translate,rotate,width] duration-300 ease-out motion-reduce:transition-none";

export function MobileMenu() {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPress = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <div ref={root} className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-label={ui.menuLabel}
        aria-expanded={open}
        aria-controls="menu-hp"
        onClick={() => setOpen(!open)}
        className="-mr-1 grid size-11 place-items-center rounded-full active:bg-putih/10"
      >
        <span aria-hidden="true" className="relative block h-2.5 w-7">
          <span className={`${line} top-0 w-full ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`${line} top-2 ${open ? "w-full -translate-y-1 -rotate-45" : "w-[60%]"}`} />
        </span>
      </button>

      <nav
        id="menu-hp"
        aria-label={ui.navLabel}
        inert={!open}
        className={`absolute inset-x-2 top-full mt-2 grid overflow-hidden rounded-3xl bg-kaca transition-[grid-template-rows,opacity,visibility] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
      >
        <ul className="min-h-0 overflow-hidden px-3">
          {nav.map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}
              className={`border-putih/15 transition-[translate,opacity] duration-400 ease-out first:pt-2 last:pb-2 not-last:border-b motion-reduce:transition-none ${open ? "" : "-translate-y-3 opacity-0"}`}
            >
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center rounded px-3 font-display text-xl -outline-offset-3 active:bg-putih/10"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
