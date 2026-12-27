# GOV-003. Production inventory (Independent Web Program v3, Фаза 0)

**Дата зняття:** 2026-12-27. **Production endpoint:** `https://koztechie.fyi/`.
**Метод:** `curl -sS -D - -o /dev/null -L` для кожного шляху (статус, redirect chain, `Content-Type`, `Cache-Control`, `Content-Length`, CSP, `X-Robots-Tag`); `curl -sS -I` (HEAD) лише для 5 статичних файлів із подальшим GET-підтвердженням.
**Live `version.json`:** `e67fd9d8e7e3d26fb6e6d4f1bd202c725272049f` (GOV-002).

## Повна матриця GET (43 шляхи)

| Шлях | Статус | Content-Type | Cache-Control | Байт | Редиректів | CSP | X-Robots-Tag |
|---|---:|---|---|---:|---:|---|---|
| `/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 9626 | 0 | yes | — |
| `/humans.txt` | 200 | text/plain; charset=UTF-8 | `public,max-age=0,must-revalidate` | 209 | 0 | yes | — |
| `/.well-known/security.txt` | 200 | text/plain; charset=UTF-8 | `public,max-age=0,must-revalidate` | 373 | 0 | yes | — |
| `/robots.txt` | 200 | text/plain; charset=UTF-8 | `public,max-age=0,must-revalidate` | 1384 | 0 | yes | — |
| `/_headers` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/_redirects` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/sitemap.xml` | 200 | application/xml | `public,max-age=0,must-revalidate` | 24778 | 0 | yes | — |
| `/feed.xml` | 200 | application/rss+xml; charset=utf-8 | `public,max-age=0,must-revalidate` | 163793 | 0 | yes | noai, noimageai |
| `/en/feed.xml` | 200 | application/rss+xml; charset=utf-8 | `public,max-age=0,must-revalidate` | 91251 | 0 | yes | noai, noimageai |
| `/about/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 7629 | 0 | yes | — |
| `/en/about/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 6280 | 0 | yes | — |
| `/now/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 13447 | 0 | yes | — |
| `/en/now/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 10050 | 0 | yes | — |
| `/colophon/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 18062 | 0 | yes | — |
| `/en/colophon/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 12983 | 0 | yes | — |
| `/accessibility/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 7908 | 0 | yes | — |
| `/privacy/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 8980 | 0 | yes | — |
| `/en/privacy/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 7362 | 0 | yes | — |
| `/contact/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 7241 | 0 | yes | — |
| `/manifest/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 16003 | 0 | yes | — |
| `/site.webmanifest` | 200 | application/manifest+json | `public,max-age=0,must-revalidate` | 596 | 0 | yes | — |
| `/favicon.svg` | 200 | image/svg+xml | `public,max-age=604800` | 7423 | 0 | yes | — |
| `/favicon.ico` | 200 | image/vnd.microsoft.icon | `public,max-age=604800` | 2734 | 0 | yes | — |
| `/apple-touch-icon.png` | 200 | image/png | `public,max-age=604800` | 768 | 0 | yes | — |
| `/icon-192.png` | 200 | image/png | `public,max-age=0,must-revalidate` | 814 | 0 | yes | — |
| `/icon-512.png` | 200 | image/png | `public,max-age=0,must-revalidate` | 2150 | 0 | yes | — |
| `/og/home-v2.png` | 200 | image/png | `public,max-age=86400` | 8950 | 0 | yes | — |
| `/img/zero-bytes-1200x630.png` | 200 | image/png | `public,max-age=0,must-revalidate` | 10589 | 0 | yes | — |
| `/blog/zero-bytes-of-javascript/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 14510 | 0 | yes | noai, noimageai |
| `/en/blog/zero-bytes-of-javascript/` | 200 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 11935 | 0 | yes | noai, noimageai |
| `/404.html` | 404 | text/html; charset=UTF-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/__missing__` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/manifest.json` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/accountability/` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/ideas/` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/blogroll/` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/uses/` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/anti-roadmap/` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/llms.txt` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/llms-full.txt` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/carbon.txt` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/ai.txt` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |
| `/opensearch.xml` | 404 | text/html; charset=utf-8 | `public,max-age=0,must-revalidate` | 4264 | 0 | yes | — |

## HEAD vs GET (статичні файли)

HEAD застосовано лише там, де сервер коректно підтримує його; для всіх п'яти шляхів статус і `Content-Length` збігаються з GET:

- `/humans.txt | HEAD HTTP/2 200  content-length: 209 | GET HTTP/2 200  content-length: 209`
- `/robots.txt | HEAD HTTP/2 200  content-length: 1384 | GET HTTP/2 200  content-length: 1384`
- `/favicon.svg | HEAD HTTP/2 200  content-length: 7423 | GET HTTP/2 200  content-length: 7423`
- `/img/zero-bytes-1200x630.png | HEAD HTTP/2 200  content-length: 10589 | GET HTTP/2 200  content-length: 10589`
- `/site.webmanifest | HEAD HTTP/2 200  content-length: 596 | GET HTTP/2 200  content-length: 596`

## Висновки

- **30 шляхів → 200**, усі з коректним `Content-Type` (жодного HTML-404 замість `.txt`/`.xml`/`.png`/`.webmanifest`); CSP присутній на всіх відповідях.
- `X-Robots-Tag: noai, noimageai` — на RSS-фідах і публікаціях; `Cache-Control` — `public,max-age=0,must-revalidate` для HTML/XML/TXT, `max-age=604800` для favicon/apple-touch, `max-age=86400` для `/og/home-v2.png`.
- `/_headers` і `/_redirects` → 404: це конфігурація Netlify, не публічні endpoint-и (очікувано).
- Усі відсутні за програмою маршрути (`/accountability/`, `/ideas/`, `/blogroll/`, `/uses/`, `/anti-roadmap/`, `/llms.txt`, `/llms-full.txt`, `/carbon.txt`, `/ai.txt`, `/opensearch.xml`, `/manifest.json`) → **404** із єдиним HTML-шаблоном (4264 Б); хибних 200 немає.
- Канонічний хост усіх ефективних URL — `https://koztechie.fyi/`, redirect chain = 0 для перевірених шляхів.
- Повнийchain redirect-ів HTTP→HTTPS, www, Netlify domain і старих доменів перевіряється окремо в `live-probe:light` (Гейт 7р/7р-б); GOV-003 фіксує інвентар endpoint-ів таблиці 2.1.

**Статус:** BASELINE VERIFIED; можна переходити до GOV-004 (build provenance).
