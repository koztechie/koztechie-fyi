#!/usr/bin/env node
// validate-content.mjs: валідатор контенту ВУЗОЛ-0
// Перевіряє: обов'язкові поля, ISO-дати, довжини, tags ≤ 5, slug, entry, translation_status, consent.
// Використання: node scripts/validate-content.mjs content/

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dirPath = process.argv[2];

if (!dirPath) {
  console.error("Використання: node scripts/validate-content.mjs <тека_контенту>");
  process.exit(1);
}

const absDir = resolve(dirPath);
let files;

try {
  files = walkDir(absDir).filter((f) => f.endsWith(".md"));
} catch (err) {
  console.error(`Не вдалося прочитати теку: ${absDir}`);
  console.error(err.message);
  process.exit(1);
}

if (files.length === 0) {
  console.log("Файлів .md не знайдено.");
  process.exit(0);
}

// Словники (крок 119): канонічні списки — єдине джерело правди
// (content-model.md §3.2: «Заголовки секцій через словники,
// валідатор перевіряє порядок і наявність»).
// Fallback — вбудовані значення: валідатор лишається автономним.
const here = dirname(fileURLToPath(import.meta.url));
const stringsPath = join(here, "..", "src", "_data", "strings");
const loadJson = (name) => {
  const p = join(stringsPath, name);
  if (!existsSync(p)) return null;
  try {
    return JSON.parse(readFileSync(p, "utf-8"));
  } catch {
    return null;
  }
};
const stringsUk = loadJson("uk.json");
const stringsEn = loadJson("en.json");
const stringsSource = stringsUk ? "словники" : "вбудовані значення";

// Допустимі значення
const VALID_LANG = ["uk", "en"];
const VALID_TRANSLATION = ["complete", "partial", "not_planned"];
const VALID_WARNING = stringsUk?.post?.warnings
  ? Object.keys(stringsUk.post.warnings)
  : ["війна", "здоровʼя", "травма", "смерть", "залежність"];
const VALID_LAYOUT = [
  "page.njk",
  "post.njk",
  "case.njk",
  "cemetery-entry.njk",
  "project.njk",
  "poetry.njk",
  "list.njk",
  "home.njk",
  "stub.njk",
  "now.njk",
];
// Секції кейсу за мовою (content-model §3.2): uk-кейс — українські заголовки,
// en-кейс — англійські. Словники — єдине джерело порядку та складу.
const FALLBACK_CASE_SECTIONS = [
  "Роль",
  "Період",
  "Завдання",
  "Рішення",
  "Що пішло не так",
  "Що зробив би інакше",
  "Висновки",
];
const caseSectionsFor = (lang) =>
  (lang === "en" ? stringsEn?.case_sections : stringsUk?.case_sections) || FALLBACK_CASE_SECTIONS;

let totalErrors = 0;
let totalWarnings = 0;

console.log("=== VALIDATE-CONTENT ===");
console.log(`Тека: ${absDir}`);
console.log(`Файлів: ${files.length}`);
console.log(`Канонічні списки: ${stringsSource}`);
console.log("");

for (const file of files) {
  const content = readFileSync(file, "utf-8");
  const relPath = file.replace(absDir + "/", "");
  const errors = [];
  const warnings = [];

  // Парсимо front matter
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fmMatch) {
    errors.push("Немає YAML front matter");
    totalErrors += errors.length;
    report(relPath, errors, warnings);
    continue;
  }

  const fm = parseYaml(fmMatch[1]);
  const body = content.slice(fmMatch[0].length);
  const filename = basename(file, ".md");

  // lang зі шляху як fallback: directory data (крок 120) теж виводить мову
  // з tekи content/{uk,en}/. Валідатор бачить лише front matter.
  if (!fm.lang) {
    if (relPath.startsWith("uk/")) fm.lang = "uk";
    else if (relPath.startsWith("en/")) fm.lang = "en";
  }

  // Визначаємо тип за шляхом
  const type = detectType(relPath, fm);

  // 1. Обов'язкові поля за типом
  const required = getRequiredFields(type);
  for (const field of required) {
    if (fm[field] === undefined || fm[field] === null || fm[field] === "") {
      errors.push(`Відсутнє обов'язкове поле: ${field}`);
    }
  }

  // 2. lang
  if (fm.lang && !VALID_LANG.includes(fm.lang)) {
    errors.push(`lang: недопустиме значення «${fm.lang}» (має бути uk/en)`);
  }

  // 3. translation_status
  if (fm.translation_status && !VALID_TRANSLATION.includes(fm.translation_status)) {
    errors.push(`translation_status: недопустиме значення «${fm.translation_status}»`);
  }

  // 4. translation_status: complete без en-файлу
  if (fm.translation_status === "complete" && fm.lang === "uk") {
    const enFile = file.replace("/uk/", "/en/");
    try {
      statSync(enFile);
    } catch {
      errors.push("translation_status: complete, але en-файл не існує");
    }
  }

  // 4б. Заборона автоматичної публікації неперевірених перекладів (етап 074).
  // Чутливі матеріали: маніфести (теги manifest/manifesto), правові умови
  // (privacy), поезія. en-версія з translation_status: complete вимагає
  // translation_reviewed: true — інакше публікація заборонена
  // (validate входить у qa:all: pre-commit і CI).
  const SENSITIVE_TAGS = ["manifest", "manifesto"];
  const isSensitive =
    /^en\/pages\/(manifest|privacy|nichlyst-privacy)\.md$/.test(relPath) ||
    relPath.startsWith("en/poetry/") ||
    (Array.isArray(fm.tags) && fm.tags.some((t) => SENSITIVE_TAGS.includes(t)));
  if (
    fm.lang === "en" &&
    fm.translation_status === "complete" &&
    isSensitive &&
    fm.translation_reviewed !== true
  ) {
    errors.push(
      "неперевірений переклад чутливого матеріалу: потрібно translation_reviewed: true (маніфести, правові умови, поезія — етап 074)"
    );
  }
  if (fm.translation_reviewed !== undefined && fm.translation_reviewed !== true) {
    errors.push(`translation_reviewed: має бути true або відсутнє, отримано «${fm.translation_reviewed}»`);
  }

  // 5. content_warning
  if (fm.content_warning !== undefined) {
    const contentWarnings = Array.isArray(fm.content_warning)
      ? fm.content_warning
      : [fm.content_warning];
    if (
      contentWarnings.length === 0 ||
      contentWarnings.some((warning) =>
        typeof warning !== "string" || !VALID_WARNING.includes(warning)
      )
    ) {
      errors.push(`content_warning: недопустиме значення «${JSON.stringify(fm.content_warning)}»`);
    }
  }

  // 6. layout
  if (fm.layout && !VALID_LAYOUT.includes(fm.layout)) {
    errors.push(`layout: недопустиме значення «${fm.layout}»`);
  }
  if (fm.structured_data && fm.structured_data !== "nichlyst") {
    errors.push(`structured_data: недопустиме значення «${fm.structured_data}»`);
  }

  // 7. Дати (ISO 8601)
  const dateFields = ["date", "updated", "written"];
  for (const field of dateFields) {
    if (fm[field] && !/^\d{4}-\d{2}-\d{2}$/.test(String(fm[field]))) {
      errors.push(`${field}: не ISO 8601 («${fm[field]}»)`);
    }
  }
  // 7б. updated ≥ date (етап 075): оновлення не може передувати першій публікації.
  if (fm.date && fm.updated && /^\d{4}-\d{2}-\d{2}$/.test(String(fm.date)) &&
      /^\d{4}-\d{2}-\d{2}$/.test(String(fm.updated)) && String(fm.updated) < String(fm.date)) {
    errors.push(`updated (${fm.updated}) раніше за date (${fm.date}) — порушення §3.1.1`);
  }
  if (fm.written_period !== undefined && typeof fm.written_period !== "string") {
    errors.push(`written_period: має бути рядком («${fm.written_period}»)`);
  }
  if (fm.written && fm.written_period) {
    errors.push("written і written_period не можна задавати одночасно");
  }

  // 8. Довжини
  if (fm.title && fm.title.length > 200) {
    errors.push(`title: занадто довгий (${fm.title.length} символів, максимум 200)`);
  }
  if (fm.summary && fm.summary.length > 160) {
    errors.push(`summary: занадто довгий (${fm.summary.length} символів, максимум 160)`);
  } else if (fm.summary && fm.summary.length > 155) {
    // PLAN 146: meta description ≤ 155. content-model §8 дозволяє 160 для
    // summary — перевищення 155–160 валідне за моделлю, але ламає бюджет
    // meta description. Попередження, не помилка.
    warnings.push(`summary: ${fm.summary.length} символів — більше 155 для meta description (PLAN 146)`);
  }

  // 9. tags ≤ 5
  if (fm.tags && Array.isArray(fm.tags) && fm.tags.length > 5) {
    errors.push(`tags: ${fm.tags.length} тегів (максимум 5)`);
  }

  // 10. slug
  if (fm.slug && /\d{4}|\d{2}-\d{2}|\d{4}-\d{2}/.test(fm.slug)) {
    errors.push(`slug: містить цифри дати («${fm.slug}»)`);
  }

  // 11. entry (унікальність перевіряється окремо)
  if (fm.entry !== undefined && !Number.isInteger(Number(fm.entry))) {
    errors.push(`entry: не ціле число («${fm.entry}»)`);
  }

  // 12. Кейс: consent
  if (type === "case" && !fm.consent) {
    errors.push("Кейс: відсутнє поле consent (письмова згода роботодавця)");
  }

  // 13. Кейс: 7 секцій (за мовою файлу)
  if (type === "case") {
    for (const section of caseSectionsFor(fm.lang)) {
      if (!body.includes(`## ${section}`)) {
        errors.push(`Кейс: відсутня секція «${section}»`);
      }
    }
  }

  // 14. Кладовище: epitaph — одне речення
  if (type === "cemetery" && fm.epitaph) {
    const sentences = fm.epitaph.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    if (sentences.length > 1) {
      warnings.push(`epitaph: ${sentences.length} речень (має бути одне)`);
    }
  }

  // 15. draft
  if (fm.draft !== undefined && typeof fm.draft !== "boolean") {
    errors.push(`draft: не boolean («${fm.draft}»)`);
  }

  // 16. Порожній body — лише для типів, де тіло є контентом.
  // Лейаут-генеровані сторінки (section, home) та сторінки з секціями
  // з front matter (page/now) легітимно без тіла — не шумимо.
  if (body.trim().length === 0 && ["post", "case", "poem", "cemetery", "unknown"].includes(type)) {
    warnings.push("Тіло файлу порожнє");
  }

  totalErrors += errors.length;
  totalWarnings += warnings.length;

  if (errors.length > 0 || warnings.length > 0) {
    report(relPath, errors, warnings);
  }
}

// Перевірка унікальності entry
console.log("");
console.log("--- Унікальність entry ---");
const entries = new Map();
for (const file of files) {
  const content = readFileSync(file, "utf-8");
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fmMatch) continue;
  const fm = parseYaml(fmMatch[1]);
  if (fm.entry !== undefined && !basename(file).startsWith("_")) {
    const relPath = file.replace(absDir + "/", "");
    // Переклад зберігає той самий entry (design-system §7.1.1): uk/blog/x.md
    // і en/blog/x.md — не дублікат. Нормалізація прибирає мовний префікс.
    // `_`-файли (content/_template-*.md) — шаблони з плейсхолдерами, не контент:
    // їхні однакові `entry: 0` не є дублікатом (етап 068).
    const normalized = relPath.replace(/^(uk|en)\//, "");
    if (entries.has(fm.entry)) {
      const prev = entries.get(fm.entry);
      if (prev.normalized === normalized && prev.rel !== relPath) {
        // Це переклад — пропускаємо
      } else {
        console.log(`❌ entry ${fm.entry}: дублікат (${prev.rel} і ${relPath})`);
        totalErrors++;
      }
    } else {
      entries.set(fm.entry, { rel: relPath, normalized });
    }
  }
}
if (entries.size > 0) {
  console.log(`✅ entry: ${entries.size} унікальних значень`);
}

// Підсумок
console.log("");
console.log("=== ПІДСУМОК ===");
console.log(`Файлів: ${files.length}`);
console.log(`Помилок: ${totalErrors}`);
console.log(`Попереджень: ${totalWarnings}`);
console.log("");

if (totalErrors > 0) {
  console.log("РЕЗУЛЬТАТ: помилки знайдено");
  process.exit(1);
} else {
  console.log("РЕЗУЛЬТАТ: все чисто");
  process.exit(0);
}

// Допоміжні функції

function walkDir(dir) {
  const results = [];
  const list = readdirSync(dir);
  for (const item of list) {
    const full = join(dir, item);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function parseYaml(yaml) {
  const result = {};
  const lines = yaml.split("\n");
  for (const line of lines) {
    const match = line.match(/^(\w+):\s*(.*)$/);
    if (match) {
      const key = match[1];
      let value = match[2].trim();
      // Прибираємо лапки
      value = value.replace(/^["']|["']$/g, "");
      // Парсимо масиви
      if (value.startsWith("[") && value.endsWith("]")) {
        value = value
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean);
      }
      // Парсимо boolean
      if (value === "true") value = true;
      if (value === "false") value = false;
      // Парсимо числа
      if (/^\d+$/.test(value)) value = parseInt(value, 10);
      result[key] = value;
    }
  }
  return result;
}

function detectType(relPath, fm) {
  // Index-файли: головна (корінь мови) та індекси розділів — раніше за тецю
  // (bo /blog/index.md не є записом).
  const isIndex = /(^|\/)index\.md$/.test(relPath);
  if (isIndex && /^uk\/index\.md$|^en\/index\.md$/.test(relPath)) return "home";
  if (isIndex && /\/(blog|practice|cemetery|poetry)\//.test(relPath)) return "section";
  if (relPath.includes("/cemetery/")) return "cemetery";
  if (relPath.includes("/practice/")) return "case";
  if (relPath.includes("/poetry/")) return "poem";
  if (relPath.includes("/blog/")) return "post";
  if (["page.njk", "project.njk", "now.njk"].includes(fm.layout)) return "page";
  return "unknown";
}

function getRequiredFields(type) {
  const base = ["title", "lang", "translation_status"];
  switch (type) {
    case "post":
      return [...base, "slug", "entry", "date", "summary"];
    case "case":
      return [...base, "slug", "entry", "date", "summary", "consent"];
    case "cemetery":
      return [...base, "slug", "entry", "date", "period", "cause", "epitaph"];
    case "poem":
      return [...base, "slug", "entry", "date", "first_published"];
    case "page":
      return [...base, "layout", "updated"];
    case "section":
      // content-model §2 (Розділ): title, lang, updated. translation_status — «—».
      return ["title", "lang", "updated"];
    case "home":
      // Головна: тип поза таблицею (§1: десять типів). Мінімум — title + lang.
      return ["title", "lang"];
    default:
      return base;
  }
}

function report(relPath, errors, warnings) {
  console.log(`--- ${relPath} ---`);
  for (const err of errors) {
    console.log(`  ❌ ${err}`);
  }
  for (const warn of warnings) {
    console.log(`  ⚠️  ${warn}`);
  }
}
