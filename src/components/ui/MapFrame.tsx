"use client";

import { useEffect, useRef, useState } from "react";
import { ui } from "@/data/data";
import { whenIdle } from "@/lib/idle";

type Props = { src: string; title: string };

// loading="lazy" bawaan memuat peta dari jarak ribuan piksel, jadi jaraknya diatur sendiri.
export function MapFrame({ src, title }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const show = () => setNear(true);
    const cancelIdle = whenIdle(show);
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && show(), {
      rootMargin: "800px",
    });
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      cancelIdle();
    };
  }, []);

  return (
    <div ref={root} className="absolute inset-0">
      <p aria-hidden="true" className="absolute inset-0 grid place-items-center">
        {ui.mapLoading}
      </p>
      {near && (
        <iframe
          src={src}
          title={title}
          width={600}
          height={450}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
