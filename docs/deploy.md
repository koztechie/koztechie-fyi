# Деплой і домени: koztechie.fyi

**Канонічний production URL:** `https://koztechie.fyi/`
**Хостинг:** Netlify
**Єдиний production deploy:** `.github/workflows/deploy.yml`
**Конфігурація доменних редиректів:** `static/root/_redirects`
**HTTP-заголовки:** `static/root/_headers`

Цей документ описує чинну схему хостингу, порядок production-публікації та межі ручного втручання. Це не інструкція з первинного налаштування Netlify: міграція з попереднього хостингу завершена, а її історичні деталі не повинні перетворюватися на поточні інструкції.

Для діагностики інцидентів використовуй [`docs/runbook.md`](runbook.md). Він містить процедури перевірки DNS, TLS, HTTP, заголовків, provenance, smoke-тестів і відновлення після невдалого deploy.

## 1. Поточна схема

| Компонент | Чинний стан |
|---|---|
| Канонічний домен | `koztechie.fyi` |
| Production-хостинг | Netlify |
| Основний репозиторій | `koztechie/koztechie-fyi` |
| Production-гілка | `main` |
| Production workflow | `.github/workflows/deploy.yml` |
| Конфігурація Netlify | `netlify.toml` |
| Node.js | Версія з `.nvmrc`; наразі `22.22.2` |
| Build output | `dist/` |
| Доменні редиректи | `static/root/_redirects` |
| HTTP-заголовки | `static/root/_headers` |
| Інциденти та діагностика | `docs/runbook.md` |

`koztechie.fyi` — єдиний канонічний host. `www.koztechie.fyi`, `koztechie.netlify.app` і старий домен `koztechie.pp.ua` мають перенаправляти на нього відповідно до правил у `static/root/_redirects`.

Не використовуй альтернативний домен як незалежне резервне дзеркало: редирект на canonical host не створює окремої копії production.

Фактичні DNS-значення залежать від активної конфігурації домену в Netlify та DNS-провайдера. Не зберігай IP-адреси, NS або цілі ALIAS/CNAME у цьому документі як незмінні константи. Джерело актуальних значень — панелі Netlify та DNS-провайдера.

## 2. Production-публікація

Production публікує тільки `.github/workflows/deploy.yml`.

Workflow запускається:
- push-ем у `main`;
- вручну через `workflow_dispatch` із `main`.

Deploy job має виконуватися лише після успішного завершення обох обов'язкових gate-ів:

1. `Static QA gate`;
2. `Measured quality gate`.

Після них workflow:
1. завантажує артефакт збірки, створений static job;
2. звіряє SHA-256 артефакту;
3. публікує саме цей артефакт у Netlify;
4. виконує post-deploy live smoke;
5. запускає автоматичний rollback, якщо post-deploy smoke завершується помилкою;
6. створює incident issue після помилки smoke.

Не збирай production окремо від артефакту, який пройшов gate-и. Не підмінюй перевірений артефакт локальною збіркою.

### Заборонені способи публікації

- локальний `netlify deploy --prod`;
- Netlify CLI з робочої машини;
- Netlify MCP або інший зовнішній інструмент для production deploy;
- Netlify Git auto-deploy;
- ручне завантаження `dist/` через панель;
- прямий push у `main` в обхід pull request та обов'язкових перевірок;
- будь-яке обходження невдалого gate або branch protection.

`netlify.toml` навмисно вимикає незалежну Git-публікацію через `ignore = "exit 0"`. Його build-команда не є альтернативним production workflow. Не прибирай це обмеження, щоб «полагодити» автоматичний deploy Netlify.

### Секрети

`NETLIFY_AUTH_TOKEN` і `NETLIFY_SITE_ID` використовуються GitHub Actions як repository secrets. Не зберігай їх у `.env`, локальних конфігураціях, документації, комітах або повідомленнях.

Локальний Netlify CLI не повинен мати авторизованого production-доступу. Не проси автора передавати токен у чат або вставляти його в команду.

## 3. Збірка та quality gates

Node.js визначається файлом `.nvmrc`. Не дублюй версію в документації як незалежне джерело істини. Перевіряй узгодженість через `npm run check:node-pin`.

Основні команди локальної перевірки:

```bash
npm ci --ignore-scripts
npm run build
npm run check
```

Це базова локальна перевірка, а не повний еквівалент production workflow. CI додатково перевіряє детермінованість збірки, цілісність артефакту, статичну QA, вимірювані бюджети, Lighthouse, доступність, HTML та production smoke.

Production workflow використовує:
- `npm run check:determinism`;
- `npm run build`;
- `npm run qa:all`;
- перевірку SHA-256 build-артефакту;
- Lighthouse desktop і mobile;
- матрицю доступності;
- Pa11y/axe та HTML validation;
- `npm run live-probe:light` після deploy.

Повний перелік кроків визначає актуальний `.github/workflows/deploy.yml`. Не копіюй його вміст у цей документ: дубльована конфігурація швидко застаріває.

Якщо локальна перевірка або CI не проходить, не публікуй зміни. Знайди причину, виправ її в Git і повтори перевірки через затверджений workflow.

## 4. DNS і домени

### 4.1. Канонізація host

Чинні правила містяться в `static/root/_redirects`. Серед них:
- `koztechie.netlify.app` → `https://koztechie.fyi/`;
- `www.koztechie.fyi` → `https://koztechie.fyi/`;
- `koztechie.pp.ua` та його варіанти → `https://koztechie.fyi/`;
- HTTP-варіанти домену → canonical HTTPS host;
- окремі path redirects і локалізована 404.

Порядок правил має значення: перше відповідне правило перемагає. Специфічні маршрути мають передувати загальним catch-all. `301!` — Netlify-специфічний синтаксис примусового редиректу; не видаляй `!` без перевірки shadowing від наявних файлів.

Не додавай редиректи до документації як друге джерело істини. Зміни маршрутів внось у `_redirects` і синхронізуй із `docs/redirects.md` та `docs/routes.md` за чинною процедурою.

### 4.2. Перевірка DNS

Для read-only діагностики:

```bash
dig NS koztechie.fyi +noall +answer
dig A koztechie.fyi +noall +answer
dig AAAA koztechie.fyi +noall +answer
dig CNAME www.koztechie.fyi +noall +answer
```

Не очікуй, що `www` обов'язково поверне CNAME у кожній конфігурації: DNS-відповідь залежить від фактичного запису та провайдера. Зіставляй результат із поточною конфігурацією в Netlify й активній DNS-зоні.

Не використовуй старі IP попереднього AWS/openresty-хостингу як цілі для відновлення. Старий сервер — історична частина міграції, а не резервний production.

### 4.3. Хто змінює DNS

Зміни NS, A/AAAA, ALIAS/ANAME, CNAME та TXT у панелі реєстратора або DNS-провайдера виконує автор.

Агент може:
- прочитати DNS-відповіді;
- порівняти їх із поточною конфігурацією Netlify;
- виявити розбіжності;
- підготувати точний перелік необхідних змін.

Агент не змінює DNS самостійно й не підставляє значення зі старих нотаток.

Після будь-якої зміни DNS перевіряй NS, усі релевантні записи, HTTP, HTTPS та canonical redirects. Враховуй TTL і кешування resolver-ів; одна застаріла відповідь не є підставою повторно змінювати зону.

## 5. HTTPS і безпекові заголовки

TLS-сертифікат для canonical domain керується Netlify. Його фактичний стан перевіряй у Netlify Domain management / HTTPS та незалежним HTTPS-запитом. Не роби висновок про чинність сертифіката лише з того, що домен присутній у панелі.

Базова перевірка:

```bash
curl -sS -D - -o /dev/null --max-time 15 https://koztechie.fyi/
curl -sS -D - -o /dev/null --max-time 15 http://koztechie.fyi/
curl -sS -D - -o /dev/null --max-time 15 https://www.koztechie.fyi/
```

Перевіряй код відповіді та `Location`. Очікувана поведінка:
- canonical HTTPS host віддає сторінку;
- HTTP перенаправляється на HTTPS;
- `www` перенаправляється на apex;
- інші доменні варіанти перенаправляються на canonical host.

Заголовки задаються в `static/root/_headers`. Поточна конфігурація включає:
- Content-Security-Policy з `default-src 'self'`, `script-src 'none'` і `frame-ancestors 'none'`;
- HSTS із `max-age=31536000; includeSubDomains`;
- Referrer-Policy;
- Permissions-Policy;
- X-Content-Type-Options;
- X-Frame-Options;
- вибірковий `X-Robots-Tag` для визначених авторських маршрутів і RSS;
- правила кешування для окремих типів ресурсів.

Не копіюй значення заголовків у цей документ як альтернативну конфігурацію. Джерело істини — `static/root/_headers`, а критерій фактичної поведінки — production HTTP-відповідь і CI-перевірки.

`X-Robots-Tag: noai, noimageai` не є `noindex` і не вимикає доступ до сторінки. Він застосовується лише до визначених маршрутів. Не вимагай його на всьому сайті й не змінюй область дії без окремого рішення.

## 6. Перевірка production після deploy

Workflow запускає `npm run live-probe:light` після публікації. Цей smoke перевіряє критичні production-відповіді, заголовки, redirects, provenance та CSS fingerprints.

Для ручної read-only діагностики:

```bash
curl -fsS https://koztechie.fyi/version.json
curl -sSI https://koztechie.fyi/ \
  | grep -iE '^(content-security-policy|strict-transport-security|referrer-policy|permissions-policy|x-content-type-options|x-frame-options):'
curl -sSI https://koztechie.fyi/poetry/ \
  | grep -i '^x-robots-tag:'
curl -fsS https://koztechie.fyi/robots.txt
curl -fsS https://koztechie.fyi/sitemap.xml | head -40
```

Перевір:
- `/version.json` відповідає очікуваному commit;
- `x-commit` у HTML узгоджується з provenance;
- canonical redirects не створюють циклів;
- HTTPS працює;
- заголовки відповідають `static/root/_headers`;
- `robots.txt` посилається на canonical sitemap;
- sitemap містить канонічні URL;
- 404 повертає HTTP 404, а не 200;
- мовні версії та `hreflang` узгоджені.

Якщо інцидент зачіпає sitemap, canonical/hreflang, RSS, зовнішні посилання, email DNS або `security.txt`, запускай повний production probe згідно з `docs/runbook.md`.

Не оголошуй перевірку успішною лише тому, що головна повернула HTTP 200.

## 7. Rollback

Після помилки post-deploy smoke workflow запускає `scripts/rollback-production.mjs`. Скрипт відповідає за пошук попереднього успішного production deploy, його відновлення та повторну light-перевірку.

Порядок дій під час невдалого deploy:

1. Відкрий відповідний run у GitHub Actions.
2. Перевір результат `Post-deploy live smoke`.
3. Перевір лог `Auto-rollback on smoke failure`.
4. Переконайся, що попередній production deploy відновлено.
5. Перевір canonical URL, provenance та light smoke.
6. Переглянь створений incident issue й зафіксуй причину.

Не запускай ручний rollback паралельно з автоматичним, поки не встановлено результат автоматичної процедури.

Якщо автоматичний rollback не спрацював і потрібне термінове відновлення, автор може опублікувати перевірений попередній production deploy через Netlify Dashboard. Це аварійна процедура відновлення, а не альтернативний спосіб публікації нової версії. Перед дією звір deploy ID, стан `ready`, production context і commit SHA. Після відновлення обов'язково виконай smoke та зафіксуй ручне втручання.

Не повертай DNS на історичний AWS/openresty сервер. Не змінюй NS або записи навмання. Детальний алгоритм тріажу — у [`docs/runbook.md`](runbook.md).

## 8. Стан міграції та історичні дані

Первинне перенесення `koztechie.fyi` на Netlify завершене. Історичні записи про:
- IP старого AWS/openresty сервера;
- перші DNS-зміни в Spaceship;
- видачу початкового Let's Encrypt сертифіката;
- перші deploy ID;
- початкову кількість сторінок і правил;
- старі номери етапів та статуси виконання

не є актуальною конфігурацією й не повинні використовуватися для операційних рішень.

Якщо ці дані потрібні для аудиту історії міграції, зберігай їх як датовані свідчення. Не оновлюй старий запис так, ніби він описував поточний стан на дату первинного налаштування.

Не видаляй `koztechie.pp.ua` або його редиректи лише на підставі старої примітки «після індексації». Рішення про припинення підтримки домену має враховувати фактичну індексацію, зовнішні посилання, трафік, ризик втрати старих адрес і окреме рішення автора.

## 9. Джерела істини

| Питання | Джерело |
|---|---|
| Дозволений production deploy і gate-и | `.github/workflows/deploy.yml` |
| Незалежний Netlify Git deploy вимкнено | `netlify.toml` |
| Node.js pin | `.nvmrc` |
| Build і перевірки | `package.json`, `scripts/`, GitHub Actions |
| Доменні та path redirects | `static/root/_redirects`, `docs/routes.md`, `docs/redirects.md` |
| HTTP-заголовки та кешування | `static/root/_headers` |
| Production probes і rollback | `scripts/live-probe*.mjs`, `scripts/rollback-production.mjs` |
| Повний порядок інцидентного реагування | `docs/runbook.md` |
| Принципи та межі | `CONSTITUTION.md`, `ANTI-ROADMAP.md`, `docs/DECISIONS.md` |

Якщо цей документ суперечить workflow, конфігурації або чинному канону рішень, не обирай зручний варіант мовчки. Зафіксуй суперечність, визнач джерело нормативної вимоги й онови документацію через задокументоване рішення, якщо змінюється принцип.

## 10. Межі тверджень

Не називай сайт доступним, безпечним, проіндексованим або повністю відновленим без відповідної перевірки.

Розрізняй:
- **конфігурацію** — що записано у файлах репозиторію;
- **стан платформи** — що показує Netlify та GitHub Actions;
- **фактичну відповідь** — що повертає DNS або production endpoint;
- **перевірку** — яку команду чи тест реально виконано;
- **історичний факт** — що було підтверджено на конкретну дату.

Не використовуй старі IP, deploy ID, лічильники сторінок або результати перевірок як докази поточного стану.

---

**Головне правило:** production — тільки через `.github/workflows/deploy.yml`. DNS і TLS — за поточною конфігурацією провайдера. Відкат — за runbook і перевіреними deploy-артефактами. Жодних ручних обхідних шляхів і жодних припущень замість перевірки.
