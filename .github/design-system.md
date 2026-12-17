# Orbitareum — Design System

Panduan visual Orbitareum untuk antarmuka dark, minimal, dan profesional. Gunakan token di bawah sebagai sumber utama warna dan tipografi.

## 1. Warna

Palet memakai surface gelap berlapis, teks terang, dan indigo sebagai aksen utama.

| Token CSS | Nilai | Penggunaan |
| --- | --- | --- |
| `--color-primary` | `#FFFFFF` | Teks dan aksi primer |
| `--color-primary-container` | `#E4E4E7` | Latar elemen primer |
| `--color-secondary` | `#27272A` | Aksi sekunder |
| `--color-secondary-container` | `#3F3F46` | Latar elemen sekunder |
| `--color-tertiary` | `#6366F1` | Aksen brand / indigo |
| `--color-surface` | `#0A0A0C` | Latar kartu dan panel |
| `--color-surface-container` | `#18181B` | Container dan kartu |
| `--color-surface-container-high` | `#202027` | Surface dengan penekanan |
| `--color-surface-container-low` | `#131316` | Surface bertingkat rendah |
| `--color-surface-container-lowest` | `#09090B` | Surface terdalam |
| `--color-background` | `#0A0A0C` | Latar halaman |
| `--color-outline` | `#27272A` | Border dan outline |
| `--color-outline-variant` | `#27272A` | Pemisah berkontras rendah |
| `--color-success` | `#10B981` | Status berhasil |
| `--color-warning` | `#F59E0B` | Status peringatan |
| `--color-error` | `#EF4444` | Status error |

### Penggunaan warna

- Teks utama menggunakan `--color-primary`; teks sekunder gunakan warna putih dengan opacity yang cukup untuk tetap terbaca.
- Tombol primer menggunakan latar `--color-primary` dengan teks `--color-background`.
- Tombol sekunder menggunakan `--color-secondary` atau surface, dengan border `--color-outline`.
- Gunakan `--color-tertiary` untuk highlight, fokus, dan aksen brand; jangan gunakan sebagai warna teks panjang.
- Status menggunakan `--color-success`, `--color-warning`, dan `--color-error` dengan latar aksen transparan.
- Gunakan warna surface secara berlapis untuk membedakan halaman, kartu, dan area preview. Hindari bayangan berat.
- Pertahankan kontras teks sesuai WCAG AA.

### Aksen layanan

Untuk layanan, gunakan aksen yang sudah ditetapkan pada komponen/peta aksen: indigo `--color-tertiary`, hijau `--color-success`, oranye `#F59E0B`, merah `--color-error`, dan slate `#A6B0C2`. Latar ikon dapat memakai aksen terkait dengan opacity sekitar 15%.

## 2. Tipografi

| Peran | Font | Ukuran / gaya | Weight |
| --- | --- | --- | --- |
| Display LG | Plus Jakarta Sans | Besar, rapat | 600 |
| Body LG | Plus Jakarta Sans | Teks isi utama | 400 |
| Mono SM | JetBrains Mono | Label, kode, dan data teknis | 400 |

- Gunakan Plus Jakarta Sans untuk heading, body, navigasi, dan tombol.
- Gunakan JetBrains Mono untuk kode, metadata teknis, dan status yang memerlukan penyelarasan.
- Heading utama menggunakan ukuran responsif `clamp()`, line-height sekitar `1.1–1.2`, dan letter-spacing rapat.
- Teks isi menggunakan line-height `1.5–1.6` agar nyaman dibaca.

## 3. Layout dan spacing

- Gunakan skala spacing konsisten: `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `96`, dan `128px`.
- Container utama: lebar maksimum `1200px`, rata tengah, padding horizontal `24px` desktop dan `16px` mobile.
- Konten dibangun mobile-first dan disesuaikan pada breakpoint Ant Design: `xs 480`, `sm 576`, `md 768`, `lg 992`, `xl 1200`, `xxl 1600`.
- Gunakan CSS Grid untuk komposisi kartu dengan span atau susunan berbeda; pastikan tidak ada overflow horizontal pada viewport kecil.

## 4. Bentuk dan border

- Tombol dan kontrol: radius `8px`.
- Kartu: radius `12–16px`; pill/chip: radius `999px`.
- Border tipis menggunakan `1px solid var(--color-outline)`.
- Elevasi terutama dibentuk oleh perbedaan nilai surface, bukan drop shadow berat.
- Fokus keyboard harus jelas dan memakai aksen `--color-tertiary`.

## 5. Komponen

### Button

- Primer: latar terang, teks gelap, radius `8px`, tinggi mengikuti konteks, dan label aksi yang jelas.
- Sekunder: latar `--color-secondary` atau transparan, border `--color-outline`.
- Hover dan fokus mengubah warna/outline secara halus; sediakan `:focus-visible`.

### Card

- Gunakan surface container untuk memisahkan kartu dari latar halaman.
- Border outline halus, padding konsisten, dan tinggi kartu diselaraskan dalam baris grid.
- Konten interaktif memiliki seluruh kartu sebagai satu target klik; hindari kontrol interaktif bersarang.

### Chip / status

- Chip menggunakan bentuk pill dan ukuran ringkas.
- Warna status mengikuti token success, warning, atau error, dengan latar transparan yang lembut.

### Header

- Header floating dan sticky, tinggi sekitar `48–56px`, `top: 12px`, serta memiliki z-index di atas konten.
- Isi terdiri dari logo, navigasi, dan CTA. Navigasi mobile diganti tombol menu dan Drawer.

## 6. Motion dan aksesibilitas

- Durasi transisi singkat, sekitar `150–200ms`, dengan easing `ease-out`.
- Hormati `prefers-reduced-motion`; animasi non-esensial harus dinonaktifkan ketika preferensi ini aktif.
- Gunakan elemen HTML semantik, label aksesibel untuk kontrol, dan indikator fokus keyboard yang terlihat.

## 7. Tone konten

Gunakan Bahasa Indonesia yang profesional, ringkas, dan percaya diri. Jelaskan manfaat dengan bahasa yang mudah dipahami dan minim jargon.
