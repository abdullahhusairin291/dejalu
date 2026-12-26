// Semua konten web ada di sini. "" atau null berarti belum tersedia.

export type Service = {
  name: string;
  price: number | null;
  description: string;
};
// position: bagian foto yang dipertahankan saat terpotong, contoh "75% center".
// title: judul pendek di atas foto galeri.
// blur: dibuat otomatis saat build, tidak perlu diisi.
export type Photo = { src: string; alt: string; title?: string; position?: string; blur?: string };

export const site = {
  name: "De'jalu Barbershop",
  tagline: "Pangkas Rambut",
  // Judul di hasil pencarian Google dan tab browser.
  title: "De'jalu Barbershop Bogor, Pangkas Rambut di Bantarjati",
  description:
    "De'jalu Barbershop melayani pangkas rambut dewasa dan anak-anak di Bantarjati, Bogor Utara. Buka setiap hari pukul 08.30 sampai 20.00.", // 1 sampai 2 kalimat, dipakai juga untuk SEO
  url: "", // contoh: https://domainkamu.com
  logo: "/logo.png",
  // Gambar saat link dibagikan di WhatsApp dan media sosial, 1200 x 630.
  shareImage: { src: "/images/bagikan.jpg", alt: "Logo De'jalu Barbershop di samping kursi cukur" },
  googleVerification: "", // kode dari Google Search Console, metode tag HTML
};

// Dari Google Maps, konfirmasi ke pemilik sebelum online.
export const contact = {
  whatsapp: "628123456789",
  // Nomor yang sama persis dengan di Google Maps, contoh "+6281200000000". Hanya dibaca Google.
  phone: "",
  instagram: "",
  address: {
    street: "Jl. Kresna Raya No.10, RT.06/RW.8, Bantarjati",
    district: "Bogor Utara",
    city: "Kota Bogor",
    province: "Jawa Barat",
    postalCode: "16153",
  },
  geo: { lat: -6.5708804, lng: 106.8121429 },
  mapsUrl: "https://maps.app.goo.gl/ME6sPEYHRraPSPAG8",
  // Isi src dari Google Maps > Bagikan > Sematkan peta.
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.609454361823!2d106.80956797355987!3d-6.570875064231033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c51a4e6c0091%3A0xbaec05a4fe6684e!2sDe'jalu%20Barbershop!5e0!3m2!1sid!2sid!4v1798291973898!5m2!1sid!2sid",
  hours: { days: "Setiap hari", open: "08:30", close: "20:00",
    // Hari buka untuk Google. Ubah bersama days bila ada hari libur.
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
};

export const hero = {
  headline: "De'jalu Barbershop",
  subheadline: "Pangkas Rambut di Bogor",
  body: "Untuk dewasa dan anak-anak, di Bantarjati, Bogor Utara.",
  image: { src: "/images/bg1.jpg", alt: "Kursi cukur kulit dengan handuk putih di sandaran tangan" } as Photo,
  flipImage: true, // true: foto hero dibalik kiri ke kanan
};

export const services: Service[] = [
  {
    name: "Dewasa",
    price: 25000,
    description: "Layanan pangkas rambut untuk dewasa",
  },
  {
    name: "Anak - anak",
    price: 20000,
    description: "Layanan pangkas rambut untuk anak-anak",
  },
];

// Urutannya sama dengan objek 3D di ToolScene.
export const tools = ["Gunting", "Sisir", "Mesin cukur"];

// Alt menjelaskan isi foto. Ubah juga alt bila fotonya diganti.
export const gallery: Photo[] = [
  {
    src: "/images/galeri/galeri1.jpg",
    title: "Di kursi cukur",
    alt: "Kapster merapikan rambut pelanggan yang duduk memakai kain cukur",
    position: "42% center",
  },
  {
    src: "/images/galeri/galeri2.jpg",
    title: "Sisir dan mesin cukur",
    alt: "Kapster merapikan janggut pelanggan dengan sisir dan mesin cukur",
    position: "65% center",
  },
  {
    src: "/images/galeri/galeri3.jpg",
    title: "Gunting dan sisir",
    alt: "Rambut pelanggan dipotong dengan gunting dan sisir",
    position: "55% center",
  },
  {
    src: "/images/galeri/galeri4.jpg",
    title: "Mesin cukur",
    alt: "Janggut pelanggan dirapikan dengan mesin cukur",
    position: "75% center",
  },
];

export const about = {
  title: "Tentang kami",
  body: "De'jalu Barbershop melayani pangkas rambut dewasa dan anak-anak di Bantarjati, Bogor Utara. Tokonya buka setiap hari, dari pagi sampai malam.",
  image: {
    src: "/images/bg4.jpg",
    alt: "Kapster bersarung tangan hitam memotong rambut belakang pelanggan dengan gunting dan sisir",
    position: "42% center",
  } as Photo,
  // Foto kecil yang menumpuk di sudut foto utama. Kosongkan src untuk menyembunyikannya.
  detail: {
    src: "/images/bg3.jpg",
    alt: "Kapster berdiri di samping pelanggan yang duduk menghadap cermin",
    position: "45% center",
  } as Photo,
};

export const nav = [
  { href: "#about", label: "Tentang kami" },
  { href: "#services", label: "Harga" },
  { href: "#gallery", label: "Galeri" },
  { href: "#location", label: "Lokasi" },
];

export const ui = {
  navLabel: "Navigasi utama",
  menuLabel: "Menu",
  whatsappButton: "Chat lewat WhatsApp",
  mapsButton: "Buka di Google Maps",
  instagramButton: "Lihat Instagram",
  servicesTitle: "Layanan dan harga",
  servicesEmpty: "Daftar harga belum tersedia.",
  priceEmpty: "Harga belum tersedia",
  galleryTitle: "Galeri",
  aboutEmpty: "Cerita toko belum tersedia.",
  locationTitle: "Lokasi dan jam buka",
  addressTitle: "Alamat",
  mapTitle: "Peta lokasi",
  mapLoading: "Peta sedang dimuat",
  hoursSeparator: "sampai",
  toolsLabel: "Pilih alat",
  toolsTitle: "Alat kami",
  toolsHint: "Geser untuk memutar",
  openNow: "Sedang buka",
  closedNow: "Sedang tutup",
  hoursTitle: "Jam buka",
  galleryPrev: "Foto sebelumnya",
  galleryNext: "Foto berikutnya",
  galleryGo: "Lihat foto",
  imageEmpty: "Gambar belum tersedia",
  copyright: "All rights reserved.",
};
