"use client";

import dynamic from "next/dynamic";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import type { ToolMotion } from "@/components/three/ToolScene";
import { type Photo, tools, ui } from "@/data/data";
import { whenCalm, whenIdle } from "@/lib/idle";
import { ImageSlot } from "./ImageSlot";

const ToolScene = dynamic(() => import("@/components/three/ToolScene"), { ssr: false });

function hasWebGL() {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

const wrap = (value: number) => ((value % tools.length) + tools.length) % tools.length;

export function ToolShowcase({ fallback }: { fallback?: Photo }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; stop: number } | null>(null);
  const motion = useRef<ToolMotion>({ stop: 0, pointerX: 0, pointerY: 0, invalidate: () => {} });
  const [near, setNear] = useState(false);
  const [mode, setMode] = useState<"3d" | "gambar">("3d");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Memeriksa WebGL cukup berat, jadi ditunda sampai petaknya memang disiapkan.
    let supported: boolean | null = null;
    const decide = () => setMode(!still.matches && supported !== false ? "3d" : "gambar");
    const prepare = () => {
      supported ??= hasWebGL();
      decide();
      setNear(true);
    };
    decide();
    still.addEventListener("change", decide);
    // Three.js disiapkan saat halaman senggang supaya gulir tidak tersendat, atau lebih cepat bila petaknya sudah dekat.
    const cancelIdle = whenIdle(prepare);
    let cancelCalm = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cancelCalm = whenCalm(prepare);
        observer.disconnect();
      },
      { rootMargin: "600px" },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      still.removeEventListener("change", decide);
      observer.disconnect();
      cancelIdle();
      cancelCalm();
    };
  }, []);

  const turnTo = (stop: number) => {
    motion.current.stop = stop;
    motion.current.invalidate();
    setActive(wrap(Math.round(stop)));
  };

  const choose = (index: number) => {
    const from = Math.round(motion.current.stop);
    const step = wrap(index - from);
    turnTo(from + (step > tools.length / 2 ? step - tools.length : step));
  };

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, stop: motion.current.stop };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (drag.current) {
      turnTo(drag.current.stop - (event.clientX - drag.current.x) / (box.width * 0.6));
    } else if (event.pointerType === "mouse") {
      motion.current.pointerX = ((event.clientX - box.left) / box.width) * 2 - 1;
      motion.current.pointerY = ((event.clientY - box.top) / box.height) * 2 - 1;
      motion.current.invalidate();
    }
  };
  const end = () => {
    if (!drag.current) return;
    drag.current = null;
    turnTo(Math.round(motion.current.stop));
  };

  if (mode === "gambar" && fallback) {
    return (
      <ImageSlot
        photo={fallback}
        sizes="(min-width: 1024px) 60vw, 160vw"
        className="size-full rounded"
      />
    );
  }

  return (
    <div ref={root} className="relative flex h-full flex-col overflow-hidden rounded bg-pelat">
      <div className="lengkung absolute inset-x-5 top-14 bottom-0 rounded-b-none! bg-marun sm:inset-x-10" />
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex justify-between sm:inset-x-5 sm:top-5">
        <h3 className="font-display text-2xl leading-none">{ui.toolsTitle}</h3>
        <p className="max-w-[12ch] text-right text-sm leading-tight">{ui.toolsHint}</p>
      </div>
      <div
        ref={stage}
        className="relative mt-12 flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
      {near && mode === "3d" && (
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}
        >
          <ToolScene motion={motion} frame={stage} onReady={() => setReady(true)} />
        </div>
      )}
      <div className="relative px-5 pb-3">
        <div role="group" aria-label={ui.toolsLabel} className="flex justify-center gap-3">
          {tools.map((tool, i) => (
            <button
              key={tool}
              type="button"
              aria-pressed={active === i}
              onClick={() => choose(i)}
              className={`min-h-11 min-w-11 border-b-2 px-1 transition-colors hover:border-putih active:text-perak ${active === i ? "border-putih font-semibold" : "border-transparent"}`}
            >
              {tool}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
