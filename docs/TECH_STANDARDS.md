# TECH_STANDARDS.md: ІНЖЕНЕРНІ СТАНДАРТИ (ВУЗОЛ-0)

**Статус: ЗАТВЕРДЖЕНО** (аудит 2).

**Джерело істини:** `DECISIONS.md`. При розбіжності спочатку правиш `DECISIONS.md`, потім цей документ.

**Перевірка:** `npm run check` → `scripts/check.mjs`

**Підтримка браузерів:** Firefox ESR + останні дві версії Chrome/Edge/Safari. Лише властивості Baseline.

---

## 1. БЮДЖЕТИ

**Всі бюджети — передані байти після brotli.**

| Метрика | Бюджет | Джерело |
|---------|--------|---------|
| HTML + CSS + JS однієї сторінки | ≤ 50 КБ | §3 AGENTS.md |
| CSS-файли з `dist/` (сумарно після Brotli) | ≤ 15 КБ | PLAN.md 104 |
| Шрифтові файли | 0 запитів; системні стеки | DECISIONS §41 |
| Одине зображення | ≤ 80 КБ | Новий ліміт |
| Favicon (SVG + растрові) | ≤ 10 КБ | Новий ліміт |
| CSS + favicon (сумарно) | ≤ 25 КБ | AGENTS.md §3 |
| Сайт (dist/ без зображень та feed.xml) | ≤ 2 МБ | PLAN.md 75 |
| Зображення (сумарно) | Без обмеження (архів) | Виняток |
| Dev-сервер RAM | < 500 МБ | PLAN.md 54 |
| Збірка (без кодування зображень) | < 60 с | PLAN.md 54 |
| LCP | < 1.5 с | PLAN.md 170 |
| CLS | = 0 | PLAN.md 170 |
| TBT mobile | ≤ 1 с | `.lighthouserc.mobile.json` |
| HTML `<title>` | 1 непорожній; ≤ 60 символів у кожному `dist/**/*.html` | `scripts/check.mjs` |
| Meta description | 1 непорожній; ≤ 155 символів у кожному `dist/**/*.html` | `scripts/check.mjs` |
| Lighthouse desktop | ≥ 95 | PLAN.md 169 |
| Lighthouse accessibility | = 100; error gate | `.lighthouserc*.json` |
| Lighthouse SEO | ≥ 95; error gate | `.lighthouserc*.json` |
| Lighthouse mobile | composite score — діагностичний warning; LCP/CLS/TBT — error-гейти | `.lighthouserc.mobile.json` |

**Виняток із бюджету зображень:** `/feed.xml` росте необмежено (повний архів, §30 DECISIONS). Ліміт фіда — 500 КБ; перевищення → попередження, не помилка.

**Методика сторінки:** для кожного HTML береться його окремий Brotli-розмір, до нього додаються окремі Brotli-розміри всіх CSS- і JS-файлів із `dist/` (якість Brotli 11). Зображення та інші медіа не входять. Це відтворювана оцінка; фактичний transfer size конкретного запиту залежить від сервера та узгодження кодування.

**Кодування зображень:** AVIF/OG-картинки — окремий скрипт з кешем у `static/`. Не рахується в 60 с.

---

## 2. ЗАЛЕЖНОСТІ

**Залежності:** одна npm-залежність — `@11ty/eleventy` `3.1.8` — точна
версія (без `^`), і системний ImageMagick як build-only CLI для OG-зображень
та favicon. Затверджено: `DECISIONS.md` §38 і §42.4.

**Правила:**
- `package-lock.json` у коміті.
- `npm ci --ignore-scripts`.
- `.nvmrc` закріплює версію Node.
- ImageMagick перевіряється перед збіркою; версія друкується в CI/Netlify log.
- RSS, sitemap, форматування дат — шаблони та власні фільтри. Без плагінів.
- Без підсвічування синтаксису коду (плагін = залежність).
- Кодувальники зображень (`cwebp`, `avifenc`) — зовнішні CLI поза npm.

**CSS-фреймворки:** Заборонені (§3 AGENTS.md).
**JS-фреймворки:** Заборонені.

---

## 3. HTML

**Обов'язкові теги:** `header`, `nav`, `main`, `footer`. Решта — за потреби.

**Доступність:**
- `nav` — `aria-label`.
- Активний розділ — `aria-current="page"`.
- Skip-link «до змісту» (`<a href="#main" class="skip-link">`).
- Один `<h1>` на сторінку.
- Жодних порожніх `href`.
- `<time datetime="YYYY-MM-DD">` для дат.

**Класи:** Логічні назви (`.archive-list`, `.entry-meta`). Без utility-класів (`mt-4`, `flex`).

**Плаский DOM:** Поріг — глибина ≤ 15, ≤ 800 вузлів. Перевіряється `scripts/check.mjs`.

**Заборони:**
- `style=""` в HTML (CSP `style-src 'self'`).
- Виконуваний JavaScript заборонений (CSP `script-src 'none'`). Блоки JSON-LD
  містять структуровані дані й не є виконуваними скриптами.
- `subgrid` — лише якщо підтримується в Firefox ESR.

---

## 4. CSS

**Статус: ЗАТВЕРДЖЕНО** (крок 56, 2026-10-17).

### 4.0. Рукописний CSS. Кастомні властивості.

**Рішення:** Весь CSS — рукописний. Жодних препроцесорів, жодних фреймворків,
жодних генераторів utility-класів.

**Чому:**

| Аргумент | Пояснення |
|----------|-----------|
| Бюджет | ≤ 15 КБ CSS (§1). Кожен фреймворк перевищує бюджет до першої сторінки. |
| Машини | Сайт має працювати на A4-4020. Необроблений CSS не потребує збірки. |
| Аудит | Чистий CSS читається без інструментів. Через 5 років — теж. |
| Залежності | `AGENTS.md` §3: заборонені Tailwind, Bootstrap, будь-які CSS-фреймворки. |

**Заборонені препроцесори та генератори (всі):**

| Заборонено | Причина |
|------------|---------|
| Sass / SCSS / Less | Зайва збірка. Кастомних властивостей достатньо. |
| Tailwind | Utility-класи роздувають HTML і порушують бюджет 50 КБ. |
| Bootstrap | Фреймворк зі своїм думмінгом. Суперечить §4 «Заборонені патерни». |
| PostCSS (як залежність) | Без плагінів він не потрібен; з плагінами — це вже препроцесор. |
| CSS-in-JS | Потребує JS на клієнті. JS: 0 байт (§5). |

**Кастомні властивості — єдиний механізм абстракції:**

| Рівень | Механізм |
|--------|----------|
| Значення | `var(--bg)`, `var(--ink)`, `var(--accent)` — у `themes.css` |
| Токени кольору | `themes.css`; перемикача тем немає |
| Повторювані правила | Класи в `components.css`. Без міксинів. Без `@extend`. |
| Медіа-запити | Нативні. Без міксинів-мікромедіа. |

**Порядок вихідних стилів**:

```
core.css → layout.css → components.css → themes.css
```

Чотири екранні файли збираються в `/styles/site.<hash>.css` і дають один
render-blocking запит. `/styles/print.<hash>.css` підключається окремим тегом
`media="print"` і не блокує екранний рендеринг. Обидва імені fingerprinted;
Окрема палітра та CSS для NICHLYST заплановані на Фазу B (PLAN 201–203).
До реалізації `/nichlyst/` використовує глобальну тему; плейсхолдера
`nichlyst.css` немає.

### 4.1. Архітектура

**5 файлів у `src/styles/`:**

| # | Файл | Призначення |
|---|------|-------------|
| 1 | `core.css` | Скидання, змінні, типографічна база |
| 2 | `layout.css` | Сітка, шапка, підвал |
| 3 | `components.css` | Картки, мітки, лінійки |
| 4 | `themes.css` | Значення поточної палітри |
| 5 | `print.css` | Стилі друку |

**Збірка:** `scripts/bundle-styles.mjs` об'єднує екранні файли й хешує вміст
без нових залежностей. `site.*.css` та `print.*.css` кешуються рік з `immutable`;
`/og/*` — 24 години. HTML лишається з `max-age=0, must-revalidate`.

**CSS-змінні:** `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--ink-dim)`, `var(--accent)`, `var(--rule)`.

**Hex:** Заборонений скрізь, крім `themes.css` і `print.css`. `print.css` перевизначає змінні. Палітра NICHLYST буде додана у Фазі B за PLAN 202.

**Заборонені патерни:**
- `box-shadow`, `text-shadow`, `drop-shadow` — без винятків (фокус через `outline`).
- `linear-gradient`, `radial-gradient`.
- `backdrop-filter`.
- `border-radius` > 4px (§6 DECISIONS).
- `style` атрибути.

**Фокус:** `:focus-visible` — `outline: 3px solid var(--focus)`. Контраст індикатора ≥ 3:1 до фону в обох темах. Текст ≥ 7:1 (AAA).

**Гліч:** Лише 3 сигнатури (PLAN.md 94–96). Анімуй `transform`/`opacity`. Без властивостей, що викликають layout.

**`prefers-reduced-motion`:** Гліч і курсор ▍ вимикаються.

**Responsive:**
- 320 px (reflow, WCAG 1.4.10).
- 360 px.
- 1366×768.
- Зум 200%: лейаут не ламається.
- Шрифти в `rem`, не в `px`.

---

## 5. JAVASCRIPT

**Статус: ЗАТВЕРДЖЕНО** (крок 57, 2026-10-17).

**JS: 0 байт.**

Жодного JS на сайті. Кольорові токени працюють без перемикача. Мобільна навігація не приховує розділів.

### 5.1. Що заборонено

- `.js` файли в `dist/` (включно з інлайн-скриптами).
- `<script>` теги в HTML.
- Атрибути `on*` (`onclick`, `onload` тощо).
- `javascript:` у посиланнях.
- `localStorage` (§16 DECISIONS: «нуль збереження»).
- SPA-роутери, гідратація, fetch.
- Service Worker.
- Перемикач теми.

### 5.2. Чому нуль

| Аргумент | Пояснення |
|----------|-----------|
| Швидкість | На 3G-каналі JS — це затримка першого рендеру. |
| Аудит | Чистий HTML+CSS читається без DevTools. |
| Виживання | Через 10 років JS-бандлер зміниться. HTML залишиться. |
| Тема | Немає перемикача; CSS-токени визначають вигляд. |

### 5.3. Винятки

| Виняток | Умова |
|---------|-------|
| Email-обфускація (`DECISIONS.md` §36.7) | Якщо без неї email збирається спам-ботом. Тоді — мінімальний інлайн-скрипт, тільки для `mailto`, тільки на `/contact/`. Фіксується в `DECISIONS.md` перед реалізацією. |
| Решта | Немає. |

**FOUC:** При чистому CSS не виникає. `theme.js` зайвий.

### 5.4. Верифікація

Перевіряється `scripts/check.mjs` (розділ 7а):

| Перевірка | Межа |
|-----------|------|
| `.js` файли в `dist/` | 0 |
| `<script` в HTML | 0 |
| `on\w+=` обробники | 0 |
| `javascript:` у href | 0 |

---

## 6. ШРИФТИ

Використовуються системні стеки з `src/styles/core.css`: `system-ui` для
тексту й інтерфейсу, `ui-monospace` для службових міток і коду. Жодних
запитів до зовнішніх шрифтів. Файли старого комплекту не завантажуються.

`hyphens: manual` вимикає автоматичні переноси через нерівномірну підтримку
українських словників; правий край тексту лишається природним.

Візуальна варіативність системних гарнітур між ОС — прийнята властивість
стека. Заголовки запитують вагу 800; якщо такої немає, браузер бере найближчу
доступну. `font-synthesis: none` забороняє синтетичні накреслення. Точне
відтворення ваги й форми між платформами не гарантується.

Перевірка: `scripts/check.mjs` не допускає сторонніх шрифтових origin.

---

## 7. ЗОБРАЖЕННЯ

**Формат:** WebP. AVIF — лише з кешем у `static/`.

**Обов'язкові атрибути:**
- `width` і `height` (CLS).
- `alt` (осмислений, відповідною мовою). `alt=""` — для суто декоративних.
- `loading="lazy"` та `decoding="async"` поза першим екраном. LCP-зображення
  першого екрана завантажується eager, має `fetchpriority="high"` і не отримує
  `loading="lazy"`.
- `srcset`/`sizes` для адаптивних зображень. Candidate widths мають покривати
  розмір слота з урахуванням device pixel ratio цільового Lighthouse-профілю.

**EXIF:** Вирізати GPS, модель камери перед публікацією.

**Hotlink:** Заборонено. Усі зображення локальні (CSP `img-src 'self'`).

**Favicon:** SVG + растрові розміри.

---

## 8. БЕЗПЕКА ТА ПРИВАТНІСТЬ

**CSP:**
```
default-src 'self';
img-src 'self';
style-src 'self';
script-src 'none';
object-src 'none';
frame-ancestors 'none';
base-uri 'none';
form-action 'none'
```

Сайт не містить виконуваного JavaScript, тому `script-src 'none'` задано навмисно.
Якщо скрипти з'являться, спочатку переглянути політику й дозволити лише потрібні
джерела. Зберігати `style-src 'self'`; якщо знадобиться інлайн-CSS, додати хеші
вмісту замість `unsafe-inline`.

**Заголовки:**
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=()`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` — легасі-дублер для `frame-ancestors 'none'`.
- HSTS `preload` не використовується; рішення зафіксовано в
  `DECISIONS.md` §42.5. Окремий домен `pp.ua` не входить до `includeSubDomains`.

**Кешування:**
- Ассети з хешем (`site.<hash>.css`): `Cache-Control: public, max-age=31536000, immutable`.
- HTML: `Cache-Control: max-age=0, must-revalidate`.

**Заборонено:**
- Будь-які запити до сторонніх origin (шрифти, CDN, пікселі, iframe, embed).
- `localStorage`, `sessionStorage`, cookies.
- `maximum-scale`, `user-scalable=no` (viewport).

**EXIF:** Вирізати GPS, модель камери перед публікацією (§36.9 DECISIONS).

---

## 9. ДОСТУПНІСТЬ

**Фокус:** `:focus-visible` — `outline: 3px solid var(--focus)`. Контраст ≥ 3:1 до фону.

**Тач-цілі:** ≥ 44×44 px для окремих елементів керування. Інлайнові посилання в тексті — виняток.

**Viewport:** Без `maximum-scale`, без `user-scalable=no`.

**hreflang:** Взаємні, абсолютні, із self-reference та `x-default`. Без вказівки на `noindex`-заглушки. `rel="canonical"` на кожній сторінці. RSS auto-discovery для обох фідів.

**JSON-LD:** `Person`, `WebSite`, `BlogPosting`, `VideoGame`. `Person.name` — одне; решта форм в `alternateName`. `sameAs` — лише GitHub.

**IndieWeb:** головна не розмічає автора як `h-card`; JSON-LD лишається
машиночитаним описом `Person`. Посилання GitHub на сторінці `/now/` має
`rel="me"`.

**Формат дат:** `Intl` для `uk-UA` додає «р.». Перевір результат і приведи до «16 жовтня 2026» через `formatToParts`.

**`prefers-reduced-motion`:** Гліч і курсор ▍ вимикаються.

---

## 10. ПЕРЕВІРКА

`npm run check` запускає `scripts/check.mjs`, `typography.mjs` і
`palette-check.mjs`; ці локальні інструменти не потребують npm-пакетів.
`npm run size` окремо перевіряє повний бюджет сторінок та ресурсів.

`npm run qa:all` — єдиний локальний оркестратор статичних гейтів: fixtures,
`check`, plan/facts/content validation, бюджети, голос і внутрішні посилання.
Внутрішній `linkcheck` уже виконується всередині `check`; окремий
`npm run linkcheck` призначений для точкового повторного запуску.

GitHub Actions (`.github/workflows/qa.yml` і `deploy.yml`) запускають static
QA та окремі measured-quality gates: Lighthouse desktop/mobile, accessibility
matrix, Pa11y/axe й HTML validation. Reflow лишається інформаційним звітом.
Production deploy дозволений лише workflow після проходження обох груп гейтів.

Зовнішні посилання — окрема мережева перевірка через
`npm run linkcheck:external`; запланований `live-probe` перевіряє production
URL та зовнішні переходи. Локальний `qa:all` не виконує мережевих запитів.

---

## 11. ПРАВИЛА ВИНЯТКІВ

`DECISIONS.md` перемагає. Виняток — запис у `DECISIONS.md` до коду (PLAN.md 488).
