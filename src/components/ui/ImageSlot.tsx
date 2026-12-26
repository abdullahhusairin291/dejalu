import Image from "next/image";
import { type Photo, ui } from "@/data/data";
import { photoStyle } from "@/lib/photo";

type Props = { photo: Photo; className?: string; sizes?: string };

export function ImageSlot({ photo, className = "", sizes = "100vw" }: Props) {
  return (
    <div className={`relative overflow-hidden bg-pelat ${className}`}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          draggable={false}
          style={photoStyle(photo)}
          className="object-cover"
        />
      ) : (
        <p className="absolute inset-0 grid place-items-center p-4 text-center">{ui.imageEmpty}</p>
      )}
    </div>
  );
}
