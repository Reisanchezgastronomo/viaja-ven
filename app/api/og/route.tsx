import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { routes } from "@/lib/mock/routes";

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

async function loadRoutePhoto(src: string): Promise<string | null> {
  try {
    let bytes: Buffer;
    if (src.startsWith("/")) {
      bytes = await readFile(join(process.cwd(), "public", src.slice(1)));
    } else {
      const response = await fetch(src, { signal: AbortSignal.timeout(5500) });
      if (!response.ok) return null;
      bytes = Buffer.from(await response.arrayBuffer());
    }
    const mime = bytes[0] === 0xff && bytes[1] === 0xd8 ? "image/jpeg"
      : bytes[0] === 0x89 && bytes[1] === 0x50 ? "image/png" : "image/webp";
    return `data:${mime};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const isCosta = url.searchParams.get("destino") === "costa";
  const route = isCosta ? undefined : routes.find((item) => item.slug === url.searchParams.get("ruta"));
  const photo = (route && await loadRoutePhoto(route.imageUrl)) || await loadPhoto(url, isCosta);
  const subject = isCosta ? "Montaña, Cacao y Mar" : route ? route.title : "VIAJA · Turismo gastronómico";
  const headlineLines = isCosta
    ? ["Patrimonio, cacao y", "sabores del Caribe."]
    : route?.slug === "cafe-strudel" ? ["Café + Bakery", "con identidad."]
    : route?.slug === "comida-tipica" ? ["La cocina de", "La Colonia."]
    : route?.slug === "en-familia" ? ["Sabores para", "descubrir juntos."]
    : ["Rutas, sabores y", "destinos de valor."];
  const kicker = isCosta ? "MONTAÑA · CACAO · MAR"
    : route ? "LA COLONIA TOVAR · RUTA GASTRONÓMICA"
    : "EXPERIENCIAS · RUTAS · IDENTIDAD · NEGOCIO";

  const rendered = new ImageResponse(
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
            <img src={photo} alt={isCosta ? "Cacao en Chuao, Aragua" : route ? route.title : "Strudel de manzana artesanal"} width={580} height={630}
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
    },
  );
  // WhatsApp: conservar la composición editorial original, pero servir JPEG
  // compacto. Next/ImageResponse emite PNG, cuyo peso es mayor con fotografía.
  const jpeg = await sharp(Buffer.from(await rendered.arrayBuffer()))
    .jpeg({ quality: 76, chromaSubsampling: "4:2:0" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(jpeg.byteLength),
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
