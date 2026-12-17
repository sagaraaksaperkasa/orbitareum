import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ogImageAlt, ogImageColors, ogImageHeadline } from "@/constants/seo";
import { BRAND_NAME } from "@/constants/site";

export const alt = ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadInterFont(): Promise<ArrayBuffer | undefined> {
  try {
    const stylesheetResponse = await fetch(
      "https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    );
    if (!stylesheetResponse.ok) {
      throw new Error(`Google Fonts returned ${stylesheetResponse.status}`);
    }

    const stylesheet = await stylesheetResponse.text();
    const fontUrl = stylesheet.match(/src:\s*url\(([^)]+)\)/)?.[1];
    if (!fontUrl) {
      throw new Error("Inter's Latin font file was not found in the stylesheet");
    }

    const fontResponse = await fetch(fontUrl);
    if (!fontResponse.ok) {
      throw new Error(`Inter font request returned ${fontResponse.status}`);
    }

    return fontResponse.arrayBuffer();
  } catch (error) {
    console.warn("Inter could not be loaded for the OG image; using sans-serif.", error);
    return undefined;
  }
}

async function loadFallbackFont(): Promise<ArrayBuffer> {
  const font = await readFile(
    join(
      process.cwd(),
      "node_modules",
      "next",
      "dist",
      "compiled",
      "@vercel",
      "og",
      "Geist-Regular.ttf",
    ),
  );
  return Uint8Array.from(font).buffer;
}

export default async function OpenGraphImage() {
  const interFont = await loadInterFont();
  const fontData = interFont ?? (await loadFallbackFont());
  const fontName = interFont ? "Inter" : "Geist";

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          backgroundColor: ogImageColors.background,
          backgroundImage: `radial-gradient(ellipse at 18% 24%, ${ogImageColors.blueGlow}35 0%, transparent 42%), radial-gradient(ellipse at 84% 78%, ${ogImageColors.purpleGlow}35 0%, transparent 40%)`,
          color: ogImageColors.text,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "center",
          padding: "80px",
          width: "100%",
        }}
      >
        <div
          style={{
            color: ogImageColors.text,
            fontFamily: `${fontName}, Arial, sans-serif`,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.22em",
            marginBottom: 34,
          }}
        >
          {BRAND_NAME}
        </div>
        <div
          style={{
            color: ogImageColors.text,
            fontFamily: `${fontName}, Arial, sans-serif`,
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.12,
            maxWidth: 980,
            textAlign: "center",
          }}
        >
          {ogImageHeadline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: fontName, data: fontData, style: "normal", weight: 700 }],
    },
  );
}
