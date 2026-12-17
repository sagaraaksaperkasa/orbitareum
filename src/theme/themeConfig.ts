import { theme, type ThemeConfig } from "antd";

const themeConfig: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: "#6D5DF6",
    colorBgBase: "#0A0A0B",
    colorBgContainer: "#111114",
    colorText: "#FFFFFF",
    colorTextSecondary: "rgba(255,255,255,0.60)",
    colorBorder: "rgba(255,255,255,0.08)",
    borderRadius: 8,
    fontFamily: "var(--font-sans), sans-serif",
    fontFamilyCode: "var(--font-mono), monospace",
  },
  components: {
    Button: {
      colorPrimary: "#FFFFFF",
      colorPrimaryHover: "#E6E6E6",
      colorPrimaryActive: "#D9D9D9",
      colorTextLightSolid: "#0A0A0B",
      borderRadius: 8,
      controlHeight: 40,
      fontWeight: 500,
    },
    Layout: {
      bodyBg: "#0A0A0B",
      headerBg: "#111114",
      footerBg: "#0A0A0B",
      siderBg: "#111114",
    },
    Menu: {
      itemBg: "transparent",
      itemColor: "rgba(255,255,255,0.60)",
      itemHoverColor: "#FFFFFF",
      itemHoverBg: "rgba(255,255,255,0.08)",
      itemSelectedColor: "#FFFFFF",
      itemSelectedBg: "rgba(109,93,246,0.16)",
      horizontalItemSelectedColor: "#FFFFFF",
      horizontalItemSelectedBg: "transparent",
    },
  },
};

export default themeConfig;
