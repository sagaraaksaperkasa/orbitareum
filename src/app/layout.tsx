import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import "./globals.css";
import themeConfig from "@/theme/themeConfig";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orbitareum | Partner IT Anda",
  description:
    "Partner IT satu pintu untuk software, infrastruktur, IT support, dan integrasi sistem.",
  icons: {
    icon: "/logo-gram.png",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id" className={`${inter.variable} ${geistMono.variable}`}>
      <body>
        <AntdRegistry>
          <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
