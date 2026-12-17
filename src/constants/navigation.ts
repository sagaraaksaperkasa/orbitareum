export interface NavigationItem {
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Solusi", href: "#solusi" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak", href: "#kontak" },
];

export const navigationContent = {
  brandName: "ORBITAREUM",
  brandHomeLabel: "Orbitareum — beranda",
  primaryNavigationLabel: "Navigasi utama",
  drawerTitle: "Navigasi",
  openMenuLabel: "Buka menu",
  headerCta: {
    label: "Hubungi Kami",
    href: "#kontak",
  },
  placeholderText: "Segera hadir",
};
