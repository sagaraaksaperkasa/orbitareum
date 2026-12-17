export interface HeroHeadlinePart {
  text: string;
  emphasis?: boolean;
}

export const heroContent = {
  badgeTag: "Partner IT",
  badgeDescription: "Untuk perusahaan kecil hingga korporasi",
  headlineLines: [
    [
      { text: "Satu pintu " },
      { text: "untuk", emphasis: true },
    ],
    [
      { text: "semua " },
      { text: "urusan IT.", emphasis: true },
    ],
  ] satisfies HeroHeadlinePart[][],
  subheading:
    "Software, infrastruktur, IT support, dan integrasi sistem, dikelola satu tim yang bertanggung jawab dari awal hingga akhir.",
  ctaLabel: "Jadwalkan Konsultasi",
  microcopy: "Respons pertama di hari kerja yang sama",
};
