// Контракт етапу 090: обмежений набір відступів, рольовий вертикальний ритм
// і розділення змістових блоків простором та лініями, а не картками.

export const SPACE_TOKENS = ["--s1", "--s2", "--s3", "--s4", "--s6", "--s8", "--s12", "--s16", "--s24"];
export const SPACE_STEPS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6];
export const SPACE_ROLES = ["--space-inline", "--space-item", "--space-block", "--space-section", "--space-page"];

export function auditSpaceSystem(files) {
  const errors = [];
  const core = files.find((file) => file.path.endsWith("/core.css"))?.content.replace(/\/\*[\s\S]*?\*\//g, "") ?? "";
  const layout = files.find((file) => file.path.endsWith("/layout.css"))?.content.replace(/\/\*[\s\S]*?\*\//g, "") ?? "";

  for (const role of SPACE_ROLES) {
    const value = core.match(new RegExp(`${role}\\s*:\\s*var\\(--s(?:1|2|3|4|6|8|12|16|24)\\)\\s*;`))?.[0];
    if (!value) errors.push(`${role}: має бути алиасом одного з кроків --s* у core.css`);
  }
  if (!/--leading\s*:\s*\d+(?:\.\d+)?\s*;/.test(core)) {
    errors.push("core.css: відсутній токен вертикального ритму --leading");
  }
  for (const token of SPACE_TOKENS) {
    if (!core.includes(`${token}:`)) {
      errors.push(`core.css: відсутній крок відступу ${token}`);
    }
  }
  if (!/border-(?:top|bottom)\s*:/.test(layout)) {
    errors.push("layout.css: відсутні лінійні роздільники (border-top/bottom)");
  }

  for (const { path, content } of files) {
    const clean = content.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const property of ["box-shadow", "border-radius"]) {
      if (new RegExp(`\\b${property}\\s*:`).test(clean)) {
        errors.push(`${path}: ${property} заборонено — блоки не оформлюються як картки`);
      }
    }
    for (const match of clean.matchAll(/\b(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z-]+)?\s*:\s*([^;}]+)/g)) {
      const value = match[1];
      if (value.includes("clamp(") || value.includes("var(")) continue;
      for (const rem of value.matchAll(/\b(\d+(?:\.\d+)?)rem\b/g)) {
        if (!SPACE_STEPS.includes(Number.parseFloat(rem[1]))) {
          errors.push(`${path}: відступ ${rem[1]}rem поза шкалою ${SPACE_STEPS.join(", ")}rem`);
        }
      }
    }
  }
  return errors;
}
