# Відновлення з нуля — A4 (PLAN 165)

**Призначення:** від порожньої машини до відновленого production `koztechie.fyi`. Короткий операційний чекліст для друку на один аркуш.

Повні процедури: `docs/deploy.md`, `docs/runbook.md`, `docs/environment.md`, `docs/recovery.md`.

## 1. Що потрібно мати

- Доступ до GitHub і Netlify через менеджер паролів. 2FA — окремо.
- Зашифровані резервні копії поза Git (PLAN 9): `red-lines.md`, `DEATH.md`.
- Git, Node.js версії з `.nvmrc` (**22.22.2** у поточному репозиторії), npm.
- Доступ до GitHub Actions і налаштовані repository secrets `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`.
- Для локальної збірки — системні інструменти, перелічені в `docs/environment.md`. Самого Node.js недостатньо для відтворення всього CI-середовища.

Не зберігай токени, 2FA-коди та приватні резервні копії в репозиторії або відкритих повідомленнях.

## 2. Відновлення репозиторію та локальна збірка

```bash
git clone https://github.com/koztechie/koztechie-fyi.git
cd koztechie-fyi

# Перевірити версію Node.js
cat .nvmrc
node --version

# Встановити залежності й зібрати сайт
npm ci --ignore-scripts
npm run build
npm run check
npm run validate
```

Результат збірки — `dist/`.

Це локальна перевірка, а не production deploy. Вона не замінює CI, вимірювані quality gate-и, перевірку SHA-256 артефакту та post-deploy smoke.

## 3. Відновлення production

**Єдиний штатний шлях публікації — `.github/workflows/deploy.yml`.**

1. Перевір доступність GitHub Actions, Netlify site та repository secrets.
2. Переконайся, що production-гілка — `main`, а обов'язкові перевірки й branch protection працюють.
3. Внеси необхідні зміни через pull request. Не обходь перевірки прямим push у `main`.
4. Після злиття workflow має послідовно виконати:
   - Static QA gate;
   - Measured quality gate;
   - перевірку SHA-256 артефакту;
   - production deploy;
   - post-deploy live smoke.
5. Якщо post-deploy smoke завершується помилкою, workflow має спробувати автоматичний rollback і створити incident issue.

Ручний запуск через `workflow_dispatch` допустимий лише для `main`.

**Заборонено:** локальний `netlify deploy --prod`, Netlify CLI з робочої машини, Netlify MCP, Netlify Git auto-deploy і ручне завантаження `dist/` через панель. `netlify.toml` навмисно вимикає незалежну Git-публікацію.

Якщо Netlify site або його конфігурацію втрачено, спочатку віднови інфраструктуру та доступи за `docs/deploy.md`. Не намагайся замінити це ручним завантаженням збірки.

## 4. DNS, домени та HTTPS

- Канонічна адреса: `https://koztechie.fyi/`.
- `www.koztechie.fyi`, `koztechie.netlify.app` і `koztechie.pp.ua` мають перенаправляти на canonical host відповідно до `static/root/_redirects`.
- Конфігурація доменних редиректів — `static/root/_redirects`. Не створюй паралельне джерело правил у документації.
- DNS-провайдера, NS, A/AAAA, ALIAS/ANAME та CNAME перевіряй за фактичною конфігурацією Netlify й активною DNS-зоною. Не використовуй старі значення з цього або інших історичних документів.
- Перед будь-якою зміною DNS експортуй усю змінювану зону. Якщо експортувати її неможливо — збережи повний перелік записів. Архів має бути датований і зберігатися поза Git.
- DNS змінює автор. Не підставляй шаблонні IP, не змінюй NS навмання й не повертай домен на старий сервер.
- TLS-сертифікат і Force HTTPS перевіряй у Netlify та незалежним HTTPS-запитом. Не вважай наявність домену в панелі доказом справності HTTPS.

## 5. Перевірка після відновлення

```bash
# DNS
dig NS koztechie.fyi +noall +answer
dig SOA koztechie.fyi +noall +answer
dig A koztechie.fyi +noall +answer
dig AAAA koztechie.fyi +noall +answer
dig CNAME www.koztechie.fyi +noall +answer

# HTTP / HTTPS / redirects
curl -sS -D - -o /dev/null --max-time 15 https://koztechie.fyi/
curl -sS -D - -o /dev/null --max-time 15 http://koztechie.fyi/
curl -sS -D - -o /dev/null --max-time 15 https://www.koztechie.fyi/

# Production provenance
curl -fsS https://koztechie.fyi/version.json
curl -sSI https://koztechie.fyi/ | grep -i '^x-commit:'
```

Перевір не лише HTTP 200, а й:

- canonical host та відсутність циклів редиректів;
- відповідність production commit очікуваному SHA;
- чинність TLS-сертифіката;
- CSP, HSTS та інші заголовки з `static/root/_headers`;
- доступність CSS та інших fingerprinted-ресурсів;
- коректні `robots.txt`, `sitemap.xml`, canonical і `hreflang`;
- статус 404 для неіснуючих сторінок.

`curl --resolve` можна використовувати для окремої перевірки endpoint без звичайного DNS-резолвінгу. Але не підмінюй цим перевірку делегування та фактичних DNS-записів.

**G-13 — щоквартальний дрил:** збережи актуальний експорт DNS-зони, перевір NS і SOA через `dig`, звір відповіді з конфігурацією реєстратора та DNS-провайдера. Будь-яка невідповідність — причина зупинитися й розібратися, а не змінювати записи навмання.

Після відновлення виконай `npm run live-probe:light`. Якщо потрібна повна перевірка — дотримуйся процедури з `docs/runbook.md`.

## 6. Аварії

1. Визнач, що саме не працює: DNS, TLS, Netlify, deploy, HTTP, контент чи окремий ресурс.
2. Перевір останній GitHub Actions run, production commit і фактичні HTTP-відповіді.
3. Не запускай взаємовиключні виправлення одночасно.
4. Якщо smoke виявив проблему, перевір результат автоматичного rollback. Не запускай ручний відкат паралельно з ним.
5. Якщо автоматичний rollback не спрацював, дій за аварійною процедурою з `docs/deploy.md`.
6. Зафіксуй інцидент у `docs/STATE.md`.

Статус Netlify: <https://www.netlifystatus.com>.

**Головне правило:** збірка — локально або в CI; production deploy — тільки через GitHub Actions; DNS — за фактичною конфігурацією; відновлення — за перевіреними артефактами й задокументованою процедурою. Жодних ручних обхідних шляхів і жодних припущень замість перевірок.
