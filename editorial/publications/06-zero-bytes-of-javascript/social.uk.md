# Social adaptations (UK) — PUBLICATION 06

**Canonical source:** `https://koztechie.fyi/blog/zero-bytes-of-javascript/`
**Platforms:** X (5-post thread), Mastodon
**Publication:** Автор публікує сам зі своїх особистих акаунтів.
**Обмеження:** без посилань на соцмережі й закликів до дії (`voice-lint`). Канонічне посилання дозволене лише у фінальному пості X і в дописі Mastodon.

### X — нитка

**1/5**

Брама VII закрита. У зібраному сайті 28 тегів `<script>` — і всі `application/ld+json`.

Виконуваного клієнтського JavaScript: **0 байт**.

---

**2/5**

Чесне уточнення: нуль JS був принципом і попередньої версії сайту.

Досягнення трансформації не в тому, що я «нарешті прибрав скрипти». Воно в тому, що нова архітектура зберегла цей контракт, хоч дизайн і шаблони змінилися майже повністю.

---

**3/5**

Як це працює без JS: skip-link і `<main tabindex="-1">`, `aria-current` у меню, мовний перемикач на звичайних посиланнях із hreflang, горизонтальна прокрутка навігації, `.table-scroll` і `<pre tabindex="0" role="region">`, окремий `print.css`.

Стандартний Tab-порядок. Жодного `addEventListener` чи `localStorage`.

---

**4/5**

Збірка: сім послідовних кроків Eleventy та Node-скриптів, ідемпотентна. Залежність одна — `@11ty/eleventy 3.1.8`, без нових npm-пакетів.

Перевірка: `build` і `qa:all` — 0; без CSS 5/5 сторінок із h1/main/nav/змістом; `a11y-matrix` 448/448.

---

**5/5**

Це не лозунг, а підрахунок тегів у `dist`.

**HTML. CSS. THAT'S ENOUGH.**

https://koztechie.fyi/blog/zero-bytes-of-javascript/

### Mastodon

Брама VII закрита: у зібраному koztechie.fyi 28 `<script>`, усі `type="application/ld+json"`, тобто 0 байт виконуваного клієнтського JavaScript.

Нуль JS був принципом і попередньої версії — трансформація зберегла цей контракт у новій архітектурі, а не вперше його запровадила. Навігація, мовний перемикач, таблиці, код і друк працюють на семантичному HTML і нативному CSS; жодного `addEventListener`, `localStorage` чи гідратації.

Збірка ідемпотентна, нових npm-пакетів не додано (`@11ty/eleventy 3.1.8`). Перевірка: build/qa:all — 0, без CSS 5/5 сторінок, a11y-matrix 448/448. Протокол: `docs/baseline/gate-7.md`.

Детальніше: https://koztechie.fyi/blog/zero-bytes-of-javascript/
