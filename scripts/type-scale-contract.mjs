// Контракт етапу 088: канонічна типографічна шкала без блокування масштабування.
// Усі розміри в rem / clamp(rem, ..., rem); мінімум для підписів і машинних
// даних — 0.875rem (14px); viewport не блокує zoom.

export const TYPE_ROLES = ["--type-display", "--type-h2", "--type-h3", "--type-h4", "--type-lead", "--type-body", "--type-caption", "--type-data"];
const ADAPTIVE_ROLES = new Set(["--type-display", "--type-h2", "--type-lead"]);
const MIN_REM = 0.875;

export function auditTypeScale(coreCss) {
  const errors = [];
  const source = coreCss.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const role of TYPE_ROLES) {
    const match = source.match(new RegExp(`${role}\\s*:\\s*([^;]+);`));
    if (!match) {
      errors.push(`${role}: відсутній токен шкали`);
      continue;
    }
    const value = match[1].trim();
    if (/\b\d+(?:\.\d+)?px\b/.test(value)) {
      errors.push(`${role}: px у типографічній шкалі заборонено (${value})`);
    }
    if (ADAPTIVE_ROLES.has(role) && !value.includes("clamp(")) {
      errors.push(`${role}: має бути адаптивним clamp(), отримано «${value}»`);
    }
    if (ADAPTIVE_ROLES.has(role) && !/clamp\([^;]*rem[^;]*vw/.test(value)) {
      errors.push(`${role}: clamp має поєднувати rem-межі з vw-середньою для масштабування`);
    }
  }
  for (const match of source.matchAll(/--text-(?:sm|base|lg|xl)\s*:\s*([^;]+);/g)) {
    if (!/^\d+(?:\.\d+)?rem$/.test(match[1].trim())) {
      errors.push(`базовий крок тексту «${match[1].trim()}» має бути в rem`);
    }
  }
  return errors;
}

export function auditMeasure(coreCss) {
  const errors = [];
  const source = coreCss.replace(/\/\*[\s\S]*?\*\//g, "");
  const baseValue = source.match(/:root\s*\{[^}]*?--measure\s*:\s*(\d+(?:\.\d+)?)rem/)?.[1];
  const enValue = source.match(/:root\[lang="en"\]\s*\{[^}]*?--measure\s*:\s*(\d+(?:\.\d+)?)rem/)?.[1];
  const base = Number.parseFloat(baseValue ?? "NaN");
  const en = Number.parseFloat(enValue ?? "NaN");
  if (!(base >= 40 && base <= 46)) {
    errors.push(`--measure: ${baseValue ?? "відсутній"} поза виміряним діапазоном 40–46rem (60–75 символів)`);
  }
  if (!(en >= 40 && en <= base)) {
    errors.push(`:root[lang="en"] --measure: ${enValue ?? "відсутній"} має бути 40–${baseValue ?? "base"}rem (коригування за мовою)`);
  }
  return errors;
}

export function auditTypeUsage(files, baseMarkup) {
  const errors = [];
  for (const { path, content } of files) {
    const clean = content.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const match of clean.matchAll(/(?:^|[;{])\s*(?:font-size|font)\s*:\s*([^;}]+)/g)) {
      const value = match[1];
      if (/\b\d+(?:\.\d+)?px\b/.test(value)) {
        errors.push(`${path}: px у розмірі тексту (${value.trim()}) — блокує масштабування`);
      }
      const small = value.match(/\b0\.(\d+)rem\b/g);
      if (small) {
        for (const token of small) {
          if (Number.parseFloat(token) < MIN_REM) {
            errors.push(`${path}: текст ${token} менший за ${MIN_REM}rem (14px) — підписи й дані мають бути читабельними`);
          }
        }
      }
    }
  }
  const viewport = baseMarkup.match(/<meta\s+name="viewport"\s+content="([^"]*)"/i)?.[1] ?? "";
  if (/maximum-scale|user-scalable\s*=\s*no/i.test(viewport)) {
    errors.push("base.njk: viewport блокує масштабування (maximum-scale / user-scalable=no)");
  }
  if (!/width=device-width/.test(viewport)) {
    errors.push("base.njk: viewport не має width=device-width");
  }
  if (!/-webkit-text-size-adjust\s*:\s*100%/.test(files.find((file) => file.path.endsWith("core.css"))?.content ?? "")) {
    errors.push("core.css: потрібно -webkit-text-size-adjust: 100%");
  }
  return errors;
}
