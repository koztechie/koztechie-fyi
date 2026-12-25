// Контракт етапу 087: чотири ролові системні шрифтові стеки без вебшрифтів,
// із кирилицею й латиницею на Linux, Windows, macOS та Android.
// Механічні вимоги — точні сигнатури; фактична кирилична підтримка на Linux
// перевіряється дрилом через fontconfig (fc-match :lang=ru).

export const FONT_ROLES = {
  "--font-display": {
    generic: "serif",
    requires: ['"Palatino Linotype"', '"Noto Serif"'],
  },
  "--font-text": {
    generic: "serif",
    requires: ['"Noto Serif"', '"Palatino Linotype"'],
  },
  "--font-ui": {
    generic: "sans-serif",
    requires: ["system-ui", '"Segoe UI"'],
  },
  "--font-mono": {
    generic: "monospace",
    requires: ['"Cascadia Mono"', '"Noto Sans Mono"'],
  },
};

const FORBIDDEN_FAMILIES = /@font-face|\bui-serif\b|\bui-monospace\b|Georgia|Times New Roman|Source Serif 4|Inter Tight|IBM Plex Mono|JetBrains Mono/i;
const WEBFONT_REFS = /@font-face|fonts\.googleapis\.com|fonts\.gstatic\.com|\.woff2?\b|\.ttf\b|\.otf\b/i;

export function auditSystemFontStacks(css) {
  const errors = [];
  const declarations = {};
  for (const [role, rule] of Object.entries(FONT_ROLES)) {
    const match = css.match(new RegExp(`${role}\\s*:\\s*([^;]+);`, "i"));
    if (!match) {
      errors.push(`${role}: відсутній стек`);
      continue;
    }
    const stack = match[1].trim();
    declarations[role] = stack;
    const tokens = stack.split(",").map((part) => part.trim()).filter(Boolean);
    if (tokens.at(-1) !== rule.generic) {
      errors.push(`${role}: останній токен має бути ${rule.generic}, отримано «${tokens.at(-1)}»`);
    }
    for (const required of rule.requires) {
      if (!tokens.includes(required)) errors.push(`${role}: відсутня обов'язкова платформна гарнітура ${required}`);
    }
    const forbidden = stack.match(FORBIDDEN_FAMILIES);
    if (forbidden) {
      errors.push(`${role}: заборонена гарнітура або директива «${forbidden[0]}» (етап 087 — лише стабільні системні стекі)`);
    }
  }
  return { errors, declarations };
}

export function auditNoWebfontReferences(files) {
  const errors = [];
  for (const { path, content } of files) {
    if (WEBFONT_REFS.test(content.replace(/\/\*[\s\S]*?\*\//g, ""))) {
      errors.push(`${path}: виявлено вебшрифт або @font-face (етап 087 — лише системні стекі)`);
    }
  }
  return errors;
}

export function stackFamilies(stack) {
  return stack.split(",").map((part) => part.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
}
