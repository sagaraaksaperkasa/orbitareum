# Copilot Instructions: Orbitareum Company Profile

## Konteks Proyek

Website company profile untuk **Orbitareum**, partner IT satu pintu (software, infrastruktur, IT support, integrasi sistem) untuk perusahaan kecil hingga korporasi. Bahasa konten: **Bahasa Indonesia**. Nada: profesional, ringkas, percaya diri, tanpa jargon berlebihan.

## Tech Stack

- Next.js (App Router) + TypeScript (strict)
- Ant Design (dark algorithm) + `@ant-design/nextjs-registry`
- Package manager: **npm** (gunakan `npm install`, `npm run ...`; jangan pakai pnpm/yarn dan jangan membuat `pnpm-lock.yaml` atau `yarn.lock`)
- Tanpa Tailwind. Styling lewat Ant Design token, CSS Modules, dan CSS variables.

## Aturan Wajib

1. **Selalu baca `.github/design-system.md`** sebelum membuat atau mengubah UI. Jangan hardcode warna, spacing, atau radius yang sudah ada tokennya.
2. **Gunakan komponen Ant Design** (`Layout`, `Flex`, `Typography`, `Button`, `Menu`, `Drawer`, `Grid`, `Tag`, dll.) sebelum membuat komponen custom.
3. **Server Component secara default.** Tambahkan `"use client"` hanya jika butuh state, effect, atau event handler, dan buat komponen client sekecil mungkin.
4. **TypeScript ketat**: tanpa `any`, props diberi tipe eksplisit, gunakan `interface` untuk props.
5. **Konten dipisah dari komponen**: teks, menu, dan link disimpan di `src/constants/` (mis. `navigation.ts`, `hero.ts`), bukan ditulis langsung di JSX.
6. **Satu komponen satu file**, penamaan PascalCase, folder per komponen jika punya style: `Header/Header.tsx` + `Header.module.css` + `index.ts`.
7. **Responsif mobile-first.** Pakai `Grid.useBreakpoint` atau CSS media query. Breakpoint mengikuti Ant Design (xs 480, sm 576, md 768, lg 992, xl 1200, xxl 1600).
8. **Aksesibilitas**: HTML semantik (`header`, `main`, `section`, `nav`), `aria-label` untuk tombol ikon, fokus terlihat jelas, kontras teks memenuhi WCAG AA.
9. **Performa**: gunakan `next/image` dan `next/link`, hindari dependency baru tanpa alasan, hindari animasi berat.
10. **Jangan mengubah** file di luar lingkup tugas. Jika perlu, sebutkan alasannya.

## Konvensi Kode

- Import alias: `@/` untuk `src/`
- Urutan import: React/Next → library pihak ketiga → alias internal → style
- Named export untuk komponen, default export hanya untuk `page.tsx`/`layout.tsx`
- Komentar hanya untuk logika yang tidak jelas, jangan komentari hal yang sudah terbaca dari kode

## Cara Bekerja

- Kerjakan per tugas kecil sesuai prompt. Jangan membangun seksi lain yang belum diminta.
- Setelah selesai, jalankan `npm run lint` dan `npm run build`, lalu laporkan hasilnya.
- Jika instruksi ambigu, ambil asumsi paling masuk akal sesuai design system dan sebutkan asumsinya di ringkasan akhir.
