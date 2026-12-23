import { readFile } from "node:fs/promises";

export const getPrivatePreviewFontStyles = async (): Promise<string | undefined> => {
  const fontPath = process.env.PORTFOLIO_PREVIEW_FONT_PATH;
  if (process.env.NODE_ENV !== "development" || !fontPath) return;

  // Read the supplied trial from outside the app so the production build cannot bundle it.
  const font = await readFile(fontPath);
  return `
    @font-face {
      font-family: "GT Planar Preview";
      src: url("data:font/otf;base64,${font.toString("base64")}") format("opentype");
      font-style: normal;
      font-weight: 400;
      font-display: swap;
      /* The trial maps accented characters to outlines without their accents. */
      unicode-range: U+0000-007F;
    }
    :root { --font-preview-body: "GT Planar Preview"; }
  `;
};
