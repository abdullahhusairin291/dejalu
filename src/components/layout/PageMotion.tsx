"use client";

import { useEffect } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { glideTo, isTouch, setGliding, whenIdle } from "@/lib/idle";

// data-tiang: garis tiang barber yang bergeser mengikuti gulir, diam saat gulir berhenti.
// data-parallax: jarak geser dalam persen tinggi layar.
// data-lapis: foto hero, bergeser halus mengikuti mouse supaya terpisah dari tulisan.
// Isi layar pertama (data-awal) digerakkan CSS di globals.css supaya tidak menunggu JavaScript.
// data-judul: judul bagian, muncul kata demi kata.
// data-masuk: isi di dalamnya naik berurutan.
// data-tumbuh: foto kecil yang membesar ke tempatnya.
// data-sebar: kartu galeri yang menyebar dari belakang foto utama.
// data-pudar: muncul tanpa bergeser.
// data-buka: foto yang tersingkap dari bawah satu kali saat terlihat.
// data-petak: petak yang naik berurutan di dalam data-bento.
export function PageMotion() {
  // Foto di bawah layar dimuat saat senggang, bukan di tengah gulir.
  useEffect(
    () =>
      whenIdle(() => {
        document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((image) => {
          image.loading = "eager";
          image.decode().catch(() => {});
        });
      }),
    [],
  );

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        let cleanup = () => {};
        const strength = context.conditions?.desktop ? 1 : 0.5;

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const distance = () => (Number(el.dataset.parallax) / 100) * window.innerHeight * strength;
          gsap.fromTo(
            el,
            { y: distance },
            {
              y: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section, footer"),
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        if (context.conditions?.desktop && window.matchMedia("(pointer: fine)").matches) {
          const layers = gsap.utils.toArray<HTMLElement>("[data-lapis]");
          const x = gsap.quickTo(layers, "x", { duration: 0.8, ease: "power3" });
          const y = gsap.quickTo(layers, "y", { duration: 0.8, ease: "power3" });
          const move = (event: PointerEvent) => {
            if (window.scrollY > window.innerHeight) return;
            x((0.5 - event.clientX / window.innerWidth) * 28);
            y((0.5 - event.clientY / window.innerHeight) * 14);
          };
          window.addEventListener("pointermove", move, { passive: true });
          cleanup = () => window.removeEventListener("pointermove", move);
        }

        gsap.utils.toArray<HTMLElement>("[data-tiang]").forEach((stripe) => {
          gsap.fromTo(
            stripe,
            { x: -224 },
            {
              x: 0,
              ease: "none",
              scrollTrigger: { trigger: stripe, start: "top bottom", end: "top top-=400", scrub: 0.4 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-buka]").forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-petak]").forEach((tile, i) => {
          gsap.from(tile, {
            y: 48,
            opacity: 0,
            duration: 0.9,
            delay: context.conditions?.desktop ? i * 0.12 : 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: context.conditions?.desktop ? "[data-bento]" : tile,
              start: context.conditions?.desktop ? "top 75%" : "top 95%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-judul]").forEach((title) => {
          const split = SplitText.create(title, { type: "words" });
          gsap.from(split.words, {
            yPercent: 70,
            rotation: 4,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: title, start: "top 88%", once: true },
            onComplete: () => split.revert(),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-masuk]").forEach((group) => {
          gsap.from(group.querySelectorAll(":scope > :not([data-judul])"), {
            y: 36,
            opacity: 0,
            duration: 0.8,
            delay: 0.2,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 80%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-tumbuh]").forEach((el) => {
          gsap.from(el, {
            scale: 0.7,
            opacity: 0,
            duration: 0.9,
            delay: 0.45,
            ease: "power3.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 80%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-sebar]").forEach((stage) => {
          const toCenter = (_: number, figure: HTMLElement) => {
            const card = figure.parentElement ?? figure;
            const box = card.getBoundingClientRect();
            const middle = stage.getBoundingClientRect();
            const distance = middle.left + middle.width / 2 - (box.left + box.width / 2);
            return distance * (card.offsetWidth / box.width);
          };
          // Hanya panggungnya yang memudar. Foto yang memudar satu-satu akan saling tembus pandang.
          gsap
            .timeline({ scrollTrigger: { trigger: stage, start: "top 75%", once: true } })
            .from(stage, { opacity: 0, duration: 0.5, ease: "power1.out", clearProps: "opacity" }, 0)
            .from(
              stage.querySelectorAll("figure"),
              { x: toCenter, scale: 0.85, duration: 1.1, ease: "power3.out", clearProps: "transform" },
              0.1,
            );
        });

        gsap.utils.toArray<HTMLElement>("[data-pudar]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            duration: 0.8,
            clearProps: "opacity",
            scrollTrigger: { trigger: el, start: "top bottom", once: true },
          });
        });

        const glide = (event: MouseEvent) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
          const target = link && document.getElementById(link.hash.slice(1));
          if (!target) return;
          event.preventDefault();
          const inset =
            parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
            parseFloat(getComputedStyle(target).scrollMarginTop);
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - (inset || 0));
          if (isTouch()) {
            glideTo(top);
          } else {
            const screens = Math.abs(top - window.scrollY) / window.innerHeight;
            gsap.to(window, {
              scrollTo: { y: top, autoKill: true, onAutoKill: () => setGliding(false) },
              duration: gsap.utils.clamp(0.8, 1.7, 0.7 + screens * 0.25),
              ease: "sine.inOut",
              overwrite: true,
              onStart: () => setGliding(true),
              onComplete: () => setGliding(false),
              onInterrupt: () => setGliding(false),
            });
          }
          window.history.pushState(null, "", link.hash);
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        };
        document.addEventListener("click", glide);

        return () => {
          cleanup();
          document.removeEventListener("click", glide);
        };
      },
    );
  });

  return null;
}
