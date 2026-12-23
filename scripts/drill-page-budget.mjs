#!/usr/bin/env node
import assert from "node:assert/strict";
import { auditPageBudgetColophon } from "./page-budget-contract.mjs";

assert.deepEqual(
  auditPageBudgetColophon(
    "<h2>Бюджет ваги сторінок</h2><p>Ліміт — 50 КіБ. Brotli (якість 11).</p>",
    "uk"
  ),
  []
);
assert.deepEqual(
  auditPageBudgetColophon(
    "<h2>Performance budgets</h2><p>Limit: 50 KiB per page. Brotli (quality 11).</p>",
    "en"
  ),
  []
);
assert(
  auditPageBudgetColophon("<h2>Performance budgets</h2><p>Fast pages.</p>", "en").length > 0
);
assert(
  auditPageBudgetColophon("<h2>Performance budgets</h2><p>50 KiB.</p>", "en")
    .some((error) => error.includes("Brotli"))
);
assert(
  auditPageBudgetColophon("<h2>Budget</h2><p>50 KiB. Brotli quality 11.</p>", "en")
    .some((error) => error.includes("секцію"))
);

console.log("✅ page-budget drill: 50 KiB і Brotli q11 у колофоні перевірено двома мовами.");
