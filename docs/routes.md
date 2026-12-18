# ROUTES.MD: УНІВЕРСАЛЬНА КАРТА МАРШРУТІВ (ВУЗОЛ-0)

**Статус: ЗАТВЕРДЖЕНО** (етап 063, §80).

**Мета:** описати маршрути сайту так, щоб їх можна було обслуговувати на
**будь-якому** статичному хості — Netlify, nginx, Apache чи звичайному
файловому сервері — не змінюючи змісту. Цей документ — **універсальна карта**
(семантика); Netlify-специфічний синтаксис ізольовано в
`static/root/_redirects` (кінець файлу — секція «NETLIFY-СПЕЦИФІЧНЕ»).

**Пов'язані документи:**

- `docs/redirects.md` (§79) — реєстр змінених маршрутів: джерело → кінцевий URL.
- `docs/sitemap.md` — призначення, шаблон, джерело, локалізація, індексація,
  місце в навігації кожного маршруту.
- `docs/ARCHITECTURE.md` §9 — домен-рівневі правила.

---

## 1. Що генерується (спільне для всіх хостів)

`dist/` — чиста статика: HTML, CSS, файли, `version.json`, `_redirects`.
Жодного серверного коду, жодних залежностей від API. Кожен маршрут сайту —
файл `dist/<url>/index.html`. Джерело збірки — `npm run build`.

---

## 2. Класи маршрутів

| Клас | Приклад | Обслуговування | Статус за замовчуванням |
|---|---|---|---|
| Сторінки верхнього рівня | `/funding/` | `dist/funding/index.html` | 200 |
| Індекси секцій | `/blog/` | `dist/blog/index.html` | 200 |
| Підсторінки-записи | `/blog/[slug]/` | `dist/blog/<slug>/index.html` | 200 |
| Парна мова | `/en/funding/` | `dist/en/funding/index.html` | 200 |
| Заглушка перекладу | `/en/poetry/[slug]/` (немає перекладу) | `dist/en/.../index.html` (`noindex`, §35.2) | 200 + `noindex` |
| Неіснуючий uk-маршрут | `/нічого/` | немає файлу | **404** (`dist/404.html`) |
| Неіснуючий en-маршрут | `/en/нічого/` | немає файлу | **404** (`dist/en/404.html`) |
| Змінений маршрут | `/manifesto/` | правило редиректу | **301** → `/manifest/` |
| Канонізація індексу | `/index.html` | правило редиректу | **301** → `/` |
| Не-HTML ресурси | `/feed.xml`, `/sitemap.xml`, `/favicon.ico` | файли в `dist/` | 200 |

---

## 3. Універсальні вимоги до хоста

Кожен хост **має** задовольнити ці вимоги (H1–H7), щоб сайт працював так
само, як на Netlify:

- **H1. Каталожний індекс.** Кожна директорія обслуговується своїм
  `index.html` (`/x/` → `dist/x/index.html`). Без `.html` у URL.
- **H2. Статус 404 для відсутніх файлів.** Неіснуючий маршрут → **404**
  (не 200 і не SPA-fallback). Сторінка помилки: `/404.html` для всього
  сайту, `/en/404.html` — для будь-якого неіснуючого `/en/*` (локалізована
  404-маршрутизація). Сторінки 404 — `noindex`.
- **H3. Канонізація хоста (301).** Усі варіанти ведуть на
  `https://koztechie.fyi`: `www.`, `http://`, `koztechie.netlify.app`,
  `koztechie.pp.ua` (усі схеми), `http://koztechie.fyi` → `https://`.
  Правила pp.ua — тимчасові (видалити після індексації `.fyi`).
- **H4. HTTPS.** `http://` → `https://` тим самим шляхом (301).
- **H5. Канонізація індексу (301).** `/index.html` → `/`.
  Кожен `/x/index.html` → `/x/` (примусова канонізація; на Netlify це
  генерує постобробник, блок T-6.1 у `dist/_redirects`).
- **H6. Змінені маршрути (301).** Кожне правило з `docs/redirects.md`
  (реєстр) має бути реалізоване: `/manifesto/` → `/manifest/`,
  старі поетичні слаги тощо. **Без циклів і ланцюжків; видалені сторінки не
  ведуть на головну** (заборони §79, перевіряє гейт «7р-б»).
- **H7. Порядок правил.** Специфічні правила ДО catch-all:
  `/en/manifesto/` → `/en/manifest/` має спрацювати раніше за
  «усі `/en/*` → 404».

---

## 4. Що є Netlify-специфічним (ізольовано)

У `static/root/_redirects` це позначено секцією «NETLIFY-СПЕЦИФІЧНЕ»:

1. **Формат файлу `_redirects`** у корені `dist/` — контракт Netlify.
2. **`!` (force)** — знімає shadowing, коли відповідний `index.html` уже
   існує (потрібно для H5 на `/`).
3. **`:splat`** — шаблон підстановки для `*`.
4. **Домен `koztechie.netlify.app`** — канонізація deploy-URL платформи.

Семантика цих правил (H3, H5, H6) — універсальна; переносити треба
поведінку, не синтаксис.

---

## 5. Реалізація на інших хостах

### 5.1. nginx (орієнтовний фрагмент; фінальна версія — при фактичному розгортанні)

```nginx
server {
    listen 443 ssl;
    server_name koztechie.fyi;
    root /var/www/koztechie-fyi;          # = dist/
    index index.html;

    # H4/H3: окремий server-блок для http → https і www/pp.ua → apex:
    # return 301 https://koztechie.fyi$request_uri;

    # H5: канонізація індексів
    location ~ ^/(.*)/index\.html$ { return 301 /$1/; }
    location = /index.html          { return 301 /; }

    # H6: змінені маршрути (реєстр — docs/redirects.md)
    location = /manifesto/         { return 301 /manifest/; }
    location = /en/manifesto/      { return 301 /en/manifest/; }
    location = /poetry/koleso-sansary/        { return 301 /poetry/vnutrishnya-monholiya/; }
    location = /poetry/vnutrishnia-mongoliia/ { return 301 /poetry/vnutrishnya-monholiya/; }
    location = /poetry/chynyv-yak-vchyly/     { return 301 /poetry/chynyv-tak-yak-vchyly/; }

    # H2: неіснуючі /en/* → /en/404.html зі статусом 404
    location /en/ { try_files $uri $uri/ @en_missing; }
    location @en_missing {
        error_page 404 /en/404.html;
        return 404;
    }

    # H1/H2: решта — статика, 404 → /404.html зі статусом 404
    location / { try_files $uri $uri/ =404; }
    error_page 404 /404.html;
}
```

### 5.2. Apache (`.htaccess`, `mod_rewrite` увімкнено)

```apache
# H4/H3: https + канонічний хост
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^koztechie\.fyi$ [NC]
RewriteRule ^(.*)$ https://koztechie.fyi/$1 [R=301,L]

# H5: канонізація індексів
RewriteRule ^index\.html$ / [R=301,L]
RewriteRule ^(.+)/index\.html$ /$1/ [R=301,L]

# H6: змінені маршрути
RewriteRule ^manifesto/$ /manifest/ [R=301,L]
RewriteRule ^en/manifesto/$ /en/manifest/ [R=301,L]
RewriteRule ^poetry/koleso-sansary/$ /poetry/vnutrishnya-monholiya/ [R=301,L]
RewriteRule ^poetry/vnutrishnia-mongoliia/$ /poetry/vnutrishnya-monholiya/ [R=301,L]
RewriteRule ^poetry/chynyv-yak-vchyly/$ /poetry/chynyv-tak-yak-vchyly/ [R=301,L]

# H2: неіснуючі /en/* → 404 з англійською заглушкою
RewriteCond %{REQUEST_URI} ^/en/
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /en/404.html [R=404,L]

# H2: решта відсутніх → українська 404
ErrorDocument 404 /404.html
```

### 5.3. Звичайний файловий сервер (без CGI/rewrite)

**Працює без налаштувань:** H1 (якщо ввімкнено directory index), усі
статичні сторінки, обидві мови, заглушки, фіди, `sitemap.xml`.

**Не працює (потребує налаштування чи прийняття компромісу):**

| Вимога | Наслідок без неї | Компроміс |
|---|---|---|
| H2 (404) | власна 404-сторінка хоста замість `/404.html` | налаштувати хост |
| H3/H4 (хост/HTTPS) | дубль контенту на `www`/`http` | налаштувати хост |
| H5 (індекси) | `/x/` і `/x/index.html` — два URL | прийняти дубль або обрати хост із rewrite |
| H6 (змінені маршрути) | старі URL → 404 (втрата SEO-історії) | прийняти 404 або обрати хост із rewrite |

**Висновок:** хост без підтримки rewrite-правил придатний лише як
read-only дзеркало; для production обирати хост із повним H1–H7.

---

## 6. Чек-лист міграції (коли змінювати хост)

1. `npm run build` → артефакт `dist/` (незмінний між хостами).
2. Реалізувати H1–H7 на новому хості (секція 5 — орієнтир).
3. Прогнати гейти: `npm run check` («7р», «7р-б»), `npm run test:live-probe`
   проти нового URL.
4. Верифікувати: 301 на `/manifesto/`, 404 на `/en/нічого/` (з англійською
   заглушкою), `/index.html` → `/`, `www` → apex, обидві мови.
5. DNS-перехід; pp.ua-правила лишити до індексації `.fyi`.

**Дата рішення:** 2026-12-18 (етап 063).
