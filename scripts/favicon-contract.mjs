// Контракт етапу 092: лаконічний favicon, читається в 16×16, SVG + растрові fallback.
// Повний 26-літерний знак живе в SVG; растри рендеряться зі спрощеної редакції
// (диск + втулка), бо літерне кільце нечитабельне нижче 32 px.

const MAX_RASTER_BYTES = 8 * 1024;
const RASTER_FILES = ["favicon.ico", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];

function icoFrames(buffer) {
  if (buffer.length < 6) return [];
  const count = buffer.readUInt16LE(4);
  const frames = [];
  for (let i = 0; i < count; i += 1) {
    const base = 6 + i * 16;
    if (base + 16 > buffer.length) break;
    frames.push({ width: buffer[base] || 256, height: buffer[base + 1] || 256 });
  }
  return frames;
}

function pngSize(buffer) {
  if (buffer.length < 24 || buffer.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

export function auditFavicon({ svgTemplate, generator, files }) {
  const errors = [];
  const letterCount = (svgTemplate.match(/aria-label="/g) ?? []).length;
  if (letterCount < 26) {
    errors.push(`favicon.svg.njk: очікується 26 контурів літер, отримано ${letterCount}`);
  }
  const simplified = generator.match(/<svg[^>]*>([\s\S]*?)<\/svg>/)?.[1] ?? "";
  if (!/r="28"/.test(simplified) || !/r="7"/.test(simplified) || /aria-label=/.test(simplified)) {
    errors.push("optimize-og.mjs: растрове джерело має бути спрощеним (диск r=28 + втулка r=7, без літер)");
  }

  const ico = files["favicon.ico"];
  if (!ico) errors.push("dist/favicon.ico: відсутній");
  else {
    const frames = icoFrames(ico);
    for (const size of [16, 32, 48]) {
      if (!frames.some((frame) => frame.width === size && frame.height === size)) {
        errors.push(`dist/favicon.ico: відсутній кадр ${size}×${size}`);
      }
    }
  }
  for (const [name, size] of [["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512]]) {
    const png = files[name];
    const actual = png ? pngSize(png) : null;
    if (!actual || actual.width !== size || actual.height !== size) {
      errors.push(`dist/${name}: очікується PNG ${size}×${size}`);
    }
  }

  const rasterBytes = RASTER_FILES.reduce((sum, name) => sum + (files[name]?.length ?? 0), 0);
  if (rasterBytes > MAX_RASTER_BYTES) {
    errors.push(`растрові fallback-іконки: ${rasterBytes} Б перевищують бюджет ${MAX_RASTER_BYTES} Б`);
  }
  return { errors, rasterBytes };
}
