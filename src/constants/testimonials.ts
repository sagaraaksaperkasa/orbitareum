export interface ClientData {
  id: string;
  name: string;
  initials: string;
  category: string;
  summary: string;
  quote?: string;
  quoteAuthor?: string;
  service?: string;
  url?: string;
}

export const testimonialsHeading =
  "Dipercaya perusahaan yang serius soal operasional.";
export const testimonialsSubheading =
  "Beberapa klien yang sudah bekerja bersama kami.";

export const testimonialsCopy = {
  visitSite: "Kunjungi situs",
  visitSiteAriaLabel: (name: string) => `Kunjungi situs ${name} (tab baru)`,
};

export const clients: ClientData[] = [
  {
    id: "sastrip",
    name: "Sastrip",
    initials: "SA",
    category: "Literasi & Komunitas",
    summary:
      "Platform gerakan untuk memajukan literasi nasional. Kemasannya segar dan dekat dengan audiens masa kini, sehingga dunia literasi terasa tidak kaku.",
    url: "https://sastrip.com/",
    // TODO: Konfirmasi layanan Orbitareum yang dikerjakan.
  },
  {
    id: "dpd",
    name: "DPD",
    initials: "DP",
    // TODO: Konfirmasi bidang usaha resmi DPD.
    category: "Langganan Platform Digital",
    summary:
      "Mendukung kebutuhan organisasi untuk berlangganan platform AI dan produktivitas, termasuk paket tahunan serta beberapa platform lainnya.",
    service: "Langganan Platform Digital",
  },
  {
    id: "globetech",
    name: "Globetech Inspeksi Testama",
    initials: "GT",
    category: "Inspeksi Marine & Kargo",
    summary:
      "Perusahaan jasa inspeksi marine dan kargo di Indonesia, mencakup batu bara, pupuk, baja, komoditas pertanian, serta minyak dan kimia, dengan kehadiran di pelabuhan besar dan kecil.",
    service: "Website Company Profile",
    // TODO: Konfirmasi URL resmi Globetech.
  },
  {
    id: "trovant",
    name: "Trovant Diagnostik Indonesia",
    initials: "TD",
    category: "Distribusi Perangkat Medis",
    summary:
      "Mitra distribusi perangkat medis di Indonesia. Anggota grup Multi Karya Citraloka dan Akusara Tresor Multinvestama, bekerja sama dengan Kemenhan, Kemenkes, dan BUMN sejak 2014.",
    service: "Website Company Profile",
    url: "https://trovant.co.id/",
  },
  {
    id: "soundsfest",
    name: "SOUNDSFEST",
    initials: "SF",
    category: "Festival Musik",
    summary:
      "Festival musik tahunan skala besar dari Bekasi oleh komunitas kreatif Soundpeople sejak 2016, dengan puluhan ribu pengunjung setiap tahun.",
    // TODO: Konfirmasi layanan Orbitareum yang dikerjakan.
  },
  {
    id: "tempa-bersama",
    name: "PT Tempa Bersama",
    initials: "TB",
    category: "Garmen & Perlengkapan",
    summary:
      "Perusahaan garmen berstandar militer dengan produk perlengkapan, balistik, dan perahu karet. Berdiri sejak 1976 dan berkembang dari komunitas penjahit.",
    service: "Aplikasi Scan Pengerjaan Garmen & Admin Dashboard",
    // TODO: Konfirmasi URL resmi PT Tempa Bersama.
  },
  {
    id: "mentalku",
    name: "Mentalku",
    initials: "ME",
    category: "Aplikasi Kesehatan Mental",
    summary:
      "Aplikasi kesehatan jiwa dengan semangat \"Mentalku adalah sehatku, sehatku adalah mentalku\", tersedia di Android dan iOS.",
    service: "Aplikasi Tes Psikologi SIM & Admin Dashboard",
    // TODO: Konfirmasi URL resmi Mentalku.
  },
];
