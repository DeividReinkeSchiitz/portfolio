import { mkdir, readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getStudyCatalog } from "../src/app/[locale]/Projects/studies";
import { PROJECTS } from "../src/app/[locale]/Projects/constants";
import { SUPPORTED_LOCALES } from "../src/services/i18n/constants";
import { TRANSLATION_RESOURCES } from "../src/services/i18n/config";

const ink = "#1B2632";
const paper = "#EEE9DF";

async function generateCovers() {
  const font = await readFile("src/app/fonts/Righteous-Regular.ttf");
  await mkdir("public/share", { recursive: true });

  for (const { id, caseStudy, color } of PROJECTS) {
    if (!caseStudy) continue;
    const image = await sharp(`public/projects/${id}-cover.webp`).png().toBuffer();
    for (const locale of SUPPORTED_LOCALES) {
      const { home, metadata } = TRANSLATION_RESOURCES[locale].translation;
      const page = metadata[caseStudy];
      if (!("coverTopic" in page)) throw new Error(`Missing cover topic for ${caseStudy}`);
      const [name, indexLabel] = page.title.split(" · ");
      const study = Object.entries(getStudyCatalog(locale)).find(([key]) => key === id)?.[1];
      if (!study) throw new Error(`Missing studies for ${id}`);
      const covers = [
        { filename: id, subtitle: page.coverTopic, label: indexLabel },
        ...study.topics.map(({ slug, nav }) => ({
          filename: `${id}-${slug}`,
          subtitle: nav,
          label: locale === "pt" ? "Estudo de caso" : "Case study",
        })),
      ];
      for (const { filename, subtitle, label } of covers) {
        const cover = new ImageResponse(
          <div style={{ display: "flex", width: "100%", height: "100%", background: paper, color: ink, fontFamily: "Righteous" }}>
            <div style={{ display: "flex", width: 640, padding: "65px 32px 65px 68px", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", fontSize: 24, letterSpacing: 3, textTransform: "uppercase" }}>
                <div style={{ width: 26, height: 26, marginRight: 16, background: color, border: "3px solid " + ink, borderRadius: 6 }} />
                {label}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>{name}</div>
                <div style={{ fontSize: 42, marginTop: 24, lineHeight: 1.15 }}>{subtitle}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", fontSize: 27 }}>
                <div style={{ width: 56, height: 5, background: ink, marginRight: 18 }} />
                {home.name}
              </div>
            </div>
            <div style={{ display: "flex", position: "relative", width: 560, alignItems: "center", justifyContent: "center", background: color, borderLeft: "4px solid " + ink }}>
              {[480, 410, 340].map((diameter) => (
                <div key={diameter} style={{
                  position: "absolute", width: diameter, height: diameter, borderRadius: "50%",
                  top: (630 - diameter) / 2, left: (556 - diameter) / 2, border: "3px solid #ffffff66",
                }} />
              ))}
              {/* ImageResponse embeds the local app artwork directly in the social card. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`data:image/png;base64,${image.toString("base64")}`} alt="" width={636} height={407} style={{ flexShrink: 0 }} />
            </div>
          </div>,
          { width: 1200, height: 630, fonts: [{ name: "Righteous", data: font }] },
        );
        await sharp(await cover.arrayBuffer()).jpeg({ quality: 88 }).toFile(`public/share/${filename}-${locale}.jpg`);
      }
    }
  }
}

void generateCovers();
