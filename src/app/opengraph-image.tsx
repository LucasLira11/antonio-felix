import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.discipline} em ${site.place}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontsDir = join(process.cwd(), "src/assets/fonts");

// Lidas uma vez, no escopo do módulo: a imagem é gerada estaticamente no build.
const [serif, serifItalic, mono] = await Promise.all([
  readFile(join(fontsDir, "InstrumentSerif-Regular.ttf")),
  readFile(join(fontsDir, "InstrumentSerif-Italic.ttf")),
  readFile(join(fontsDir, "IBMPlexMono-Regular.ttf")),
]);

/** Imagem de compartilhamento: o nome sobre a linha de nível, como na primeira tela. */
export default function OpengraphImage() {
  const paper = "#ededea";
  const ink = "#141516";
  const red = "#bf3818";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "56px 64px",
          fontFamily: "Plex",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 2, color: "#56595c" }}>
          <span>{site.discipline.toUpperCase()}</span>
          <span>{site.place.toUpperCase()}</span>
          <span>REFORMA · CASA NOVA · LEGALIZAÇÃO · RRT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontFamily: "Serif", fontSize: 196, lineHeight: 0.9, letterSpacing: -6 }}>
            <span>Antônio</span>
            <span style={{ fontStyle: "italic" }}>Félix</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 18, color: red, fontSize: 18, letterSpacing: 2 }}>
            {/* marca de nível desenhada (triângulo invertido) */}
            <svg width="18" height="15" viewBox="0 0 11 9" style={{ marginRight: 10 }}>
              <path d="M0.8 0.5h9.4L5.5 8.2z M5.5 8.2V0.5" stroke={red} strokeWidth="1" fill="none" />
            </svg>
            <span style={{ marginRight: 14 }}>±0,00</span>
            <div style={{ flex: 1, height: 2, background: red }} />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, style: "normal", weight: 400 },
        { name: "Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Plex", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
