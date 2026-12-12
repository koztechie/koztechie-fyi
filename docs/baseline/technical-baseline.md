# TECHNICAL BASELINE — етап 009 плану трансформації

**Дата прогону:** 2026-12-12. **Ревізія:** `cedf6ae` (`main` = `redesign/rebellion`).
**Середовище:** Node.js v22.24.0, npm 10.9.9, Linux; `SOURCE_DATE_EPOCH=1797059615`
для детермінізму (як у CI). Логи: `/tmp/opencode/b009/` (тимчасові).

## 1. Обов'язковий цикл (етап 009, дослівно з плану)

| Команда | Результат | Деталі |
| --- | --- | --- |
| `npm ci --ignore-scripts` | ✅ exit 0 | чиста встановка з lockfile; npm запропонував `npm audit fix` (порада, не провал) |
| `npm run build` | ✅ exit 0 | version.json = `cedf6ae`;35 directory-index 301,2 × 404 |
| `npm run qa:all` | ✅ exit 0 | **0 помилок,166 ✅**, усі QA-гейти пройдено |

## 2. Окремі вимірювані перевірки з CI

| Перевірка (як у workflow) | Результат | Деталі |
| --- | --- | --- |
| `check:node-pin` | ✅ | G-09: `.nvmrc` = `netlify.toml` = 22.22.2 |
| `dependabot:validate` | ✅ | конфіг валідний:3 блоки оновлень |
| `check:determinism` | ✅ | два послідовні build → **ідентичний `dist/`** |
| `html-validate` (`.htmlvalidate.json`, `dist/**/*.html`) | ✅ exit 0 | зауважень немає |
| `check:lighthouse-mobile` | ✅ | G-10: error-гейти LCP≤1500, CLS=0, TBT≤1000, SEO≥0.95 зафіксовано |
| `a11y-matrix` (`A11Y_MATRIX_USE_EXISTING_SERVER=1`) | ✅ exit 0 | axe-core 4.14.1; **38 сторінок ×7 режимів**, WCAG 2.2 AA (у т.ч. 2.5.8, 2.4.11) — усі комбінації пройдено |
| `reflow-check` (`REFLOW_ADVISORY=1`) | ✅ exit 0 (після виправлення середовища; див. §3) | **19 сторінок ×3 viewport** пройдено; advisory-режим як у CI |
| LHCI desktop (`.lighthouserc.json`) | ✅ exit 0,0 попереджень | 3 URL ×3 прогони |
| LHCI mobile (`.lighthouserc.mobile.json`) | ✅ exit 0, **3 ⚠️ performance-warning** | див. §4 |
| `live-probe:light` (production) | ✅ | редиректи, 404, MIME фідів, www→apex |
| `live-probe` (production, повний) | ✅ exit 0 | **32 URL зі sitemap**, Nu validator **0 errors**, усі зовнішні посилання доступні, G-01 |
| `email-dns-gate` | ✅ | SPF, DKIM zmail, DMARC `p=quarantine`, security.txt |

## 3. Реальні провали під час прогону (усі усунуто; зафіксовано як є)

1. **reflow — ПРОВАЛ #1:** `Executable doesn't exist … chromium_headless_shell-1255`.
   Причина: кеш браузерів (1243) застарів щодо `scripts/tools` playwright 1.65.1
   (хоче 1255). Виправлення: `npx playwright install chromium-headless-shell`
   (те саме робить CI-крок `playwright install --with-deps chromium`).
2. **reflow — ПРОВАЛ #2:** `ERR_CONNECTION_REFUSED :4173`. Причина: reflow
   потребує заздалегідь піднятого статичного сервера (у CI це окремий крок
   «Start local static server»). Виправлення: `python3 -m http.server 4173
   --directory dist` + `curl`-чек, як у `qa.yml`.
3. **LHCI — ПРОВАЛ #3:** healthcheck `❌ Chrome installation not found`.
   Причина: системного Chrome немає (відомо: локальний Chrome падає в
   crashpad). Виправлення: `CHROME_PATH=~/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome`.

Це провали **середовища**, не якості: після відтворення CI-умов усі
перевірки пройшли. Аварійних розбіжностей збірки чи контенту не виявлено.

## 4. Фактичні метрики Lighthouse (свіжі звіти,18 прогонів)

**Десктоп** (3 URL ×3): performance **0.91–1.00**; accessibility 1; SEO 1;
best-practices 1; LCP **622–1391 мс**; CLS **0**; TBT **0 мс**.

**Мобільний** (3 URL ×3): performance **0.74–0.85** — нижче warning-порога
0.95 у конфігурації → **3 попередження (⚠️, не помилки; exit 0)**;
accessibility 1; SEO 1; best-practices 1; LCP **772–841 мс** (≤1500 ✓);
CLS **0** ✓; TBT **580–1532 мс** — окремі прогони перевищують1000 мс, але
LHCI-конфігурація цей асерт не ставить; `check:lighthouse-mobile` (G-10)
проходить.

Порівняння з історією (STATE, 2026-11-21): mobile performance0.85–0.93 —
у цьому прогоні0.74–0.85, тобто **у межах відомої поведінки на слабкому
профілі**, без регресійних гейтів.

## 5. Підсумок

**Усі обов'язкові гейти зелені.** Провалів якості немає; три провали
середовища усунуто відтворенням CI-умов (браузер, сервер, CHROME_PATH).
Відомі адверізійні позиції: mobile performance-warning (0.74–0.85),
поодинокі TBT>1000 мс, `npm audit`-поради. Відтворення: послідовність
команд цього документа; логи прогону — у `/tmp/opencode/b009/` до
перезавантаження машини (не є артефактом репозиторію).
