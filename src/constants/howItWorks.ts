export interface StepData {
  id: string;
  number: number;
  title: string;
  description: string;
}

export const howItWorksHeading = "Empat langkah, tanpa kejutan.";
export const howItWorksSubheading =
  "Setiap tahap punya hasil yang jelas sebelum lanjut.";

export const steps: StepData[] = [
  {
    id: "diskusi",
    number: 1,
    title: "Diskusi",
    description: "Kami pahami kondisi sistem dan target bisnis Anda.",
  },
  {
    id: "survei-proposal",
    number: 2,
    title: "Survei & proposal",
    description:
      "Kami tinjau lokasi atau sistem, lalu menyusun proposal tertulis.",
  },
  {
    id: "implementasi",
    number: 3,
    title: "Implementasi",
    description: "Dikerjakan bertahap dengan laporan progres berkala.",
  },
  {
    id: "dukungan",
    number: 4,
    title: "Dukungan",
    description: "Pelatihan, dokumentasi, dan support sesuai SLA.",
  },
];
