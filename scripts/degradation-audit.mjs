#!/usr/bin/env node
// Аудіт деградації (етап 095): без CSS, без зображень, без кольорів.
// Режими forced-colors, zoom-200, text-spacing і reflow-320 перевіряє a11y-matrix.mjs.
// Використовує Playwright із scripts/tools і локальний сервер dist на :4173.

import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(resolve("scripts/tools/package.json"));
const { chromium } = require("playwright");

const origin = process.env.DEGRADATION_ORIGIN || "http://127.0.0.1:4173";
const pages = ["/", "/manifest/", "/blog/blog-manifesto/", "/now/", "/contact/"];
const browser = await chromium.launch();
let errors = 0;
const fail = (message) => { console.error(`  ❌ ${message}`); errors++; };

try {
  for (const path of pages) {
    // 1. Без CSS: блокуємо таблиці стилів і inline <style>, перевіряємо зміст і порядок.
    const ctx = await browser.newContext();
    await ctx.route("**/*.css", (route) => route.abort());
    const page = await ctx.newPage();
    await page.goto(origin + path, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => {
      for (const style of document.querySelectorAll("style, link[rel='stylesheet']")) style.remove();
    });
    const structure = await page.evaluate(() => {
      const body = document.body.innerText.replace(/\s+/g, " ").trim();
      const h1 = document.querySelector("h1")?.textContent?.trim() ?? "";
      const order = [...document.querySelectorAll("h1, main, nav, footer")].map((el) => el.tagName.toLowerCase());
      return { bodyLength: body.length, h1, order, hasMain: !!document.querySelector("main") };
    });
    if (structure.bodyLength < 150) fail(`${path} без CSS: мало тексту (${structure.bodyLength})`);
    if (!structure.h1) fail(`${path} без CSS: відсутній H1`);
    if (!structure.hasMain) fail(`${path} без CSS: відсутній <main>`);
    if (structure.order.indexOf("h1") > structure.order.indexOf("footer")) {
      fail(`${path} без CSS: H1 після підвала`);
    }
    await ctx.close();

    // 2. Без зображень: блокуємо всі растри/SVG, перевіряємо наявність підписів і тексту.
    const noImg = await browser.newContext();
    await noImg.route(/\.(?:png|jpe?g|gif|svg|ico|webp)(?:\?|$)/i, (route) => route.abort());
    const p2 = await noImg.newPage();
    await p2.goto(origin + path, { waitUntil: "domcontentloaded" });
    const imgs = await p2.evaluate(() => [...document.querySelectorAll("img")].map((el) => ({
      alt: el.getAttribute("alt"),
      text: el.textContent?.trim() ?? "",
    })));
    const withoutAlt = imgs.filter((img) => img.alt === null);
    if (withoutAlt.length) fail(`${path} без зображень: ${withoutAlt.length} <img> без alt`);
    await noImg.close();

    // 3. Без кольорів (grayscale): активний розділ і посилання мають неколірну ознаку.
    const gray = await browser.newPage();
    await gray.goto(origin + path, { waitUntil: "domcontentloaded" });
    const nonColor = await gray.evaluate(() => {
      const active = document.querySelector(".site-nav a[aria-current='page']");
      const link = document.querySelector(".entry-body a, .page-body a, main a");
      return {
        activeExists: !!active,
        activeLabel: active?.querySelector(".site-nav__label")?.textContent?.trim() ?? "",
        h1: document.querySelector("h1")?.textContent?.trim() ?? "",
        linkUnderline: link ? getComputedStyle(link).textDecorationLine : "",
      };
    });
    if (!nonColor.h1) fail(`${path} без кольорів: відсутній H1`);
    if (nonColor.activeExists && !nonColor.activeLabel) fail(`${path} без кольорів: активний пункт без текстової мітки`);
    if (!/underline/.test(nonColor.linkUnderline)) fail(`${path} без кольорів: посилання без підкреслення`);
    await gray.close();
  }
} finally {
  await browser.close();
}

if (errors) console.error(`Помилок: ${errors}`);
else console.log(`✅ degradation-audit: ${pages.length} сторінок × 3 режими (без CSS, без зображень, без кольорів) — зміст зрозумілий.`);
process.exit(errors ? 1 : 0);
