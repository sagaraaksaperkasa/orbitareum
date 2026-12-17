export type ItemKind = "layanan" | "aksi";
export type AccentColor = "indigo" | "green" | "orange" | "red" | "slate";
export type ServiceIconName =
  | "code"
  | "database"
  | "support"
  | "integration"
  | "warning"
  | "file"
  | "calendar"
  | "message";

export interface DetailRow {
  label: string;
  value: string;
}

export interface ExplorerItem {
  id: string;
  kind: ItemKind;
  publicPath?: string;
  title: string;
  description: string;
  accent: AccentColor;
  icon: ServiceIconName;
  details: DetailRow[];
  cta?: { label: string; href: string };
}

export const servicesHeading = "Temukan yang Anda butuhkan.";
export const servicesSubheading =
  "Pilih layanan untuk melihat cakupan, klien yang cocok, dan model kerjanya.";

export const servicesCopy = {
  searchPlaceholder: "Cari layanan atau aksi...",
  allServices: "Semua Layanan",
  listLabel: "Daftar layanan dan aksi cepat",
  servicesGroup: "Layanan",
  actionsGroup: "Aksi Cepat",
  kinds: { layanan: "Layanan", aksi: "Aksi" },
  detailHeading: "Detail",
  noResults: (query: string) => `Tidak ada hasil untuk '${query}'`,
  consultation: "Konsultasikan",
  consultationHref: "#kontak",
  keyboardActions: "Aksi",
  brandName: "ORBITAREUM",
  shortcutsLabel: "Pilih layanan",
};

export const services: ExplorerItem[] = [
  {
    id: "software-development",
    kind: "layanan",
    title: "Software Development",
    description:
      "Sistem yang dibangun mengikuti alur kerja perusahaan, bukan software jadi yang dipaksakan.",
    accent: "indigo",
    icon: "code",
    details: [
      { label: "Cocok untuk", value: "PT & perusahaan menengah" },
      { label: "Cakupan", value: "Website, Web App, ERP, HRIS" },
      { label: "Hasil", value: "Aplikasi siap pakai dan dokumentasi" },
      { label: "Model kerja", value: "Proyek" },
    ],
  },
  {
    id: "it-infrastructure",
    kind: "layanan",
    title: "IT Infrastructure",
    description:
      "Kabel rapi, perangkat berlabel, dan kapasitas yang siap untuk pertumbuhan.",
    accent: "green",
    icon: "database",
    details: [
      { label: "Cocok untuk", value: "Kantor multi-lantai & gudang" },
      { label: "Cakupan", value: "Server, Jaringan, Wi-Fi, NAS Backup" },
      { label: "Hasil", value: "Topologi rapi & dokumentasi jaringan" },
      { label: "Model kerja", value: "Proyek / Retainer" },
    ],
  },
  {
    id: "it-support",
    kind: "layanan",
    title: "IT Support",
    description:
      "Perawatan berkala untuk perangkat, server, dan akun pengguna.",
    accent: "orange",
    icon: "support",
    details: [
      { label: "Cocok untuk", value: "Tim operasional 20–300 staf" },
      { label: "Cakupan", value: "Helpdesk WhatsApp, SLA, Maintenance" },
      { label: "Hasil", value: "Tiket terukur & laporan bulanan" },
      { label: "Model kerja", value: "Managed Service (SLA)" },
    ],
  },
  {
    id: "system-integration",
    kind: "layanan",
    title: "System Integration",
    description:
      "ERP, payment, dan marketplace berbagi data yang sama secara otomatis.",
    accent: "red",
    icon: "integration",
    details: [
      { label: "Cocok untuk", value: "Perusahaan dengan banyak sistem" },
      { label: "Cakupan", value: "API Hub, Webhook, Sinkronisasi Stok" },
      { label: "Hasil", value: "Alur data real-time tanpa input ulang" },
      { label: "Model kerja", value: "Proyek" },
    ],
  },
];

export const quickActions: ExplorerItem[] = [
  {
    id: "laporkan-gangguan",
    kind: "aksi",
    title: "Laporkan gangguan",
    description:
      "Kirim keluhan perangkat, jaringan, atau aplikasi langsung menjadi tiket prioritas.",
    accent: "red",
    icon: "warning",
    details: [
      { label: "Cocok untuk", value: "Klien aktif SLA & insidental" },
      { label: "Cakupan", value: "P1 Kritis, P2 Tinggi, P3 Normal" },
      { label: "Hasil", value: "Nomor tiket & estimasi teknisi" },
      { label: "Model kerja", value: "Respons hari yang sama" },
    ],
    cta: { label: "Laporkan Sekarang", href: "#kontak" },
  },
  {
    id: "minta-penawaran",
    kind: "aksi",
    title: "Minta penawaran",
    description:
      "Dapatkan rincian cakupan, timeline pengerjaan, dan estimasi biaya tertulis.",
    accent: "indigo",
    icon: "file",
    details: [
      { label: "Cocok untuk", value: "Kebutuhan proyek baru atau migrasi" },
      { label: "Cakupan", value: "Proposal teknis & Rencana Anggaran" },
      { label: "Hasil", value: "Dokumen penawaran resmi" },
      { label: "Model kerja", value: "Proyek / Kontrak" },
    ],
    cta: { label: "Minta Penawaran", href: "#kontak" },
  },
  {
    id: "jadwalkan-survei",
    kind: "aksi",
    title: "Jadwalkan survei lokasi",
    description:
      "Tim teknis meninjau ruang server, titik jaringan, dan perangkat di kantor Anda.",
    accent: "green",
    icon: "calendar",
    details: [
      { label: "Cocok untuk", value: "Kantor baru atau renovasi infrastruktur" },
      { label: "Cakupan", value: "Audit fisik & pengukuran sinyal" },
      { label: "Hasil", value: "Rekomendasi perangkat & denah kabel" },
      { label: "Model kerja", value: "Kunjungan terjadwal" },
    ],
    cta: { label: "Jadwalkan Survei", href: "#kontak" },
  },
];

export interface BentoCardData {
  id: string;
  serviceId?: string;
  title: string;
  description: string;
  accent: AccentColor;
  icon: ServiceIconName;
  href?: string;
  preview: "code" | "infra" | "support" | "integration" | "chat";
  previewDescription: string;
}

export const servicesStatement = {
  firstLine: "Ini bukan soal teknologi.",
  secondLine: "Ini soal bisnis yang tidak lagi terganggu.",
  cta: "Bicara dengan Tim Kami",
  href: "#kontak",
};

export const bentoHeading = "Empat layanan, satu standar kerja.";
export const bentoSubheading =
  "Ambil satu, atau gabungkan sesuai tahap bisnis Anda.";

function serviceCard(
  serviceId: string,
  preview: BentoCardData["preview"],
  previewDescription: string,
  description?: string,
): BentoCardData {
  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    throw new Error(`Layanan bento tidak ditemukan: ${serviceId}`);
  }
  return {
    id: service.id,
    serviceId: service.id,
    title: service.title,
    description: description ?? service.description,
    accent: service.accent,
    icon: service.icon,
    preview,
    previewDescription,
  };
}

export const bentoCards: BentoCardData[] = [
  serviceCard(
    "software-development",
    "code",
    "Contoh tampilan: kode pesanan yang tersimpan ke ERP.",
    "Dibangun di atas alur kerja nyata, lalu diuji bersama tim Anda sebelum rilis.",
  ),
  serviceCard(
    "it-infrastructure",
    "infra",
    "Contoh tampilan: status tiga server dan kapasitasnya.",
  ),
  serviceCard(
    "it-support",
    "support",
    "Contoh tampilan: tiga tiket dukungan dengan status berbeda.",
  ),
  serviceCard(
    "system-integration",
    "integration",
    "Contoh tampilan: sistem yang terhubung dan tersinkron otomatis.",
  ),
  {
    id: "belum-yakin",
    title: "Belum yakin butuh apa?",
    description:
      "Jelaskan kondisinya. Kami petakan prioritas dan langkah yang paling masuk akal.",
    accent: "slate",
    icon: "message",
    href: "#kontak",
    preview: "chat",
    previewDescription: "Contoh tampilan: percakapan tentang jaringan kantor.",
  },
];

export const bentoPreviews = {
  code: {
    firstLine: "const order = await erp.create({",
    secondLine: "  customer, items, total",
    thirdLine: "});",
    status: "✓ Tersimpan ke ERP",
  },
  infra: [
    { name: "srv-app-01", progress: 85 },
    { name: "srv-db-01", progress: 75 },
    { name: "nas-backup", progress: 92 },
  ],
  support: [
    { id: "#1042", title: "Printer lantai 2", status: "Selesai", accent: "green" },
    { id: "#1043", title: "VPN kantor cabang", status: "Proses", accent: "orange" },
    { id: "#1044", title: "Akun email baru", status: "Baru", accent: "indigo" },
  ] satisfies { id: string; title: string; status: string; accent: AccentColor }[],
  integration: {
    rows: [
      [{ label: "ERP" }, { label: "API Hub", highlighted: true }, { label: "Payment" }],
      [{ label: "Marketplace" }, { label: "Gudang" }],
    ],
    caption: "sinkron otomatis · 4 menit lalu",
  },
  chat: [
    { text: "Jaringan kantor sering putus.", side: "right" },
    { text: "Baik, kami cek lokasinya besok pagi.", side: "left" },
    { text: "Terima kasih, kami tunggu.", side: "right" },
  ] satisfies { text: string; side: "left" | "right" }[],
};

export type OperationsPreviewType =
  | "report"
  | "whatsapp"
  | "priority"
  | "backup"
  | "docs";

export interface OperationsCardData {
  id: string;
  title: string;
  description: string;
  preview: OperationsPreviewType;
  size: "wide" | "narrow" | "third";
  srText: string;
}

export const operationsHeading = {
  title: "Operasional yang terkendali.",
  subtitle: "Setiap pekerjaan tercatat, terjadwal, dan bisa diaudit.",
};

export const operationsCards: OperationsCardData[] = [
  {
    id: "laporan-bulanan",
    title: "Laporan bulanan",
    description:
      "Kondisi server, jaringan, tiket, dan backup dalam satu laporan yang mudah dibaca manajemen.",
    preview: "report",
    size: "wide",
    srText: "Grafik uptime bulan ini mencapai 99,9 persen.",
  },
  {
    id: "helpdesk-whatsapp",
    title: "Helpdesk via WhatsApp",
    description:
      "Laporan gangguan semudah kirim pesan. Setiap laporan jadi tiket yang bisa dilacak.",
    preview: "whatsapp",
    size: "narrow",
    srText: "Percakapan WhatsApp membuat tiket dan mengarahkan teknisi ke lokasi.",
  },
  {
    id: "prioritas-tiket",
    title: "Prioritas tiket",
    description:
      "Gangguan kritis didahulukan. Waktu respons tiap level tertulis di SLA.",
    preview: "priority",
    size: "third",
    srText: "Prioritas tiket: P1 kritis, P2 tinggi, dan P3 normal.",
  },
  {
    id: "backup-terjadwal",
    title: "Backup terjadwal",
    description:
      "Data penting dicadangkan otomatis setiap malam dan dicek berkala.",
    preview: "backup",
    size: "third",
    srText: "Backup Senin sampai Kamis pukul 02:00 WIB, masing-masing berukuran 2,1 TB.",
  },
  {
    id: "dokumentasi-rapi",
    title: "Dokumentasi rapi",
    description:
      "Diagram, akun, dan SOP tercatat. Sistem Anda tidak bergantung pada satu orang.",
    preview: "docs",
    size: "third",
    srText: "Dokumen diagram jaringan, akun dan akses, SOP backup, serta inventaris perangkat.",
  },
];

export const operationsPreviewData = {
  report: {
    uptimeLabel: "Uptime bulan ini",
    period: "Nov 2026",
    uptime: "99,9%",
    bars: [38, 44, 48, 56, 62, 55, 72, 64, 74, 74, 86, 86],
  },
  whatsapp: [
    { text: "Printer lantai 2 error.", side: "right" },
    { text: "Tiket #1042 dibuat. Teknisi menuju lokasi.", side: "left" },
    { text: "Terima kasih.", side: "right" },
  ] satisfies { text: string; side: "left" | "right" }[],
  priority: {
    levels: [
      { label: "P1", accent: "red" },
      { label: "P2", accent: "orange" },
      { label: "P3", accent: "green" },
    ],
    caption: "kritis · tinggi · normal",
  } satisfies { levels: { label: string; accent: AccentColor }[]; caption: string },
  backup: [
    { day: "Sen", time: "02:00 WIB", size: "2,1 TB" },
    { day: "Sel", time: "02:00 WIB", size: "2,1 TB" },
    { day: "Rab", time: "02:00 WIB", size: "2,1 TB" },
    { day: "Kam", time: "02:00 WIB", size: "2,1 TB" },
  ] satisfies { day: string; time: string; size: string }[],
  docs: [
    { name: "diagram-jaringan.pdf", type: "pdf" },
    { name: "akun-dan-akses.xlsx", type: "excel" },
    { name: "sop-backup.docx", type: "word" },
    { name: "inventaris-perangkat.xlsx", type: "excel" },
  ] satisfies { name: string; type: "pdf" | "excel" | "word" }[],
};

