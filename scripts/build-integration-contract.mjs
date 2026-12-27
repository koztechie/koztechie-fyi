// Контракт етапу 111: інтеграція шаблонів зі збіркою.
// Один послідовний ланцюг і по одному власнику для фінгерпринтів CSS,
// version.json, PNG8-оптимізації та passthrough; без паралельних механізмів.

const BUILD_STEPS = [
  "validate-strings.mjs", "sync-palette-ratios.mjs", "eleventy",
  "typography.mjs --fix", "optimize-og.mjs", "bundle-styles.mjs", "postbuild.mjs",
];
const PASSTHROUGH = ["static/root", "static/img", "static/og", "static/nichlyst"];

export function auditBuildIntegration({ packageJson, config, scripts, htmlPages, distStyles }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };
  const build = packageJson?.scripts?.build ?? "";

  let cursor = -1;
  for (const step of BUILD_STEPS) {
    const index = build.indexOf(step);
    if (index <= cursor) {
      errors.push(`package.json build: крок «${step}» відсутній або поза порядком`);
      break;
    }
    cursor = index;
  }
  require(!/&&\s*node\s+scripts\/(?:bundle-styles|optimize-og|postbuild)\.mjs\s*&\s*node/.test(build),
    "build не може запускати механізми паралельно");

  for (const dir of PASSTHROUGH) {
    require(config.includes(`{"${dir}":`), `eleventy.config.js: відсутній passthrough «${dir}»`);
  }
  require(new Set(PASSTHROUGH).size === PASSTHROUGH.length, "passthrough має унікальні вихідні каталоги");
  require(config.includes('addTransform("scroll-labels"'), "eleventy.config.js: відсутній transform scroll-labels");
  require(config.includes('addCollection("latestEntries"'), "eleventy.config.js: відсутні колекції");

  const producers = Object.entries(scripts).filter(([name]) =>
    !name.endsWith("-contract.mjs") && !name.startsWith("drill-"));
  require(scripts["bundle-styles.mjs"]?.includes("createHash") && !scripts["optimize-og.mjs"]?.includes('href="/styles/'),
    "CSS-фінгерпринти має робити лише bundle-styles.mjs");
  require(/writeFileSync\([^)]*version\.json/.test(scripts["postbuild.mjs"] ?? "")
    && !producers.some(([name, code]) => name !== "postbuild.mjs" && /writeFileSync\([^)]*version\.json/.test(code)),
    "version.json має записувати лише postbuild.mjs");
  require(/PNG8:\$\{/.test(scripts["optimize-og.mjs"] ?? "")
    && !producers.some(([name, code]) => name !== "optimize-og.mjs" && /PNG8:\$\{/.test(code)),
    "PNG8-квантування має робити лише optimize-og.mjs");

  for (const { path, content } of htmlPages) {
    for (const css of content.matchAll(/href="\/styles\/((?:site|print)\.[a-f0-9]{12}\.css)"/g)) {
      require(distStyles.has(css[1]), `dist/${path}: активний CSS ${css[1]} відсутній у dist/styles`);
    }
  }
  return errors;
}
