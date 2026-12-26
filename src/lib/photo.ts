import type { CSSProperties } from "react";
import type { Photo } from "@/data/data";

export function photoStyle({ position, blur }: Photo): CSSProperties {
  return {
    objectPosition: position,
    backgroundImage: blur && `url("${blur}")`,
    backgroundSize: "cover",
    backgroundPosition: position ?? (blur && "center"),
  };
}
