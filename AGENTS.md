# AGENTS.md: web company profile De'jalu Barbershop

Web satu halaman untuk barbershop di Bogor. Bahasa antarmuka: Indonesia saja.

## Sebelum mengerjakan UI

1. Baca `DESIGN.md` untuk arah desain.
2. Pakai skill antislop sebagai filter.
3. Ikuti urutan kerja di bawah, satu tahap per satu, lalu tunjukkan hasilnya ke pemilik proyek.

## Stack

- Next.js (App Router) dan TypeScript `strict`
- Tailwind CSS v4 (token di `src/app/globals.css`)
- GSAP, ScrollTrigger, `@gsap/react`
- three, `@react-three/fiber`, `@react-three/drei`

## Perintah

    npm install
    npm run dev
    npm run typecheck
    npm run build

## Struktur

    src/app/                layout, page, sitemap, robots
    src/components/layout/  Header, Footer, tombol WhatsApp
    src/components/sections/ Hero, Services, Gallery, About, Location
    src/components/three/   scene dan objek 3D
    src/components/ui/      ImageSlot dan komponen kecil
    src/data/data.ts        SEMUA konten
    src/lib/                registrasi GSAP
    public/images/          foto asli
    public/models/          file .glb bila nanti ada

## Aturan konten

- Semua teks, harga, nomor, tautan, dan path gambar berasal dari `src/data/data.ts`. Komponen tidak menulis konten sendiri.
- Field kosong (`""` atau `null`) berarti belum tersedia. Tampilkan placeholder yang jujur, sembunyikan tombol yang tujuannya kosong.
- Gambar kosong memakai `ImageSlot` bertuliskan "Gambar belum tersedia".
- Jangan mengarang testimoni, statistik, tahun berdiri, harga, atau nama kapster.
- Jangan membuat ulang logo. Tunggu file aslinya, sementara pakai nama dalam teks.

## Aturan teknis

- Server Component sebagai default. `"use client"` hanya untuk animasi, 3D, dan interaksi.
- Teks penting ada di HTML hasil render server, tidak di dalam canvas.
- Canvas dimuat dengan `next/dynamic` dan `ssr: false` dari dalam Client Component.
- GSAP dipakai lewat `useGSAP` supaya dibersihkan otomatis. Gunakan `gsap.matchMedia` untuk desktop, mobile, dan reduced motion.
- Jangan `setState` pada tiap frame. Simpan progres scroll di ref dan baca di `useFrame`.

## Mobile

- Rancang dari lebar 360px. Tidak boleh ada scroll horizontal.
- Target sentuh minimal 44px.
- Galeri di mobile memakai scroll-snap biasa, tanpa pin.
- Canvas: `dpr={[1, 1.5]}`, berhenti merender saat di luar layar.
- Tanpa WebGL atau dengan reduced motion, tampilkan gambar pengganti.

## SEO (wajib)

- Metadata lengkap di `layout.tsx`: title, description, canonical, Open Graph.
- `sitemap.ts` dan `robots.ts`.
- JSON-LD tipe `HairSalon` berisi hanya field yang sudah terisi.
- Satu `h1`, urutan heading rapi, `alt` pada semua gambar, `lang="id"`.
- Domain dibaca dari `site.url`.
- Target Lighthouse mobile: SEO dan Accessibility minimal 95, Performance minimal 85. Laporkan angka hasil pengukuran saja.

## Urutan kerja

1. Layout statis semua section dari `data.ts`, tanpa animasi. Cek di 360px.
2. SEO: metadata, JSON-LD, sitemap, robots.
3. Animasi GSAP.
4. Objek 3D di hero, paling akhir.
5. Ukur performa dan aksesibilitas.

## Selesai bila

`npm run typecheck` dan `npm run build` lolos, tidak ada error di console, dan tampilan sudah dicek di 360px dan 1440px.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
