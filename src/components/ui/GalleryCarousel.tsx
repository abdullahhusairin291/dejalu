"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { type Photo, ui } from "@/data/data";
import { ImageSlot } from "./ImageSlot";

const mod = (value: number, size: number) => ((value % size) + size) % size;

// Jarak gulir untuk pindah satu foto, dalam bagian lebar korsel.
const STEP = 0.5;

const buttonClass =
  "grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-kaca active:text-perak md:absolute md:top-[calc(var(--tinggi)/2)] md:size-16 md:-translate-y-1/2";

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-7 md:size-11 ${flip ? "rotate-180" : ""}`}>
      <path d="M8 3l9 9-9 9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// offset: jarak foto dari tengah. 0 paling depan, 1 dan 2 bertumpuk di belakangnya.
function pose(offset: number) {
  const away = Math.abs(offset);
  const shift = Math.sign(offset) * (Math.min(away, 1) * 50 + Math.min(Math.max(away - 1, 0), 1) * 20);
  return {
    transform: `translateX(${(shift - 50).toFixed(2)}%) scale(${(1 - Math.min(away, 2.5) * 0.2).toFixed(3)})`,
    opacity: Math.min(Math.max((2.6 - away) / 0.5, 0), 1).toFixed(2),
    zIndex: String(30 - Math.round(away * 10)),
  } satisfies CSSProperties;
}

// Foto di belakang diredupkan dengan lapisan hitam. Filter brightness jauh lebih berat untuk GPU laptop.
const dim = (offset: number) => (Math.min(Math.abs(offset), 2) * 0.32).toFixed(3);

// Gulir horizontal bawaan browser dengan scroll-snap. Posisi gulir menentukan susunan foto,
// lalu digeser diam-diam satu putaran saat berhenti supaya tidak pernah mentok.
export function GalleryCarousel({ photos, labelledBy }: { photos: Photo[]; labelledBy: string }) {
  const count = photos.length;
  // Foto diulang supaya sisi kiri dan kanan selalu terisi dua lapis.
  const ring = count > 1 ? count * Math.ceil(6 / count) : count;
  const points = ring * 3;
  const cards = Array.from({ length: ring }, (_, i) => photos[i % count]);

  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; stop: number; moved: boolean } | null>(null);
  const target = useRef(ring);
  const [active, setActive] = useState(0);

  const goTo = useCallback((stop: number) => {
    const list = track.current;
    if (!list) return;
    target.current = stop;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: stop * list.clientWidth * STEP, behavior: still ? "instant" : "smooth" });
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list || ring < 2) return;
    let request = 0;
    let timer: ReturnType<typeof setTimeout>;

    const draw = () => {
      request = 0;
      const position = list.scrollLeft / (list.clientWidth * STEP);
      Array.from(stage.current?.children ?? []).forEach((card, i) => {
        const offset = mod(i - position + ring / 2, ring) - ring / 2;
        Object.assign((card as HTMLElement).style, pose(offset));
        const shade = card.querySelector<HTMLElement>("[data-redup]");
        if (shade) shade.style.opacity = dim(offset);
      });
      setActive(mod(Math.round(position), count));
    };
    const settle = () => {
      if (drag.current) return;
      const stop = Math.round(list.scrollLeft / (list.clientWidth * STEP));
      target.current = ring + mod(stop, ring);
      if (target.current !== stop) {
        list.scrollTo({ left: target.current * list.clientWidth * STEP, behavior: "instant" });
      }
      list.style.scrollSnapType = "";
    };
    const onScroll = () => {
      request ||= requestAnimationFrame(draw);
      clearTimeout(timer);
      timer = setTimeout(settle, 160);
    };

    const resize = new ResizeObserver(() => {
      list.scrollTo({ left: target.current * list.clientWidth * STEP, behavior: "instant" });
      draw();
    });
    resize.observe(list);
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(request);
      clearTimeout(timer);
      resize.disconnect();
      list.removeEventListener("scroll", onScroll);
    };
  }, [count, ring]);

  const step = (by: number) => {
    const next = target.current + by;
    if (next >= 0 && next <= points - 2) goTo(next);
  };

  const showPhoto = (index: number) => {
    const by = mod(index - mod(target.current, count), count);
    step(by > count / 2 ? by - count : by);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || ring < 2) return;
    drag.current = {
      x: event.clientX,
      left: event.currentTarget.scrollLeft,
      stop: target.current,
      moved: false,
    };
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const from = drag.current;
    if (!from) return;
    const list = event.currentTarget;
    const distance = event.clientX - from.x;
    if (!from.moved) {
      if (Math.abs(distance) < 6) return;
      from.moved = true;
      list.setPointerCapture(event.pointerId);
      list.style.scrollSnapType = "none";
    }
    list.scrollLeft = from.left - distance * 1.4;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const from = drag.current;
    drag.current = null;
    if (!from?.moved) return;
    const list = event.currentTarget;
    const distance = event.clientX - from.x;
    const nearest = Math.round(list.scrollLeft / (list.clientWidth * STEP));
    goTo(nearest === from.stop && Math.abs(distance) > 50 ? nearest - Math.sign(distance) : nearest);
  };

  // Klik pada foto di samping membawanya ke depan. Panah dan titik melakukan hal yang sama lewat keyboard.
  const pick = (event: MouseEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest("li");
    if (!card || ring < 2) return;
    const index = Array.from(card.parentElement?.children ?? []).indexOf(card);
    step(mod(index - target.current + ring / 2, ring) - ring / 2);
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  };

  if (count === 0) return null;

  return (
    <div className="relative mx-auto max-w-[120rem] [--lebar:min(74vw,22rem)] [--tinggi:calc(var(--lebar)*1.25)] md:[--lebar:min(42vw,78svh,46rem)] md:[--tinggi:calc(var(--lebar)*0.73)]">
      <div
        ref={track}
        role="group"
        tabIndex={0}
        aria-labelledby={labelledBy}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={pick}
        onKeyDown={onKey}
        className="tanpa-scrollbar cursor-grab snap-x snap-mandatory overflow-x-auto overflow-y-hidden select-none focus-visible:-outline-offset-3 active:cursor-grabbing"
      >
        <div className="relative" style={{ width: ring > 1 ? `${points * STEP * 100}%` : "100%" }}>
          <ul
            ref={stage}
            data-sebar
            className="sticky left-0 h-[calc(var(--tinggi)+4.5rem)] overflow-hidden"
            style={{ width: ring > 1 ? `${100 / (points * STEP)}%` : "100%" }}
          >
            {cards.map((photo, i) => (
              <li
                key={i}
                aria-hidden={i >= count}
                className="absolute top-0 left-1/2 will-change-transform h-(--tinggi) w-(--lebar)"
                style={pose(mod(i + ring / 2, ring) - ring / 2)}
              >
                <figure className="relative size-full will-change-transform">
                  <ImageSlot
                    photo={photo}
                    sizes="(min-width: 768px) 42vw, 110vw"
                    className="pantulan size-full rounded"
                  />
                  {photo.src && (
                    <figcaption className="absolute inset-x-0 bottom-0 rounded-b gelap-bawah px-4 pt-16 pb-4 md:px-5 md:pb-5">
                      {photo.title && (
                        <p className="font-display text-2xl leading-tight lg:text-3xl">{photo.title}</p>
                      )}
                      <p aria-hidden="true" className="mt-1 line-clamp-3 text-base leading-snug">
                        {photo.alt}
                      </p>
                    </figcaption>
                  )}
                  <div
                    data-redup
                    className="pointer-events-none absolute inset-0 rounded bg-hitam"
                    style={{ opacity: dim(mod(i + ring / 2, ring) - ring / 2) }}
                  />
                </figure>
              </li>
            ))}
          </ul>
          {ring > 1 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex">
              {Array.from({ length: points }, (_, i) => (
                <span key={i} className="flex-1 snap-start snap-always" />
              ))}
            </div>
          )}
        </div>
      </div>

      {ring > 1 && (
        <div data-pudar className="relative z-10 -mt-14 flex items-center justify-center md:static">
          <button
            type="button"
            aria-label={ui.galleryPrev}
            onClick={() => step(-1)}
            className={`${buttonClass} md:left-[2vw]`}
          >
            <Chevron flip />
          </button>
          <div className="relative z-10 flex">
            {photos.map((photo, i) => (
              <button
                key={photo.alt}
                type="button"
                aria-label={`${ui.galleryGo} ${i + 1}`}
                aria-current={active === i}
                onClick={() => showPhoto(i)}
                className="group grid size-11 place-items-center"
              >
                <span
                  className={`rounded-full transition-all group-hover:bg-putih ${active === i ? "size-3 bg-putih" : "size-2.5 bg-perak/60"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={ui.galleryNext}
            onClick={() => step(1)}
            className={`${buttonClass} md:right-[2vw]`}
          >
            <Chevron />
          </button>
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        {photos[active]?.alt}
      </p>
    </div>
  );
}
