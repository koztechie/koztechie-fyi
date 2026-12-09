#!/usr/bin/env node
import assert from "node:assert/strict";
import { auditHomeContactHierarchy } from "./home-contact-contract.mjs";

const frame = (hero, contact = '<a href="/contact/">Контакт</a>') => `
  <article class="home">
    <header class="home-hero">${hero}</header>
    <ul class="home-sections-list"><li>${contact}</li></ul>
  </article>`;

const archiveHome = frame("<h1>Архів записів.</h1>");
assert.deepEqual(auditHomeContactHierarchy(archiveHome, "uk"), []);

const standaloneAction = frame(
  '<h1>Архів.</h1><a href="/contact/">Написати листа</a>'
);
assert(
  auditHomeContactHierarchy(standaloneAction, "uk")
    .some((error) => error.includes("окреме посилання"))
);

const styledAction = frame(
  '<h1>Архів.</h1><span class="letter-cta">Контакт</span>'
);
assert(
  auditHomeContactHierarchy(styledAction, "uk")
    .some((error) => error.includes("клас"))
);

const semanticButton = frame(
  '<h1>Архів.</h1><button type="button">Написати</button>'
);
assert(
  auditHomeContactHierarchy(semanticButton, "uk")
    .some((error) => error.includes("роллю кнопки"))
);

const missingDirectoryLink = frame(
  '<h1>Архів.</h1>',
  '<a href="/blog/">Блог</a>'
);
assert(
  auditHomeContactHierarchy(missingDirectoryLink, "uk")
    .some((error) => error.includes("індексі розділів"))
);

const englishHome = frame(
  '<h1>An archive.</h1>',
  '<a href="/en/contact/">Contact</a>'
);
assert.deepEqual(auditHomeContactHierarchy(englishHome, "en"), []);

console.log("✅ home-contact drill: hero лишається H1 без окремих дій; контактний маршрут залишається звичайним пунктом індексу.");
