# ARC-001. Класифікація ресурсів (Independent Web Program v3, Фаза 1)

**Дата:** 2026-12-28. **Ревізія:** main після GOV-007. **Підстава:** `docs/baseline/gov-003-production-inventory.md`, `docs/baseline/gov-004-provenance.md`, `docs/DECISIONS.md` §91.

Кожен ресурс належить до рівно одного класу. Джерело правди для шляхів — `eleventy.config.js`, `scripts/postbuild.mjs`, `scripts/optimize-og.mjs`, `scripts/bundle-styles.mjs`; для фактичного production-стану — `GOV-003`.

## 1. Domain well-known resources

| Source | Build path | Output URL | Відповідальний |
|---|---|---|---|
| `static/root/.well-known/security.txt` | `addPassthroughCopy({"static/root": "/"})` → `dist/.well-known/security.txt` | `/.well-known/security.txt` | **Автор** — політика RFC 9116, Contact/Expires/Policy; **агент** — перевірка `npm run email-dns-gate` (G-01) і GET/HEAD у `GOV-003`. |

Інші ресурси з передбачуваними доменними адресами додаються лише за окремим рішенням; вигадані файли не створюються (`DOM-009`).

## 2. Root static resources

| Source | Build path | Output URL | Відповідальний |
|---|---|---|---|
| `static/root/humans.txt`, `robots.txt` | passthrough 1:1 | `/humans.txt`, `/robots.txt` | **Автор** — точність і crawler-політика; **агент** — аудит без перепису без policy review. |
| `static/root/_headers` | passthrough → `optimize-og.mjs` вставляє CSP-хеш у `style-src` | `/_headers` (не публічний endpoint) | **Автор** — заголовки й AI-політика; **агент** — єдиний детермінований patch, `postbuild.mjs` для noindex у не-production. |
| `static/root/_redirects` | passthrough → `postbuild.mjs` замінює блок START/END | `/_redirects` (конфігурація Netlify) | **Автор** — маршрутна політика; **агент** — 65 directory-index 301 + 2 статуси 404, перевірка на дублі. |
| `src/site.webmanifest.njk`, `src/favicon.svg.njk` + `themeColors` | Eleventy permalink | `/site.webmanifest`, `/favicon.svg` | **Агент** — збірка й контраст палітри; **автор** — затвердження ідентичності. |
| `scripts/optimize-og.mjs` (спрощене SVG: диск + втулка) | PNG8-рендер | `/favicon.ico`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png` | **Агент** — відтворюваний рендер; **автор** — затвердження знака. |
| `llms.txt`, `carbon.txt` | Не існують | Не опубліковані | **Автор** — окремі рішення `AI-004`/`SUS-005` за §91; до рішення не створювати. |

## 3. Generated feeds and indexes

| Source | Build path | Output URL | Відповідальний |
|---|---|---|---|
| `src/sitemap.njk` + `collections.publicPages` | Eleventy | `/sitemap.xml` | **Агент** — автоперевірка після кожного нового маршруту; **автор** — перелік індексованих сторінок. |
| `src/feed.njk` + `feedLangs` + колекції | Eleventy pagination | `/feed.xml`, `/en/feed.xml` | **Агент** — валідація RSS, autodiscovery, `noai, noimageai`; **автор** — політика синдикації. |
| JSON Feed, Atom, OPML | Не існують | Не опубліковані | **Автор** — `FEED-004`/`FEED-005`: не створювати автоматично. |

## 4. Editorial pages

| Source | Build path | Output URL | Відповідальний |
|---|---|---|---|
| `content/{uk,en}/pages/*.md` + `src/templates/{page,now,project,home,stub}.njk` | Eleventy layouts + `scroll-labels` | `/`, `/about/`, `/now/`, `/contact/`, `/privacy/`, `/colophon/`, `/accessibility/`, `/funding/`, `/manifest/`, `/projects/`, `/nichlyst/`, `/nichlyst/privacy/` та `/en/*` | **Автор** — факти й тексти (межі `GOV-006`, `docs/facts.md`); **агент** — шаблони, l10n-паритет, QA. |
| `content/{uk,en}/{blog,practice,cemetery,poetry}/*.md` + відповідні `.njk` | Eleventy | `/blog/[slug]/`, `/practice/[slug]/`, `/cemetery/[slug]/`, `/poetry/[slug]/` та `/en/*` | **Автор** — контент і дозвіл на публікацію; **агент** — валідація, slug, дати, індексація. |
| Заплановані `/ideas/`, `/blogroll/`, `/uses/`, `/accountability/`, `/anti-roadmap/`, `/fork/`, `/download/` | Ще не існують | 404 | **Автор** — рішення про створення й межі; **агент** — реалізація після наявності контенту й у межах `ARC-002`/`ARC-003`. |

## Висновок

Жоден ресурс не належить до двох класів і не має двох незалежних генераторів (`GOV-004`, `test:build-integration`). Класи 1–2 обслуговуються переважно з `static/root/*` + детермінованих patch-ів, клас 3 — з колекцій Eleventy, клас 4 — з `content/**` і шаблонів. Відповідальність розділена за принципом: **автор** володіє політикою, фактами й дозволом на публікацію; **агент** володіє відтворюваною збіркою, перевірками й доказами.

**Статус:** APPROVED (`ARC-001`, 2026-12-28).
