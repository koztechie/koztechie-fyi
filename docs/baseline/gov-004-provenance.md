# GOV-004. Build provenance службових файлів (Independent Web Program v3, Фаза 0)

**Дата:** 2026-12-27. **Ревізія:** `e67fd9d8e7e3d26fb6e6d4f1bd202c725272049f`.
**Метод:** простеження шляху source → `eleventy.config.js` (passthrough, collections, permalink) → `typography.mjs` / `optimize-og.mjs` / `bundle-styles.mjs` → `postbuild.mjs` → `dist/`, звірка розмірів source/dist і маркерів згенерованих блоків.

## 1. Файли `static/root/*` (passthrough `{"static/root": "/"}`)

| Source | Механізм | Output `dist/` | Source → dist (Б) | Власник |
|---|---|---|---:|---|
| `static/root/_headers` | passthrough → `optimize-og.mjs` вставляє CSP-хеш inline-стилю `favicon.svg` у `style-src` | `/_headers` | 1670 → 1724 | базовий текст + 1 детермінований patch |
| `static/root/humans.txt` | passthrough | `/humans.txt` | 209 → 209 | 1:1 |
| `static/root/_redirects` | passthrough → `postbuild.mjs` замінює блок між `# START/END generated directory-index redirects (T-6.1)` | `/_redirects` | 3844 → 7892 | базовий текст + 65 directory-index 301 і 2 статуси 404 |
| `static/root/robots.txt` | passthrough | `/robots.txt` | 1384 → 1384 | 1:1 |
| `static/root/.well-known/security.txt` | passthrough | `/.well-known/security.txt` | 373 → 373 | 1:1 |

## 2. Генеровані endpoint-и

| Endpoint | Source | Механізм | Власник |
|---|---|---|---|
| `/sitemap.xml` | `src/sitemap.njk` + `collections.publicPages` | Eleventy | 1 |
| `/feed.xml`, `/en/feed.xml` | `src/feed.njk` + `feedLangs` + `collections` | Eleventy pagination | 1 |
| `/site.webmanifest` | `src/site.webmanifest.njk` + `themeColors` | Eleventy permalink | 1 |
| `/favicon.svg` | `src/favicon.svg.njk` + `themeColors` | Eleventy permalink; CSP-хеш у `_headers` від `optimize-og.mjs` | 1 (+ похідний хеш) |
| `/404.html`, `/en/404.html` | `src/404.njk`, `src/en/404.njk` | Eleventy | 1 |
| 64 HTML-сторінки | `src/templates/*.njk`, `content/**/*.md`, `src/{404,en/404}.njk` | Eleventy layouts + `scroll-labels` transform | 1 |
| `/styles/site.<sha12>.css` | `src/styles/{core,layout,components,themes}.css` | `bundle-styles.mjs` (конкатенація + fingerprint) | 1 |
| `/styles/print.<sha12>.css` | `src/styles/print.css` | `bundle-styles.mjs` (fingerprint) | 1 |
| `/favicon.ico`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png` | `scripts/optimize-og.mjs` (спрощене SVG: диск + втулка) | PNG8-рендер | 1 |
| `/og/*.svg`, `/og/*-v2.png` | `static/og/*` → passthrough → `optimize-og.mjs` підстановка `{{THEME_*}}` + PNG8 | 1 ланцюг | 1 |
| `/img/*` | `static/img/*` | passthrough | 1 |
| `/nichlyst/*` | `static/nichlyst/*` | passthrough | 1 |
| `/version.json` | `scripts/postbuild.mjs` (`build-provenance.mjs`) | запис `sha` + `epoch` | 1 |

## 3. Redirect rules і постобробка

- `eleventy.config.js`: 4 passthrough-мапи з неперетинними вихідними каталогами (`static/root`, `static/img`, `static/og`, `static/nichlyst`), 9 колекцій, transform `scroll-labels`.
- `scripts/postbuild.mjs`: прибирає `.gitkeep` з `dist`, пише `version.json`, детерміновано оновлює блок directory-index 301/404 у `_redirects` (65 + 2 правила), у не-production контекстах додає `X-Robots-Tag: noindex` у `_headers` (зараз `CONTEXT` немає → production, без noindex).
- `scripts/optimize-og.mjs`: рендерить OG-картки й іконки, перевіряє схеми, вставляє CSP-хеш у `_headers`.

## 4. Висновок про дублі

Жоден output не створюється двома незалежними генераторами. Два службові файли (`_headers`, `_redirects`) мають **базовий текст із `static/root/*` і один детермінований patch** від відомого генератора (CSP-хеш; блок із маркерами START/END). `check:determinism` підтверджує ідентичність двох послідовних збірок. Канонічний конвеєр — єдиний (`package.json scripts.build`); паралельних competing механізмів немає (`test:build-integration`).

**Статус:** PROVENANCE VERIFIED; можна переходити до GOV-005.
