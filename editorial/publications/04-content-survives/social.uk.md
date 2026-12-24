# Social adaptations (UK) — PUBLICATION 04

**Canonical source:** `https://koztechie.fyi/blog/content-survives/`
**Platforms:** X (5-post thread), Mastodon
**Publication:** Published by the author through personal accounts.
**Restrictions:** No social-network links or calls to action (`voice-lint`); canonical link allowed in the final X post and in the Mastodon toot.

### X — нитка

**1/5**

Контент не має помирати разом із CMS.

Це правило, навколо якого я побудував власний сайт: CONTENT MUST OUTLIVE ITS CONTAINER. Не «є кнопка експорту», не «мігруємо за запитом» — а самостійний, читабельний, переносний матеріал.

---

**2/5**

Типова відмова: експорт віддає HTML-сміття, посилання стають битими, серійні номери записів стають чужими, а читач знаходить замість сторінки заглушку. Решту роблять закриті формати.

---

**3/5**

Модель koztechie.fyi: Markdown-файли в git. Незмінні `entry` та `slug`. Зміст окремо від оформлення. Один файл на мову, парність якого контролює гейт. Валідація при кожній збірці.

---

**4/5**

Доказ: Брама V пройдена 19 грудня — 78 файлів, коректний frontmatter, нуль порушень, усе читається без генератора. П'ять негативних тестів валідатора. Приватні чернетки не потрапляють у публічну збірку.

---

**5/5**

Пиши так, щоб контент пережив твоє знаряддя: відкритий формат, стабільні адреси, файл на кожну мову, перевірки при збірці. Не архівування наприкінці життя — свобода руху сьогодні.

https://koztechie.fyi/blog/content-survives/

### Mastodon

Контент не має помирати разом із контейнером. CONTENT MUST OUTLIVE ITS CONTAINER: Markdown у git, незмінні entry та slug, зміст окремо від оформлення, файл на кожну мову, гейти при збірці. Брама V підтвердила на практиці — 78 файлів читаються без генератора. Деталі: https://koztechie.fyi/blog/content-survives/
