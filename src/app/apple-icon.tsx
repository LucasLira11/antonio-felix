import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const serif = await readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Regular.ttf"));
const italic = await readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Italic.ttf"));

export default function AppleIcon() {  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#141516", color: "#ededea", fontFamily: "Serif" }}>
        <div style={{ display: "flex", fontSize: 104, lineHeight: 1, letterSpacing: -3 }}>
          <span>A</span>
          <span style={{ fontStyle: "italic" }}>F</span>
        </div>
        <div style={{ width: 116, height: 3, background: "#ff6b47", marginTop: 6 }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, style: "normal", weight: 400 },
        { name: "Serif", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
