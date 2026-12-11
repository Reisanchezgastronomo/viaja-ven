import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Tarjeta Open Graph · VIAJA / G064, sin nuevos activos ni fuentes inventadas.
// Se usan fotografías ya incorporadas y acreditadas en el propio demostrador.
export const runtime = "nodejs";

const width = 1200;
const height = 630;
const cacaoUrl = "https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg";

async function loadPhoto(url: URL, isCosta: boolean): Promise<string | null> {
  if (isCosta) {
    try {
      const response = await fetch(cacaoUrl, {
        headers: { "User-Agent": "VIAJA-Venezuela-Autentica/1.0 (editorial link preview)" },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`Wikimedia ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      return `data:image/jpeg;base64,${bytes.toString("base64")}`;
    } catch {
      // Mantener una tarjeta editorial legible si un tercero no responde.
      return null;
    }
  }
  try {
    const bytes = await readFile(join(process.cwd(), "public", "images", "experiences", "strudel-manzana.png"));
    const mime = bytes[0] === 0xff && bytes[1] === 0xd8 ? "image/jpeg" : "image/png";
    return `data:${mime};base64,${bytes.toString("base64")}`;
  } catch {
    try {
      const response = await fetch(new URL("/images/experiences/strudel-manzana.png", url), {
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return null;
      const bytes = Buffer.from(await response.arrayBuffer());
      const mime = bytes[0] === 0xff && bytes[1] === 0xd8 ? "image/jpeg" : "image/png";
      return `data:${mime};base64,${bytes.toString("base64")}`;
    } catch {
      return null;
    }
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const isCosta = url.searchParams.get("destino") === "costa";
  const photo = await loadPhoto(url, isCosta);
  const subject = isCosta ? "Costa Aragüeña" : "La Colonia Tovar";
  const headlineLines = isCosta ? ["Cacao, cocina y", "cultura del mar."] : ["Sabores que cuentan", "un territorio."];
  const kicker = isCosta ? "CACAO · LITORAL · IDENTIDAD" : "CAFÉ + BAKERY · COCINA · IDENTIDAD";

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width, height, overflow: "hidden", background: "#F3F0E9", color: "#30231E" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 620, height: "100%", padding: "55px 49px 42px 67px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ display: "flex", fontSize: 19, fontWeight: 600, letterSpacing: "3px", color: "#720F22" }}>VIAJA</span>
            <span style={{ display: "flex", marginTop: 6, fontSize: 13, letterSpacing: "1.7px", color: "#62564C" }}>VENEZUELA AUTÉNTICA · TURISMO GASTRONÓMICO</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 66 }}>
            <div style={{ display: "flex", fontSize: 27, fontWeight: 600, letterSpacing: "-0.5px", color: "#720F22" }}>{subject}</div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 16, fontSize: 49, fontWeight: 600, lineHeight: 1.13, letterSpacing: "-1.8px" }}>
              {headlineLines.map((line) => <span key={line} style={{ display: "flex" }}>{line}</span>)}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
            <div style={{ display: "flex", height: 1, background: "#C8BAAC", marginBottom: 18, width: "100%" }} />
            <span style={{ display: "flex", fontSize: 14, fontWeight: 600, letterSpacing: "1.1px", color: "#62564C" }}>{kicker}</span>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 580, height: "100%", overflow: "hidden", background: isCosta ? "#D8C5AB" : "#BAA58A" }}>
          {photo ? (
            <img src={photo} alt={isCosta ? "Cacao en Chuao, Aragua" : "Strudel de manzana artesanal"} width={580} height={630}
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "#30231E", padding: 65 }}>
              <span style={{ display: "flex", fontSize: 66, fontWeight: 700 }}>VIAJA</span>
              <span style={{ display: "flex", fontSize: 25, marginTop: 15 }}>{subject}</span>
            </div>
          )}
          <div style={{ display: "flex", position: "absolute", left: 0, bottom: 0, width: "100%", height: 10, background: "#720F22" }} />
        </div>
      </div>
    ),
    {
      width,
      height,
      headers: { "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400" },
    },
  );
}
