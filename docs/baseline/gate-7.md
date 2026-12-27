# GATE VII — «фронтенд без залежності» (етап 112)

**Дата перевірки:** 2026-12-27.
**Ревізія:** `c4bd507` (етапи 097–112, одна ревізія).
**Статус:** пройдено.

**Умова брами** (план етапу 112): `npm run build && npm run qa:all` проходить; у публічних сторінках немає виконуваного JavaScript; структура працює без CSS; нових npm-пакетів не додано без окремого рішення.

**Метод:** фактичний прогон збірки й повного QA, інвентаризація всіх `<script>` у `dist`, браузерний аудіт без CSS (блокування `.css` і видалення `<style>`/`<link rel="stylesheet">`), порівняння `package.json` dependencies/devDependencies із початком Фази VII (`1c68666^`).

---

## Перевірка 1. Збірка та QA

<badge color="success">Пройдено</badge>

`npm run build` → 0; `npm run qa:all` → 0 (усі гейти, включно з контрактами етапів 097–111: `base-layout`, `base-styles`, `layout-geometry`, `semantic-header`, `functional-footer`, `open-index`, `proof`, `status-component`, `limitations`, `code-examples`, `adaptive-tables`, `print-styles`, `build-integration`). CI: Build and site checks ×2 і Measured quality budgets ×2 — SUCCESS.

## Перевірка 2. Без виконувального JavaScript

<badge color="success">Пройдено</badge>

У 66 HTML-сторінках `dist` — **28 `<script>`**, усі з `type="application/ld+json"` (дані JSON-LD для `Person`, `WebSite`, `BlogPosting`, `VideoGame`). Виконуваних скриптів, інлайн-обробників `on*`, зовнішніх JS і JS-бібліотек підсвічування чи перемикачів: **0**. Підтверджується post-deploy smoke («виконуваних script 0») і контрактами `code-example-contract.mjs` / `semantic-header-contract.mjs`.

## Перевірка 3. Структура без CSS

<badge color="success">Пройдено</badge>

Браузерний аудіт із заблокованими CSS-запитами й видаленими `<style>`/`<link rel="stylesheet">` на 5 архетипах (`/`, `/manifest/`, `/blog/disobedience-by-design/`, `/nichlyst/`, `/cemetery/svitlogics/`): **5/5** мають `<h1>`, `<main>`, 3–4 `<nav>`, 905–8620 символів тексту, 21–33 посилання й семантичні `<time datetime>` там, де є дата. Попередній `degradation-audit.mjs` (етап 095): 15/15. DOM-порядок не переставляється (`base-layout-contract`, `layout-geometry-contract`).

## Перевірка 4. Залежності

<badge color="success">Пройдено</badge>

`dependencies` на початку Фази VII (`1c68666^`) і на ревізії брами: **`{"@11ty/eleventy": "3.1.8"}`**, `devDependencies` — відсутні. Нових npm-пакетів не додано; усі нові перевірки етапів 097–112 — звичайні Node-скрипти без зовнішніх залежностей.

---

## Підсумок Брами VII

Усі чотири умови виконано на одній ревізії. Фаза VII завершена; Брами I–VII пройдені; 112/256 етапів. Конвеєр і фронтенд лишаються керованими без нових залежностей і без виконувального JS.
