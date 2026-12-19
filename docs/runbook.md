# RUNBOOK: інциденти production koztechie.fyi

**Статус:** чинний операційний протокол.

**Призначення:** за перші п'ять хвилин визначити, де саме виникла проблема: DNS, TLS, Netlify, production-збірка, контент або HTTP-заголовки. Це час на первинний тріаж, а не обіцянка, що будь-який інцидент можна усунути за п'ять хвилин.

**Канонічний домен:** `https://koztechie.fyi/`.

**Головне правило:** production публікує лише `.github/workflows/deploy.yml`. Локальний Netlify CLI, MCP, Netlify Git auto-deploy і ручне завантаження `dist/` не є альтернативними способами деплою.

---

## 1. Джерела істини

Не копіюй конфігурацію з цього документа в інші файли. Цей runbook описує порядок дій; фактичний стан визначають репозиторій, workflow та production-відповіді.

| Джерело | Що визначає |
|---|---|
| `.github/workflows/deploy.yml` | Єдиний production deploy, обов'язкові gate-и, post-deploy smoke й автоматичний rollback. |
| `.github/workflows/qa.yml` | Щотижневі та щоденні production probes, окремі QA-запуски. |
| `netlify.toml` | Конфігурація Netlify; `ignore = "exit 0"` вимикає незалежний Git auto-deploy. |
| `static/root/_headers` | HTTP-заголовки, CSP, кешування та декларативні `X-Robots-Tag`. |
| `static/root/_redirects` | Канонізація домену, постійні редиректи та правила маршрутів. Порядок правил має значення. |
| `scripts/live-probe.mjs` | Повна перевірка production: sitemap, сторінки, canonical/hreflang, ресурси, спеціальні маршрути, Nu, email DNS та зовнішні посилання. |
| `scripts/live-probe-light.mjs` | Легка production-перевірка сторінок, заголовків, provenance та CSS fingerprints. |
| `scripts/rollback-production.mjs` | Автоматичне відновлення попереднього успішного production deploy після помилки post-deploy smoke. |
| `scripts/a11y-matrix.mjs`, `scripts/reflow-check.mjs` | Автоматична перевірка доступності та інформаційний звіт про візуальний reflow. |
| `docs/DECISIONS.md` | Чинні рішення та межі системи. |
| `docs/STATE.md` | Оперативний стан і журнал інцидентів/змін. Це знімок, а не заміна конфігурації. |

`docs/deploy.md` містить історію первинного підключення домену та старі інструкції. Не використовуй його історичні команди, IP-адреси чи описи провайдерів як актуальну конфігурацію. Якщо він суперечить workflow або поточним файлам, пріоритет мають репозиторій і цей розділ політики.

**Зміна принципу:** старий план на 318 кроків, фаза C та «Брама 10» більше не є чинними операційними або релізними воротами. Поточна програма трансформації — 256 етапів; стан на 2026-12-19 — 80/256, наступний етап 081. Жоден історичний статус старого плану не замінює production gate-и.

---

## 2. Що робити в перші п'ять хвилин

1. Визнач масштаб: не відкривається весь домен, одна сторінка, лише окремий ресурс чи лише одна мережа/пристрій.
2. Перевір HTTP-відповідь звичайним запитом і напряму до IP через `curl --resolve`.
3. Перевір останній GitHub Actions run та фактичний production commit через `/version.json` і `x-commit`.
4. Вибери одну гілку тріажу нижче. Не змінюй DNS, TLS чи заголовки навмання.
5. Після дії пройди обов'язкову верифікацію й зафіксуй інцидент у `docs/STATE.md`.

Не запускай кілька взаємовиключних виправлень одночасно. Спочатку встанови причину, потім змінюй один шар.

### Заборонені дії під час тріажу

- Не запускай `netlify deploy`, `netlify deploy --prod`, MCP `deploy-site` або Netlify Drag-and-drop для production.
- Не вимикай `ignore = "exit 0"` у `netlify.toml`.
- Не змінюй NS, A/AAAA, ALIAS/ANAME чи CNAME без звірки з поточною панеллю DNS і останнім експортом зони.
- Не повертай домен на історичні IP старого сервера.
- Не змінюй CSP, HSTS або `X-Robots-Tag`, щоб просто прибрати помилку перевірки.
- Не оновлюй screenshots/reference-файли, щоб замаскувати неочікувану різницю.
- Не вставляй токени, Site ID, секрети або приватні DNS-експорти в публічні issue, коміти чи повідомлення.

---

## 3. Production deploy і автоматичні перевірки

### 3.1. Єдиний шлях публікації

`.github/workflows/deploy.yml` запускається:

- після `push` у `main`;
- вручну через `workflow_dispatch`, якщо обрано гілку `main`.

Порядок незмінний:

1. **Static QA.** Встановлення за lockfile, перевірка Node pin, determinism, build, `npm run qa:all`, розрахунок SHA-256 артефакту `dist/`.
2. **Measured quality.** Перевірка того самого артефакту: Lighthouse desktop/mobile, accessibility matrix, Pa11y/axe, HTML validation і перевірка незмінності build-артефакту. Reflow screenshot-diff працює в advisory-режимі.
3. **Deploy.** Workflow завантажує перевірений `dist/` і звіряє SHA-256 перед публікацією.
4. **Post-deploy smoke.** Перевіряються production-сторінки, provenance, заголовки, редиректи, CSP та попередні CSS fingerprints.
5. **Rollback.** Якщо саме post-deploy smoke завершується помилкою, workflow знаходить попередній `ready` production deploy, відновлює його через Netlify API й запускає повторний light smoke. Якщо відновлення або повторний smoke не проходить, workflow лишається failed і створює incident issue.
6. **G-01.** Після smoke перевіряється DNS email-каналу та `security.txt`.

`NETLIFY_AUTH_TOKEN` і `NETLIFY_SITE_ID` зберігаються тільки в GitHub Actions Secrets. Не використовуй їх локально й не проси автора надсилати їх у чат.

**Важлива відмінність:** не кожен failed workflow означає, що production не оновився. Якщо впав `static` або `measured-quality`, deploy не запускається. Якщо впав post-deploy smoke, workflow намагається зробити rollback. Якщо після успішного smoke впав лише G-01, production уже може містити новий deploy: цей крок не є умовою автоматичного rollback. Перевір конкретний job і step, а не лише загальний статус run.

Netlify Git auto-deploy вимкнений. Не намагайся виправити production шляхом підключення або повторного підключення Netlify Git deployment.

### 3.2. Що дозволено запускати вручну

Для нового релізу — push у `main` або `workflow_dispatch` у GitHub Actions із вибраною гілкою `main`. Workflow сам збирає, перевіряє та публікує артефакт.

Для діагностики дозволено запускати read-only probes та локальні QA-команди. Вони не публікують production.

**Не запускай локальний Netlify CLI для production**, навіть якщо в `scripts/tools/` встановлена його pinned-версія. CLI потрібен workflow та скрипту rollback, а не як альтернативний шлях деплою.

---

## 4. Production probes

У `.github/workflows/qa.yml` є два розклади. Час у cron — UTC.

| Розклад | Перевірка | Публікує production |
|---|---|---|
| Щопонеділка, `06:17 UTC` | Повний QA та `npm run live-probe` | Ні |
| Щодня, `06:37 UTC` | `npm run live-probe:light` | Ні |

Workflow також можна запустити вручну для діагностики. Сам probe не виконує deploy, не змінює контент і не оновлює screenshot baseline.

### 4.1. Легка production-перевірка

```bash
npm run live-probe:light
```

Скрипт перевіряє основні HTML-маршрути українською й англійською, ключові HTTP-заголовки, `/version.json`, відповідність `x-commit`, CSS fingerprints і службовий `security.txt`. Це перша перевірка після підозри на невдалий реліз або проблему з кешем.

### 4.2. Повна production-перевірка

Запускай із чистого checkout, коли потрібна повна діагностика. Потрібні залежності root і QA tools з lockfile, ImageMagick/librsvg для build та Chromium для Playwright.

```bash
npm ci --ignore-scripts
(cd scripts/tools && npm ci --ignore-scripts)
npx --prefix scripts/tools playwright install chromium
npm run build
npm run live-probe
```

У CI середовище та системні пакети встановлюються workflow-ом. На локальній машині відсутні системні інструменти можуть зупинити build ще до probe; це не є доказом недоступності production.

Повний `live-probe` перевіряє:

- відповідність `sitemap.xml` і `/pages.json`;
- HTTP 200 для публічних сторінок із sitemap;
- canonical, взаємні `hreflang`, CSS URL і fingerprinted assets;
- CSP, HSTS та `X-Content-Type-Options`;
- OG-зображення, favicon, web manifest і `security.txt`;
- NICHLYST, RSS, локалізовані 404 та очікуваний статус вигаданого URL;
- W3C Nu на п'яти сторінках;
- email DNS gate;
- accessibility matrix на локально зібраному `dist/`;
- зовнішні посилання, витягнуті з production HTML.

**Не плутай джерело сторінок і місце виконання accessibility matrix.** У штатному `npm run live-probe` матриця запускається на локальному `dist/`, а не на production. Для окремої перевірки production можна запустити remote-режим:

```bash
A11Y_MATRIX_ORIGIN=https://koztechie.fyi node scripts/a11y-matrix.mjs
```

Remote-режим читає production sitemap, додає обидві 404-сторінки та локально знайдені noindex stubs. Він вимагає зібраного `dist/`, встановлених QA tools і Chromium. У Playwright `bypassCSP` використовується лише в тестовому контексті; окремий live header gate продовжує перевіряти фактичний production CSP.

### 4.3. W3C Nu і зовнішні посилання

Nu перевіряє п'ять production-сторінок. Після першої спроби HTTP 429 повторюється ще максимум двічі. Використовується `Retry-After`, якщо він є; інакше — зростаюча пауза.

Якщо Nu недоступний або повертає 429 після повторів, це advisory. Збережене тіло відповідної production HTML-сторінки передається локальному `html-validate`. Помилка локальної перевірки блокує probe. Якщо Nu доступний і повертає повідомлення `type: error`, це також помилка probe.

Fallback можна перевірити без додаткових запитів до зовнішнього валідатора:

```bash
LIVE_PROBE_NU_SIMULATE_429=1 npm run live-probe
```

Очікування: по три simulated 429 на кожну з п'яти сторінок, п'ять локальних `html-validate` перевірок і загальний успіх probe, якщо решта перевірок зелені.

Зовнішні посилання у штатному `live-probe` перевіряються в non-strict режимі: відмова стороннього сайту фіксується як soft/advisory і сама по собі не повинна блокувати production deploy.

Окрема сувора діагностика доступності зовнішніх посилань:

```bash
LINKCHECK_ORIGIN=https://koztechie.fyi node scripts/external-linkcheck.mjs --strict
```

Це додаткова перевірка, а не тотожний режим штатного `live-probe`. Вона може завершитися помилкою через зовнішній сайт або мережевий збій, навіть коли сам `koztechie.fyi` працює нормально.

---

## 5. Ручний accessibility-аудит

Ручний аудит assistive technology — окрема робота, не production release gate. Його відсутність або статус `BLOCKED` не скасовує автоматичні gate-и й не є самостійною підставою затримувати deploy. Водночас виявлений конкретний дефект треба зареєструвати, оцінити та виправити за звичайним процесом.

Не заявляй повну відповідність WCAG лише на підставі Lighthouse, axe або accessibility matrix. Автоматичні тести не перевіряють усі реальні сценарії використання.

### Клавіатура

- [ ] Перевір представницькі сторінки з поточного sitemap: головну, індекс, довгий матеріал, сторінку проєкту/кейсу, довідкову сторінку та 404. Для наявних перекладів перевір обидві мовні версії.
- [ ] Пройди всі інтерактивні елементи через `Tab` і `Shift+Tab`. Порядок логічний; фокус не зникає, не застрягає і не виходить за межі viewport.
- [ ] Перший `Tab` відкриває skip-link; `Enter` переводить фокус до основного вмісту.
- [ ] Перевір видимий фокус на skip-link, навігації, мовному перемикачі, посиланнях, пагінації, таблицях, `pre` та елементах підвалу.
- [ ] Перевір, що жоден стан не залежить лише від hover. На touch-пристрої немає залиплого hover, а `:active` не ламає геометрію тексту.

### Скринрідери

- [ ] NVDA + Firefox: структура заголовків, landmarks, посилання, таблиці та попередження.
- [ ] VoiceOver + Safari: ті самі структури й порядок читання; декоративні символи не створюють зайвого шуму.
- [ ] Таблиці мають зрозумілі заголовки колонок; локальна горизонтальна прокрутка доступна з клавіатури.
- [ ] Код у `pre` не дублюється під час озвучення; область прокрутки має зрозумілу назву, якщо це потрібно для взаємодії.

### Масштаб і системні режими

- [ ] За 200% zoom немає обрізаного тексту, втрати вмісту або горизонтального прокручування всієї сторінки. Локальні таблиці й блоки коду можуть прокручуватися у власних контейнерах.
- [ ] У Windows High Contrast / `forced-colors` залишаються видимими текст, межі, посилання та фокус.
- [ ] За `prefers-contrast: more` ієрархія та контраст не руйнуються.
- [ ] За `prefers-reduced-motion` немає руху, необхідного для розуміння сторінки; непотрібні переходи вимкнені.

### Запис ручного аудиту

```text
Дата / commit:
ОС і версія:
Браузер і версія:
Перевірені маршрути:
Клавіатура:
NVDA + Firefox:
VoiceOver + Safari:
200% zoom:
forced-colors:
prefers-contrast:
prefers-reduced-motion:
Статус: PASS / PARTIAL / BLOCKED
Дефекти та посилання на issue:
```

Позначай `PASS` лише те, що фактично перевірив. Якщо немає пристрою, браузера або AT — став `BLOCKED`, а не вигадуй результат. Автоматична matrix і ручний аудит мають окремі записи.

### Що перевіряє автоматична accessibility matrix

`a11y-matrix.mjs` запускає axe-core на всіх HTML-файлах локального `dist/` у семи режимах: default, `forced-colors`, `prefers-contrast: more`, `prefers-reduced-motion`, reflow 320 px, zoom 200% і text spacing. Вона також перевіряє overflow, видимість фокуса та окремий контракт головної. Під час CI ця matrix є blocking gate.

Це перевірка реалізації на конкретній збірці, а не сертифікація сайту чи заміна ручної взаємодії з NVDA/VoiceOver.

---

## 6. Reflow references: діагностичний звіт

Reflow screenshot-diff — advisory visual artifact. У CI `REFLOW_ADVISORY=1` означає, що відмінності зображення самі по собі не блокують measured-quality і production deploy. Помилки запуску Playwright, відсутні обов'язкові reference-файли або інші помилки інструментів не стають advisory лише через цей прапорець.

Поточна матриця `reflow-check.mjs` охоплює 19 маршрутів і три ширини viewport: 320, 768 та 1440 px. Для порівняння використовується ImageMagick `compare -fuzz 2% -metric AE`; поріг відмінних пікселів — 0,1%. Для архетипів без baseline створюється screenshot для огляду, а не автоматичний verdict.

Канонічне середовище screenshot references — GitHub Actions `ubuntu-24.04`. Результати залежать від браузера, fontconfig, freetype та raster-бібліотек. Не оновлюй baseline на довільній локальній машині.

Оновлення references потрібне лише після навмисної зміни дизайну та ручного перегляду всіх нових зображень. Команда замінює baseline; не запускай її для звичайної перевірки.

```bash
npm run build
python3 -m http.server 4173 --directory dist >/tmp/koztechie-reflow-server.log 2>&1 &
SERVER_PID=$!

UPDATE_SCREENSHOTS=1 node scripts/reflow-check.mjs

kill "$SERVER_PID" 2>/dev/null || true

git diff -- test-references
```

Запускай це на канонічному `ubuntu-24.04` runner із QA tools та ImageMagick, уже встановленими за lock/config. Перед commit переглянь кожен файл у `test-references/`. Потім зроби звичайний advisory-запуск без `UPDATE_SCREENSHOTS`:

```bash
python3 -m http.server 4173 --directory dist >/tmp/koztechie-reflow-server.log 2>&1 &
SERVER_PID=$!
REFLOW_ADVISORY=1 node scripts/reflow-check.mjs
kill "$SERVER_PID" 2>/dev/null || true
```

Коміть тільки свідомо переглянуті references. Не додавай до цього commit `qa-artifacts/`, тимчасові screenshot-и або довільні файли з локального середовища. Поточні результати зберігаються в `qa-artifacts/reflow/`.

---

## 7. Locked QA tools і оновлення залежностей

QA tools встановлюються окремо в `scripts/tools/`. Їхні точні версії та lockfile — частина відтворюваного середовища.

На момент перевірки репозиторій закріплює `netlify-cli` на `27.20.0` у `scripts/tools/package.json` і lockfile. Не підміняй цей pin глобальною інсталяцією або `npx` без локального lockfile. Upstream-релізи можуть виходити частіше за оновлення репозиторію; це не причина мовчки змінювати версію в runbook.

Станом на 2026-12-19 upstream Netlify CLI має реліз `27.31.0` від 2026-12-17. У репозиторії залишається pin `27.20.0`; оновлення має пройти окремий reviewed PR, а не ручну зміну під час інциденту. Див. [Netlify CLI releases](https://github.com/netlify/cli/releases) та [пакет netlify-cli](https://www.npmjs.com/package/netlify-cli).

Перед оновленням:

1. Перевір Dependabot PR і причину bump.
2. Оновлюй точні версії в `scripts/tools/package.json`; не видаляй lockfile.
3. Перевір, що `npm ci --ignore-scripts` проходить.
4. Пройди build, `npm run qa:all`, Lighthouse desktop/mobile, accessibility matrix, Pa11y/axe, HTML validation та advisory reflow.
5. Не коміть `node_modules/`, `dist/` або тимчасові browser-файли.

Приклад локального встановлення вже зафіксованих залежностей:

```bash
npm ci --ignore-scripts
(cd scripts/tools && npm ci --ignore-scripts)
npx --prefix scripts/tools playwright install chromium
```

Не запускай `npm update` для всього дерева. Не встановлюй `netlify-cli@latest` глобально. Production deploy та rollback мають використовувати лише locked CLI, який уже описаний у workflow і `scripts/rollback-production.mjs`.

---

## 8. Determinism epoch

Для локальної перевірки використовуй timestamp останнього commit, а не поточний час:

```bash
export SOURCE_DATE_EPOCH="$(git log -1 --pretty=%ct)"
npm run check:determinism
```

Workflow встановлює `SOURCE_DATE_EPOCH` автоматично з commit timestamp. Не підставляй довільне значення й не записуй epoch у source-файли.

Після змін lockfile, контенту, шаблонів або build-скриптів запускай determinism у чистому робочому дереві. Якщо робоче дерево змінене, спочатку з'ясуй, який саме commit і який набір змін перевіряєш.

---

## 9. Кешування й оновлення ресурсів

Поточні правила кешування визначаються `static/root/_headers`:

| Ресурс | Політика |
|---|---|
| HTML, включно з головною та NICHLYST HTML | `max-age=0, must-revalidate` |
| `/styles/*` | `max-age=31536000, immutable`; URL містить fingerprint |
| `/nichlyst/*.webp` і `/nichlyst/*.png` | `max-age=604800, stale-while-revalidate=86400` |
| `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png` | `max-age=604800` |
| `/og/*` | `max-age=86400` |

CSS має новий URL після зміни вмісту, тому старий immutable-файл не потрібно перевидавати під тим самим ім'ям. Для NICHLYST-зображення та favicon використовуй нове ім'я файлу й онови всі посилання, коли змінюється сам файл. Не покладайся на query-параметр як єдиний cache-buster.

Не запускай purge CDN навмання. Спочатку перевір фактичний `Cache-Control`, URL ресурсу та те, чи в HTML справді з'явилося нове ім'я.

```bash
curl -sSI https://koztechie.fyi/ | grep -i '^cache-control:'
curl -sSI https://koztechie.fyi/favicon.svg | grep -i '^cache-control:'
curl -sSI https://koztechie.fyi/nichlyst/logo.webp | grep -i '^cache-control:'
```

Після релізу light smoke перевіряє HTML cache policy, а повний live probe перевіряє favicon, OG та спеціальні статичні ресурси.

---

## 10. Первинний тріаж DNS і HTTPS

Цей блок лише читає DNS і перевіряє HTTP. Він нічого не змінює у реєстратора або Netlify.

```bash
HOST=koztechie.fyi

# Делегування й адреси, які зараз повертає resolver.
dig NS "$HOST" +noall +answer
dig A "$HOST" +noall +answer
dig AAAA "$HOST" +noall +answer

# Звичайна production-відповідь.
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' \
  --connect-timeout 5 --max-time 15 "https://$HOST/"

# Перевірка кожної IPv4-адреси без DNS-резолву curl.
for IP in $(dig +short A "$HOST"); do
  printf '%s ' "$IP"
  curl -sS -o /dev/null -w 'HTTP %{http_code}\n' \
    --connect-timeout 5 --max-time 15 \
    --resolve "$HOST:443:$IP" "https://$HOST/" || true
done
```

Для перевірки NS порівнюй відповідь `dig` із переліком nameserver-ів, який зараз показує панель Netlify для цього домену. Не вважай `*.p07.nsone.net` універсальним еталоном для всіх доменів: Netlify призначає nameserver-и для конкретного домену, і перелік треба брати з панелі. Див. [Netlify name servers](https://docs.netlify.com/manage/domains/configure-domains/netlify-name-servers/).

| Симптом | Ймовірна гілка |
|---|---|
| NS не збігаються з активним делегуванням у панелі, A/AAAA відсутні або вказують не на поточну ціль | **A. DNS** |
| `curl --resolve` повертає 200, звичайний запит — ні | **A. DNS / кеш resolver-а / локальна мережа** |
| DNS-відповідь є, але прямий HTTPS не проходить TLS або з'єднання | **B. HTTPS / endpoint Netlify** |
| HTTP 200 є, але віддається неправильний контент чи старий `x-commit` | **C. Deploy / content** |
| Сторінки відкриваються, але відсутні потрібні HTTP-заголовки | **D. Headers** |
| Прямі й звичайні запити не проходять, а статус Netlify повідомляє про інцидент | **E. Netlify** |

Не звіряй A-записи з історичним статичним списком IP. Відповіді можуть залежати від DNS-конфігурації та платформи. Перевіряй поточну ціль у панелі Netlify і всі записи активної DNS-зони.

---

## A. DNS: домен не резолвиться або резолвиться не туди

1. Перевір `NS`, `A` та `AAAA` командами з розділу 10.
2. У Netlify відкрий сторінку домену й звір точний перелік nameserver-ів та цільові записи. У реєстратора перевір, що домен делегований саме на чинні NS.
3. Перевір apex і `www`: тип запису та ціль мають відповідати поточній схемі в DNS-панелі. Не підставляй старі A-IP, не створюй записи за пам'яттю.
4. Якщо прямий запит через `curl --resolve` повертає 200, а звичайний запит ні, перевір інші resolver-и:
   ```bash
   dig @1.1.1.1 A koztechie.fyi +noall +answer
   dig @8.8.8.8 A koztechie.fyi +noall +answer
   ```
   Розбіжність може бути кешем resolver-а або локальної мережі. Не змінюй записи повторно лише через одну застарілу відповідь.
5. Якщо делегування справді неправильне, автор відновлює його за останнім експортом DNS-зони та значеннями з поточної панелі Netlify. Не використовуй попередній експорт як джерело актуальних IP без звірки.
6. Після зміни повтори весь розділ 10, а потім розділ 15.

**Хто змінює DNS:** тільки автор у реєстратора або DNS-панелі. ШІ може прочитати результати `dig`, зіставити їх із документацією та підготувати точний перелік розбіжностей, але не змінює NS чи DNS-записи під час інциденту.

---

## B. HTTPS: DNS відповідає, але TLS або з'єднання не працює

1. Перевір HTTPS і HTTP окремо:
   ```bash
   curl -sS -D - -o /dev/null --max-time 15 https://koztechie.fyi/
   curl -sS -D - -o /dev/null --max-time 15 http://koztechie.fyi/
   ```
   Для HTTP очікується постійний редирект на канонічний HTTPS URL. Перевір `Location`, а не лише код відповіді.
2. Повтори HTTPS-запит через кожну отриману A-адресу через `curl --resolve`. Так ти відділиш проблему DNS від TLS/endpoint.
3. У Netlify перевір custom domain і статус SSL-сертифіката. Якщо сертифікат неактивний або provisioning має помилку, дій за актуальними підказками панелі та офіційної документації.
4. Не вимикай Force HTTPS і не видаляй домен із Netlify, щоб «перезапустити» сертифікат. Не змінюй HSTS як спосіб приховати проблему.
5. Після відновлення перевір HTTP → HTTPS, apex → canonical host, сертифікат і всі основні маршрути.

---

## C. Сторінка не та, 404 або production не відповідає поточному commit

### 1. Перевір активний deploy

Відкрий GitHub → Actions → `Production deploy`. Знайди run за часом або commit SHA. Перевір окремо `Static QA gate`, `Measured quality gate`, `Deploy production`, `Post-deploy live smoke` та `G-01`.

- `static` failed — production deploy не починався.
- `measured-quality` failed — deploy не починався.
- `deploy` failed — перевір лог публікації та активний production deploy; не припускай, що сайт уже оновився.
- `Post-deploy live smoke` failed — перевір `Auto-rollback on smoke failure`, повторний smoke й автоматично створений incident issue.
- `G-01` failed після успішного smoke — перевір email DNS і `security.txt` окремо. Це не означає, що production автоматично повернувся до попереднього deploy.

### 2. Перевір provenance production

```bash
curl -fsS https://koztechie.fyi/version.json
curl -fsS https://koztechie.fyi/ | grep -i 'x-commit'
```

SHA в `/version.json` має збігатися з `x-commit` у HTML. Порівнюй його з commit, який мав бути опублікований. Не використовуй H1 як єдиний маркер версії: текст сторінки може змінюватися незалежно від проблеми deploy.

### 3. Перевір redirects і canonical

`https://koztechie.netlify.app/` не є резервним дзеркалом: він перенаправляє на `https://koztechie.fyi/`. Не використовуй його як незалежний fallback або як доказ, що production доступний поза canonical host.

Для SEO важливі саме фактичні відповіді: один canonical host, серверні редиректи, правильний статус 404, узгоджені canonical/hreflang і відповідність sitemap публічним сторінкам. За підозри на проблему сканування окремо прочитай `robots.txt` і `sitemap.xml`:

```bash
curl -fsS https://koztechie.fyi/robots.txt
curl -fsS https://koztechie.fyi/sitemap.xml | head -40
```

Не виправляй індексацію додаванням `noindex` на всі сторінки або видаленням проблемного URL із sitemap без встановленої причини.

### 4. Відновлення після невдалого релізу

Якщо smoke впав, спочатку перевір автоматичний rollback із того самого workflow run. Скрипт знаходить серед останніх деплоїв попередній `ready` із `context=production`, викликає `restoreSiteDeploy` і перевіряє відновлений сайт light smoke. Для rollback-only режиму є вузький допуск legacy provenance, якщо старий deploy не має `/version.json`; інші перевірки не вимикаються.

Якщо помилка контенту виявлена вже після успішного релізу, виправлення має пройти звичайний GitHub workflow. За потреби автор робить `git revert` проблемного commit у `main`; далі workflow повторно виконує всі gate-и та deploy.

Якщо автоматичний rollback не спрацював і потрібне термінове повернення до відомого доброго deploy, автор може скористатися Netlify Dashboard → Deploys → перевірений попередній production deploy → **Publish deploy**. Це аварійне відновлення, а не альтернативний спосіб публікації нової версії. Перед дією перевір commit SHA, deploy ID, `state=ready` і `context=production`. Після неї обов'язково пройди розділ 15 та зафіксуй ручне втручання.

Netlify описує публікацію попереднього успішного deploy як rollback без повторної збірки: [Manage deploys — Rollbacks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).

---

## D. HTTP-заголовки відсутні або не відповідають контракту

### 1. Перевір production-відповіді

```bash
curl -sSI https://koztechie.fyi/ \
  | grep -iE '^(content-security-policy|strict-transport-security|referrer-policy|permissions-policy|x-content-type-options|x-frame-options|cache-control):'

curl -sSI https://koztechie.fyi/poetry/ \
  | grep -iE '^(x-robots-tag|cache-control):'

curl -sSI https://koztechie.fyi/blog/ \
  | grep -iE '^(x-robots-tag|cache-control):'
```

### 2. Звір локальні джерела

- `static/root/_headers` — фактичні правила заголовків;
- `dist/_headers` — файл, який потрапив у build-артефакт;
- `scripts/check.mjs` — локальний контракт;
- `.github/workflows/deploy.yml` — які саме перевірки виконуються перед deploy і після нього.

Для базової відповіді очікуються CSP з `default-src 'self'`, `script-src 'none'` і `frame-ancestors 'none'`; HSTS із `max-age=31536000` та `includeSubDomains`; `X-Content-Type-Options: nosniff`; `X-Frame-Options: DENY`; актуальні `Referrer-Policy` та `Permissions-Policy`.

`X-Robots-Tag: noai, noimageai` заданий лише для окремих авторських маршрутів і RSS. Це декларативна політика щодо використання контенту, а не `noindex` і не контроль доступу. Не вимагай цього заголовка на головній чи всіх сторінках.

### 3. Якщо локальні файли правильні, а production — ні

Перевір build-артефакт, deploy logs і фактичний вміст `_headers` у `dist/`. Не орієнтуйся на стару фразу в логах на кшталт «оброблено п'ять правил»: кількість і набір правил можуть змінюватися. Критерій — реальні HTTP-заголовки на production та успішний smoke.

Після виправлення джерела змінюй його через `main`, а не через Netlify UI. Production оновлюється тільки після проходження workflow.

---

## E. Повна недоступність Netlify або його endpoint

1. Перевір [Netlify Status](https://www.netlifystatus.com/) та активні інциденти.
2. Порівняй звичайний HTTPS-запит із запитами `curl --resolve` до всіх поточних A-адрес. Якщо напряму endpoint відповідає, а через звичайний resolver — ні, це не доказ аварії Netlify.
3. Якщо і прямі запити не проходять, а статус Netlify підтверджує інцидент, не змінюй DNS і не намагайся перевести домен на історичний сервер.
4. Після завершення інциденту повтори light probe, повний live probe за потреби та браузерний smoke.

`koztechie.netlify.app` перенаправляє на canonical `.fyi`, тому не є незалежним резервним вузлом. Під час аварії Netlify він не дає окремого шляху до сайту.

---

## 11. Після будь-якої дії: обов'язкова верифікація

### 11.1. DNS і HTTPS

```bash
dig NS koztechie.fyi +noall +answer
dig A koztechie.fyi +noall +answer
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' --max-time 15 https://koztechie.fyi/
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' --max-time 15 http://koztechie.fyi/
```

Очікування: NS відповідають поточній панелі DNS; HTTPS для головної повертає 200; HTTP перенаправляє на canonical HTTPS. Для DNS-інциденту додатково перевір кожну A-відповідь через `curl --resolve`.

### 11.2. Production provenance і заголовки

```bash
curl -fsS https://koztechie.fyi/version.json
curl -sSI https://koztechie.fyi/ | grep -iE '^(content-security-policy|strict-transport-security|x-content-type-options|x-frame-options):'
curl -sSI https://koztechie.fyi/poetry/ | grep -i '^x-robots-tag:'
```

Перевір, що SHA в `version.json` відповідає `x-commit` HTML та очікуваному commit. Не записуй PASS лише за кодом 200.

### 11.3. Light smoke

```bash
npm run live-probe:light
```

Очікування: усі контрольні сторінки й спеціальні маршрути доступні, заголовки та provenance відповідають поточному контракту, старі CSS fingerprints залишаються доступними.

Для інциденту, який торкався sitemap, canonical/hreflang, OG, RSS, `security.txt`, email DNS або зовнішніх посилань, додатково запускай повний probe за розділом 4.2.

### 11.4. Браузер

Перевір головну обома мовами, один індекс, один довгий матеріал, NICHLYST, контактну сторінку та 404. Перевір мовний перемикач, активну навігацію, внутрішні посилання й відсутність помилок у консолі. Не обмежуйся одним маршрутом, якщо інцидент зачепив спільний шаблон.

---

## 12. Ролі й повноваження

| Дія | Виконавець |
|---|---|
| Static QA, measured-quality, production deploy, post-deploy smoke й автоматичний rollback | **GitHub Actions** |
| Push у `main` або ручний `workflow_dispatch` на `main` | **Автор** |
| Перегляд GitHub Actions logs, аналіз SHA, HTTP, DNS та підготовка діагностики | **Автор / ШІ в межах доступу** |
| Зміна NS, DNS-записів, доменів і SSL-налаштувань у панелях | **Автор** |
| Аварійне ручне повернення відомого доброго deploy через Netlify Dashboard, якщо workflow rollback не спрацював | **Автор** |
| Зберігання й ротація `NETLIFY_AUTH_TOKEN` і `NETLIFY_SITE_ID` | **Автор; лише GitHub Actions Secrets** |
| Зміна конфігурації, workflow або скриптів | Через Git; усі зміни проходять відповідні gate-и |

ШІ не виконує production deploy через MCP/CLI, не змінює DNS і не обходить gate-и. Він може зібрати факти, прочитати логи, виявити розбіжності та підготувати конкретну пропозицію зміни.

---

## 13. Запис інциденту

Після будь-якого втручання додай запис до `docs/STATE.md` або пов'язаного incident issue. Мінімальні поля:

```text
Дата й час (UTC або з часовим поясом):
Симптом і масштаб:
Маршрути / ресурси:
Перший діагностичний результат:
Причина:
GitHub Actions run URL і commit SHA:
Netlify deploy ID (якщо є):
Виконана дія:
Результат live-probe:light:
Результат повного live-probe (якщо запускався):
Ручне втручання в Netlify/DNS (так/ні, ким, чому):
Незакриті ризики:
Статус: RESOLVED / MONITORING / BLOCKED
```

Не редагуй історичний запис так, щоб він удавав, ніби перевірка відбулася раніше. Новий стан — новий запис із датою й доказом.

---

## Швидка картка

Тільки read-only діагностика. Жодна з цих команд не публікує production.

```bash
HOST=koztechie.fyi

dig NS "$HOST" +noall +answer
dig A "$HOST" +noall +answer
dig AAAA "$HOST" +noall +answer

curl -sS -o /dev/null -w 'HTTPS %{http_code}\n' --max-time 15 "https://$HOST/"
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' --max-time 15 "http://$HOST/"

curl -sS https://$HOST/version.json
curl -sSI "https://$HOST/" | grep -iE '^(content-security-policy|strict-transport-security|x-content-type-options|x-frame-options|cache-control):'
curl -sSI "https://$HOST/poetry/" | grep -i '^x-robots-tag:'

npm run live-probe:light
```

**Порядок:** симптом → DNS/TLS/HTTP triage → одна визначена гілка A–E → обережна дія → light smoke → за потреби full probe → запис у `docs/STATE.md`.

---

## Зовнішня документація

- [Netlify: nameservers](https://docs.netlify.com/manage/domains/configure-domains/netlify-name-servers/) — перелік nameserver-ів для конкретного домену береться з Netlify Dashboard; не переносити його з іншої зони.
- [Netlify: manage deploys and rollbacks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) — публікація попереднього успішного deploy як rollback.
- [Netlify CLI releases](https://github.com/netlify/cli/releases) — історія релізів CLI; версія в репозиторії визначається lockfile, а не сторінкою latest.

Зовнішня документація змінюється. Перед зміною DNS, rollback-процедури чи інструментів звіряй поточний офіційний опис і чинні конфігураційні файли репозиторію.
