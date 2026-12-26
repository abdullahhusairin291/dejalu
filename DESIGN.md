# DESIGN.md: De'jalu Barbershop

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

Reading: company profile barbershop untuk warga Bogor yang membuka lewat HP, hero foto penuh dengan navbar kaca melayang, dilanjutkan dark bento dengan tipografi besar, warna dan bentuk dari logo plang.

Arah ini dipilih pemilik proyek pada 26 Desember 2026 dan menggantikan arah terang minimalis. Tema gelap, bento, dan navbar kaca adalah permintaan pemilik, bukan bawaan.

## Identitas

Sumber acuan adalah `public/logo.png`: bidang merah tua berpuncak lengkung, bingkai hitam, huruf logam perak, gambar gunting dan sisir. Logo dipakai dari file asli dan tidak digambar ulang.

## Warna

Diukur dari file logo.

| Token | Hex | Pakai |
|---|---|---|
| marun | #7A1730 | plang hero, petak utama, latar Tentang, tombol |
| marun-tua | #4A0D1D | hover tombol marun |
| hitam | #0B090A | latar halaman, teks di atas perak |
| pelat | #1A1617 | bingkai plang, wadah gambar |
| kaca | #2F292A, 80% | navbar melayang |
| perak | #C9C6C7 | petak kedua, garis, latar Lokasi |
| putih | #F5F2F2 | teks |

## Huruf

- Judul dan angka: Young Serif, ukuran sangat besar. Dekat dengan serif tebal di logo.
- Isi dan antarmuka: Figtree.
- Gradasi logam hanya untuk h1, meniru huruf perak di plang.

## Bentuk

- Petak dan foto: bidang solid, sudut 4px.
- Kontrol (navbar, tombol): kapsul, supaya terbaca sebagai sesuatu yang bisa ditekan.
- Kaca hanya di navbar melayang.
- Irama warna latar: foto gelap, marun, hitam, marun tua, perak, hitam. Bagian yang berdampingan tidak boleh sewarna.
- Jahitan wajik hanya di bagian marun, diambil dari sandaran kursi di foto hero.
- Garis tiang barber membuka tiap bagian marun, tidak dipakai di tempat lain.
- Lengkung plang dipakai sekali, sebagai panggung alat 3D. Tanpa bayangan lembut.

## Susunan

1. Hero: `bg1.jpg` memenuhi layar dengan warna asli, tulisan langsung di depannya tanpa panel. Foto digelapkan hanya di belakang tulisan. Setinggi satu layar.
2. Tentang: latar marun, teks di kiri, dua foto berlapis di kanan.
3. Layanan: bento. Alat 3D di kiri, dua harga berdampingan dan jam buka di kanan, sejajar dan muat dalam satu layar laptop.
4. Galeri: korsel bertumpuk. Foto aktif di tengah dengan judul di atasnya, dua lapis foto mengecil dan meredup di kiri dan kanan, pantulan tipis, panah di samping, titik di bawah. Berputar terus, di atas gulir horizontal biasa dengan scroll-snap.
5. Lokasi: alamat, jam buka, dan tombol di kiri, peta Google di kanan.

## Gerak dan tujuannya

| Gerak | Tujuan |
|---|---|
| Foto hero bergeser halus mengikuti mouse | memberi kedalaman antara foto dan tulisan |
| Alat 3D diputar dengan geser atau tombol | memperkenalkan alat kerja tanpa menahan scroll |
| Foto Tentang tersingkap sekali, foto kecil bergerak beda kecepatan | memberi kedalaman pada dua foto yang bertumpuk |
| Petak harga naik lurus berurutan | menuntun mata dari harga utama ke rincian |
| Foto galeri maju dan mundur saat digeser | menunjukkan masih ada foto di kiri dan kanan |
| Isi hero dan navbar muncul berurutan saat halaman dibuka | menuntun mata dari nama toko ke tombol |
| Judul muncul kata demi kata, isi naik berurutan, sekali saja | menandai awal tiap bagian |
| Kartu galeri menyebar dari belakang foto utama | menunjukkan foto bertumpuk dan bisa digeser |
| Garis menu masuk dari kiri, keluar ke kanan | menandai menu yang disorot |
| Menu HP turun halus dari navbar, dua garis tak sama panjang berubah jadi silang | menunjukkan asal menu dan cara menutupnya |
| Klik menu bergulir halus | menunjukkan arah dan letak bagian yang dituju |
| Garis tiang barber bergeser saat digulir | menandai masuk ke bagian marun |
| Parallax di Tentang | memberi kedalaman pada foto |

Tidak ada animasi berulang tanpa henti dan tidak ada scroll yang ditahan. Reduced motion mematikan semuanya dan mengganti alat 3D dengan foto.

## Teks

Bahasa Indonesia sehari-hari, kalimat pendek. Tombol menyebut aksinya: "Chat lewat WhatsApp", "Buka di Google Maps". Tanpa kata-kata promosi kosong.
