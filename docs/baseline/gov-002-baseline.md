# GOV-002. Локальний baseline (Independent Web Program v3, Фаза 0)

**Дата зняття:** 2026-12-27 (18:29–18:35 UTC).
**Commit SHA:** `e324e8ce02ec2c9f2708d24580535e39ff3b7817` (Merge PR #219, GOV-001).
**Середовище:** Linux, Node `v22.24.0`, npm `10.9.9`, Eleventy `3.1.8`, git-дерево чисте (окрім untracked `logo-candidates/`, не потрапляє в `dist`).
**Команди:** з розділу 2.3 v3, звірено з `package.json` і `docs/testing.md`.

## Результати

| Команда | Код | Підсумок |
|---|---:|---|
| `npm ci --ignore-scripts` | 0 | залежності встановлено з lockfile |
| `npm run build` | 0 | 7 кроків; `postbuild`: 65 directory-index 301 та 2 статуси 404 |
| `npm run qa:all` | 0 | усі QA-гейти пройдено (`check`, `facts-sync`, `validate`, `size`, `voice-lint`, `test:email-dns-gate` і всі контрактні дрили) |
| `npm run size` | 0 | 0 помилок, 0 попереджень бюджету |
| `EXPECTED_COMMIT_SHA=e324e8c… npm run live-probe:light` | 0 | post-deploy smoke пройдено; live `version.json` = `e324e8c…` |
| `npm run email-dns-gate` (за причини) | 0 | `G-01`: `security.txt Contact: mailto:hello@koztechie.fyi` |
| `npm run check:determinism` (за причини) | 0 | два послідовні build дають ідентичний `dist` |

`npm run linkcheck` і `npm run linkcheck:external` окремо не запускались: `qa:all` уже виконує внутрішній `check`; зовнішній linkcheck не є частиною базового проходу без окремої причини.

## Склад `dist/` і контрольні розміри

- **143 файли**, `du -sh dist` = **2,9 МБ** (включно з історичними ретенованими CSS-фінгерпринтами й OG-растрами).
- Контрольні HTML: `dist/index.html` — 9626 Б; `dist/blog/zero-bytes-of-javascript/index.html` — 14510 Б; `dist/colophon/index.html` — 18062 Б.
- Production endpoint-и, перевірені `live-probe:light`: головна й мовні дзеркала, індекси, колофон, контакт, RSS, CSS, редиректи, 404; повний перелік — у `scripts/live-probe-light.mjs`.

## Відомі початкові дефекти й розбіжності

- **Код/контент:** 0 відомих поточних збоїв; усі перевірки пройдені, поріг не послаблено.
- **Інфраструктура (environmental):** повторювані транзиентні таймаути Netlify під час першого post-deploy smoke (#172, #178, #184, #186, #197, #201, #202, #215); відновлюються rerun, не є регресіями коду.
- **Робоче дерево:** `logo-candidates/` (untracked, поза `dist`) — питання архівування відкрите; у baseline не входить.
- **Розбіжність документації:** `docs/testing.md:17` описує активний пункт навігації як «контрастне тло, моноширинний напис і квадратні дужки» — застаріло після авторської редакції активного пункту (PR #200: акцентна риска + вага, без підсвітки й дужок). Класифікація: `pre-existing documentation mismatch`, не є дефектом коду.

**Висновок:** baseline чистий і відтворюваний; можна переходити до GOV-003 (production inventory).
