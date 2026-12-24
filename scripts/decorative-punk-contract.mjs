// Контракт етапу 082: відмова від декоративного панку (дизайн-система R4).
// Сканує декоративний шар: src/styles, src/templates, static/og.
// Контентна проза (content/) і документи (docs/) не скануються — заборони стосуються
// саме візуального оформлення, а не слів у текстах.
// Механічні ознаки нижче — точні сигнатури заборон із плану (етап 082), а не повне
// визначення поняття «декоративний панк». Розширення списку — окреме рішення автора.

const NOISE = /feTurbulence|fractalNoise/i;
const PUNK_NAMES = /\b(?:glitch|noise|flicker|jitter|scanline|terminal|crt|hacker)\b/i;
const SYMBOLS = /[Ⓐ☭]/;
// хаотична типографіка — лише styles і templates (OG-композиції мають власні правила)
const OBLIQUE = /font-style\s*:\s*oblique/i;
const MULTI_SHADOW = /text-shadow\s*:[^;]*,(?:[^;]*,){2}/;
const TILT = /rotate\s*\(|skew\s*\(|(?:^|[\s;{])rotate\s*:/m;

function ruleName(content) {
  const names = [...content.matchAll(new RegExp(PUNK_NAMES.source, "gi"))].map((m) => m[0]);
  return names.length ? [...new Set(names)].join(", ") : "панк-маркер";
}

export function auditDecorativePunk(files) {
  const errors = [];
  for (const { path, content } of files) {
    const isSurface = /\.(css|njk)$/.test(path);
    if (NOISE.test(content)) errors.push(`${path}: штучний шум (feTurbulence/fractalNoise)`);
    if (PUNK_NAMES.test(content)) errors.push(`${path}: псевдотермінальний/панк-маркер «${ruleName(content)}»`);
    if (SYMBOLS.test(content)) errors.push(`${path}: анархічна символіка заради символіки (Ⓐ/☭)`);
    if (!isSurface) continue;
    if (OBLIQUE.test(content)) errors.push(`${path}: font-style: oblique заборонено як хаотичну типографіку`);
    if (MULTI_SHADOW.test(content)) errors.push(`${path}: багатотіньовий text-shadow-рецепт (≥4 тіней) заборонено`);
    if (TILT.test(content)) errors.push(`${path}: поворот/нахил (rotate/skew) у CSS або шаблоні заборонено`);
  }
  return errors;
}
