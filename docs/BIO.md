# BIO.md — авторське біо: три затверджені версії

Канонічні тексти біо. Джерело фактів — `docs/facts.md` (7 затверджених
фактів); правила — `DECISIONS.md` §67: однакові факти в усіх версіях,
без інтерпретацій, оцінок і героїзування. Каркас ідентичності — §59.

Опційні факти зі списку (Оболонь, III група інвалідності) **не
включені**: їх вносить автор самостійно при наповненні `/about/`
(етап 119) — рішення про публікацію таких фактів належить лише йому.

---

## 1. Коротке (для метаданих)

**EN** (застосовується як `Person.description` у структурованих даних
головної):

> Eugene Kozlovsky (koztechie) — independent developer from Kyiv,
> building tools since 2013. Open source, privacy, accessibility,
> reader freedom.

**UK** (для українських метаданих за потреби):

> Євгеній Козловський (koztechie) — незалежний розробник з Києва,
> починаючи з 2013 року. Відкритий код, приватність, доступність,
> свобода читача.

## 2. Середнє (для головної)

**UK:**

> Євгеній Козловський (koztechie) — незалежний розробник з Києва,
> починаючи з 2013 року. Будую інструменти, а не залежності:
> відкритий код, приватність, доступність і свобода читача.

**EN:**

> Eugene Kozlovsky (koztechie) — an independent developer from Kyiv,
> working since 2013. I build tools, not dependencies: open source,
> privacy, accessibility, and reader freedom.

## 3. Розгорнуте (для `/about/` — етапи 056 і 119)

**UK:**

> Мене звати Євгеній Козловський, я народився в 1990 році й живу в
> Києві. З 2013 року я займаюся розробкою — спершу як найманий
> працівник, тепер як незалежний розробник: **будую інструменти, а не
> залежності**.
>
> Мій принцип — відкритий код, приватність, доступність і свобода
> читача. Сайт, на якому ти читаєш це, — моє робоче місце в мережі:
> статичний, без аналітики, без облікових записів, без трекерів;
> він працює на старому залізі й повільному інтернеті. Весь код
> відкритий — можна форкнути, забрати й піти.
>
> Я працюю на Xubuntu, пишу тексти, роблю інструменти, іноді закидаю
> проєкти — і фіксую це так, як є: з рішеннями, помилками та
> межами. Приватне життя залишаю за межами цього місця.

**EN:**

> My name is Eugene Kozlovsky, I was born in 1990 and live in Kyiv.
> I have been building software since 2013 — first as an employee,
> now as an independent developer: **I build tools, not
> dependencies**.
>
> My principles are open source, privacy, accessibility, and reader
> freedom. This site is my workspace on the web: static, analytics-
> free, account-free, tracker-free; it runs on old hardware and slow
> connections. The code is open — fork it, take it, leave.
>
> I work on Xubuntu, write texts, build tools, sometimes abandon
> projects — and I record it as it is: with decisions, mistakes, and
> limits. Private life stays outside this place.

---

## Правила оновлення

1. Зміна будь-якої версії — звірка з `docs/facts.md`; факт поза
   списком — окреме рішення автора (§67).
2. Опційні факти (Оболонь, III група) вносить автор сам при
   наповненні `/about/`.
3. Оновлення `updated` у цьому файлі — при будь-якій зміні тексту.
4. Застосування: коротке — `Person.description` (JSON-LD головної);
   середнє — головна/зовнішні профілі; розгорнуте — `/about/`.
