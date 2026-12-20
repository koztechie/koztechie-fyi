#!/usr/bin/env node
import assert from "node:assert/strict";
import { auditHomeConcept } from "./home-concept-contract.mjs";

const frame = (thesis, {
  latest = true,
  latestCount = 2,
  extra = "",
  sectionsFirst = false,
  brand = "koztechie",
} = {}) => `
  <html><head><title>${brand} — archive</title></head>
  <header><a class="site-logo">${brand}</a></header>
  <article class="home"><header class="home-hero"><h1>${thesis}</h1>${extra}</header>
    ${sectionsFirst ? '<section class="home-panel home-panel--sections"></section>' : ""}
    ${latest ? `<section class="home-panel home-panel--latest">${"<li></li>".repeat(latestCount)}</section>` : ""}
    ${sectionsFirst ? "" : '<section class="home-panel home-panel--sections"></section>'}
    <section class="home-panel home-panel--nichlyst"></section>
  </article></html>`;

const uk = frame("Тексти, проєкти, рішення, помилки та їхні наслідки.");
const en = frame("Texts, projects, decisions, mistakes and their consequences.");
assert.deepEqual(auditHomeConcept(uk, "uk"), []);
assert.deepEqual(auditHomeConcept(en, "en"), []);
assert.deepEqual(
  auditHomeConcept(frame("Архів рішень, проєктів і помилок.", { latest: false }), "uk"),
  [],
  "коли записів немає, покажчик іде одразу за H1"
);
assert(
  auditHomeConcept(frame("An archive.", { latestCount: 4 }), "en")
    .some((error) => error.includes("від одного до трьох"))
);
assert.deepEqual(
  auditHomeConcept(frame("Projects, decisions, and mistakes kept in an archive."), "en"),
  [],
  "альтернативне формулювання не вимагає зміни контракту"
);

// Самоназва без слова «архів» дозволена: її задає автор словником.
assert.deepEqual(auditHomeConcept(frame("Проєкти, рішення й помилок."), "uk"), []);
assert.deepEqual(auditHomeConcept(frame("Projects, decisions, and mistakes."), "en"), []);
// Порожній H1 і професійна роль — досі заборонені.
for (const [lang, thesis] of [
  ["uk", ""],
  ["uk", "AI-assisted розробник · системний архітектор"],
  ["en", "AI-assisted developer · systems architect"],
]) {
  assert(
    auditHomeConcept(frame(thesis), lang).some((error) => error.includes("головний h1")),
    `${lang}: «${thesis}» має відхилятися`
  );
}

assert(
  auditHomeConcept(frame("An archive.", { extra: '<p class="home-concept">A digital node.</p>' }), "en")
    .some((error) => error.includes("не має дублювати пояснення"))
);
for (const block of [
  '<p class="home-lead">A long introduction.</p>',
  '<p class="meta-line">Author metadata</p>',
  '<section class="home-panel home-panel--passport"></section>',
  '<section class="home-panel home-panel--principles"></section>',
]) {
  assert(
    auditHomeConcept(frame("An archive.", { extra: block }), "en")
      .some((error) => error.includes("не має дублювати пояснення"))
  );
}
assert(
  auditHomeConcept(frame("An archive.", { sectionsFirst: true }), "en")
    .some((error) => error.includes("порядок головної"))
);
assert(
  auditHomeConcept(frame("An archive.", { brand: "VUZOL-0" }), "en")
    .some((error) => error.includes("title або шапці"))
);

console.log("✅ home-concept drill: наявність H1 без професійної ролі, порядок матеріалів, відсутність пояснювальних блоків і внутрішньої назви перевірено.");
