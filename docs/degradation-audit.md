# Аудит деградації (етап 095)

Дата: 2026-12-25. Мета: зміст залишається зрозумілим у шести станах деградації. Результат: **усі перевірки пройдено** після одного виправлення CSS.

## Матриця режимів

| Стан | Інструмент | Обсяг | Результат |
|---|---|---|---|
| Без кольорів | `degradation-audit.mjs` (grayscale-перевірка неколірних ознак) + `a11y-matrix` (`forced-colors`, `contrast-more`) | 5 сторінок × 1 + 64 × 2 | ✅ |
| Без CSS | `degradation-audit.mjs` (блокування `.css` і `<style>`) | 5 сторінок | ✅ H1, `<main>`, `<nav>`, текст і порядок читання збережені |
| Без зображень | `degradation-audit.mjs` (блокування png/jpg/svg/ico/webp) | 5 сторінок | ✅ 90 `<img>` у `dist`: 0 без `alt`, 64 декоративні `alt=""`, 26 змістовних підписів |
| Збільшення тексту | `a11y-matrix` (`zoom-200`, `text-spacing`) | 64 × 2 | ✅ |
| `forced-colors` | `a11y-matrix` + `@media (forced-colors: active)` у `core.css`, `layout.css`, `components.css` | 64 | ✅ |
| Вузький екран | `a11y-matrix` (`reflow-320`, 320×900) | 64 | ✅ після виправлення (див. нижче) |

Сумарно `a11y-matrix.mjs` (axe-core 4.14.1, WCAG 2.2 AA incl. 2.5.8 + focus obscuration 2.4.11): **64 сторінки × 7 режимів = 448 комбінацій, 0 невдалих**. `degradation-audit.mjs`: **5 сторінок × 3 режими = 15 перевірок, 0 невдалих**.

## Знайдений дефект і виправлення

Перший прогон `a11y-matrix` виявив **4 невдалі комбінації** — усі в режимі `reflow-320`:

- `/blog/agentic-site-observatory/` і `/en/blog/agentic-site-observatory/`: `<li>` із довгим URL `https://github.com/koztechie/agentic-site-observatory` розширював `document.scrollWidth` до 355px при 320px.
- `/funding/` і `/en/funding/`: посилання `send.monobank.ua/jar/2FvMcHoQb1` у `<strong>` розширювало документ до 347px, через що фокусне кільце виходило за екран (`focus-obscured`, 2.4.11); довга USDT-адреса в `<code>` уже була в прокручуваному контейнері.

**Виправлення (без зміни авторського тексту):** у `src/styles/core.css` додано `.entry-body, .page-body { overflow-wrap: break-word; }`. На відміну від `anywhere`, `break-word` ламає лише токен, що не вміщується цілком у рядок, і не змінює переноси звичайних українських слів. Повторний прогон: 448/448 ✓.

## Відтворення

```bash
npm run build
python3 -m http.server 4173 --directory dist &
A11Y_MATRIX_USE_EXISTING_SERVER=1 node scripts/a11y-matrix.mjs
npm run test:degradation-browser
```

Швидкий структурний гейт у `qa:all`: `npm run test:degradation` (`scripts/degradation-contract.mjs`) перевіряє наявність медіа-запитів доступності, захист від переповнення довгими URL, відсутність `overflow-x: hidden` як маскування, вільний zoom, `<main>`/`<nav>` і `alt` на всіх 64 HTML-сторінках. Повний браузерний аудіт (`test:degradation-browser`) запускається окремо, щоб не сповільнювати кожен коміт.
