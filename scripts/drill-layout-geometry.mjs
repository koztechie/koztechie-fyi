#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { auditLayoutGeometry } from "./layout-geometry-contract.mjs";

const base = {
  layoutCss: readFileSync(resolve("src/styles/layout.css"), "utf8"),
  coreCss: readFileSync(resolve("src/styles/core.css"), "utf8"),
  html: readFileSync(resolve("dist/index.html"), "utf8"),
};
assert.deepEqual(auditLayoutGeometry(base), [], `поточна геометрія має пройти контракт: ${auditLayoutGeometry(base).join(" | ")}`);

const withOrder = { ...base, layoutCss: base.layoutCss + "\n.site-main { order: 2; }\n" };
assert(auditLayoutGeometry(withOrder).some((e) => e.includes("order")), "має відхилити CSS order");
const withReverse = { ...base, layoutCss: base.layoutCss + "\n.x { flex-direction: row-reverse; }\n" };
assert(auditLayoutGeometry(withReverse).some((e) => e.includes("flex-reverse")), "має відхилити row-reverse");
const withFixed = { ...base, layoutCss: base.layoutCss + "\n.x { width: 40rem; }\n" };
assert(auditLayoutGeometry(withFixed).some((e) => e.includes("фіксовану ширину")), "має відхилити фіксовану ширину");
const badDom = { ...base, html: "<footer class='site-footer'></footer><header class='site-header'></header><main class='site-main'></main>" };
assert(auditLayoutGeometry(badDom).some((e) => e.includes("DOM-порядок")), "має відхилити перестановку DOM");

console.log("✅ layout-geometry drill: Grid/Flex для структури, gutter minmax(0,1fr), sticky сайдбар, DOM-порядок без перестановок.");
