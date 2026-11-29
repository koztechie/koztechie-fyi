# Архітектура ВУЗОЛ-0

Коротка карта чинної реалізації. Конфігурацію не копіюй сюди: рішення описані
в `DECISIONS.md`, поля контенту — в `content-model.md`, технічні межі — в
`TECH_STANDARDS.md`, перевірки — в `testing.md`, production-процес — у
`deploy.md`.

## 1. Джерела

| Шлях | Призначення |
|---|---|
| `content/uk/`, `content/en/` | Markdown-сторінки й записи двома мовами |
| `content/shared/` | Спільні контрольовані дані |
| `src/_data/` | Словники інтерфейсу й дані сайту |
| `src/templates/` | Nunjucks-шаблони |
| `src/styles/` | Рукописний CSS; палітра — `themes.css` |
| `static/root/`, `static/img/`, `static/og/`, `static/nichlyst/` | Статичні файли |
| `eleventy.config.js` | Налаштування Eleventy, колекції, фільтри й перетворення |
| `scripts/` | Збірка, перевірки та службові операції |
| `dist/` | Згенерований результат; не комітити |

## 2. Середовище й збірка

- Node.js закріплений у `.nvmrc` та `package.json` (`22.22.2`).
- Eleventy `3.1.8` — єдина залежність root `package.json`; QA-інструменти
  окремо закріплені в `scripts/tools/`.
- `npm run build` послідовно синхронізує коефіцієнти палітри, запускає
  Eleventy, типографіку, оптимізацію OG, fingerprint CSS і postbuild.
- `bundle-styles.mjs` збирає чотири екранні таблиці в fingerprinted CSS;
  `print.css` лишається окремим. Postbuild додає provenance й генерує
  потрібні редиректи.
- У браузері немає виконуваного JavaScript. Шрифти системні; сторонніх CDN
  немає.

## 3. Контент і вихід

Мовні маршрути та типи записів визначає `content-model.md`. Eleventy читає
Markdown і Nunjucks із кореня репозиторію та збирає сайт у `dist/`. Не
дублюй схему полів, правила перекладу чи URL тут.

## 4. Перевірки

- `npm run check` запускає `check.mjs`, typography та palette-check. Сюди
  входить внутрішній `linkcheck`.
- `npm run size` перевіряє повний бюджет сторінки й окремі бюджети ресурсів.
- `npm run qa:all` оркеструє статичні перевірки та seeded regression drills;
  повний порядок описаний у `testing.md`.
- CI додатково запускає Lighthouse, accessibility matrix, Pa11y/axe та
  HTML validation. Reflow — інформаційний артефакт.
- Зовнішні production-посилання перевіряє `live-probe`, а не локальний
  внутрішній `linkcheck`.

## 5. Залежності й вихідні дані

Не додавай npm-пакети без прямого дозволу. Root залежності мають лишатися
мінімальними; QA-пакети встановлюються окремо з lockfile у `scripts/tools/`.
`dist/`, `node_modules/` і секрети не комітяться.

## 9. Netlify та production

`netlify.toml` вимикає незалежний Git auto-deploy. Production публікує лише
`.github/workflows/deploy.yml`: спочатку static і measured-quality gates,
потім незмінний перевірений build-артефакт, deploy і live smoke з автоматичним
rollback за помилки. Ручний production deploy заборонений; докладний порядок —
у `deploy.md`.

Канонічні файли хостингу:

- `static/root/_redirects` — маршрути й канонічний домен;
- `static/root/_headers` — CSP, HSTS та інші HTTP-заголовки;
- `netlify.toml` — вимкнений Git deploy і параметри публікації.

Перевірки цих контрактів — у `scripts/check.mjs`; інцидентний порядок — у
`runbook.md`.
