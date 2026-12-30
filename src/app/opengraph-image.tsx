import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Darshveer Singh | Sales & Applications Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pre-render a wide share card instead of letting social platforms crop the portrait.
export default async function SocialCard() {
  const blueprint = await readFile(join(process.cwd(), "public", "sierra-blueprint.png"));

  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "center", paddingLeft: 72, backgroundColor: "#041529", color: "#ffffff",
    }}>
      {/* ImageResponse renders this data URI directly, outside the browser. */}
      <img src={`data:image/png;base64,${blueprint.toString("base64")}`} alt=""
        width={1890} height={630} style={{ position: "absolute", left: -578, top: 0 }} />
      <div style={{
        position: "absolute", left: 0, top: 0, width: 1200, height: 630,
        background: "linear-gradient(90deg, #061426 3%, rgba(6,20,38,0.86) 40%, rgba(6,20,38,0) 60%)",
      }} />
      <div style={{ display: "flex", color: "#ffc18e", fontSize: 22, letterSpacing: 3 }}>BUILT BY DARSH</div>
      <div style={{ display: "flex", fontSize: 82, letterSpacing: -4, marginTop: 16 }}>Darshveer</div>
      <div style={{ display: "flex", fontSize: 82, letterSpacing: -4, marginTop: -23 }}>Singh</div>
      <div style={{ display: "flex", fontSize: 29, color: "#b8daff", marginTop: 26 }}>Sales &amp; Applications Engineering</div>
    </div>, size,
  );
}
