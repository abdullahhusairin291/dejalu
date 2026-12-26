import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Photo } from "@/data/data";

// Versi buram 24 piksel, dibuat otomatis saat build dan tampil selama foto aslinya dimuat.
// Foto yang belum ada tidak menggagalkan build, hanya tampil tanpa versi buram.
export async function withBlur(photo: Photo): Promise<Photo> {
  if (!photo.src.startsWith("/")) return photo;
  try {
    const file = await readFile(path.join(process.cwd(), "public", photo.src));
    const tiny = await sharp(file).rotate().resize(24).blur(1.2).webp({ quality: 50 }).toBuffer();
    return { ...photo, blur: `data:image/webp;base64,${tiny.toString("base64")}` };
  } catch {
    return photo;
  }
}
