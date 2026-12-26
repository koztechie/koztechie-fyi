import assert from "node:assert/strict";
import { auditActiveNav } from "./active-nav-contract.mjs";

const template = '<a aria-current="page"><span class="site-nav__label">Blog</span></a>';
const css = `
.site-nav a[aria-current="page"] {
  color: var(--text-night);
  border-left: 3px solid var(--accent-night);
  font: 750 var(--text-sm) / 1.35 var(--font-ui);
}
.site-nav a[aria-current="page"] .site-nav__label { font-weight: 750; }
@media (forced-colors: active) {
  .site-nav a[aria-current="page"] { border-color: Highlight; text-decoration: underline; }
}
`;
const html = '<nav class="site-nav"><a aria-current="page"><span class="site-nav__label">Blog</span></a></nav>';

assert.deepEqual(auditActiveNav({ template, css, html }), []);
assert.ok(auditActiveNav({
  template, html,
  css: css + '.site-nav a[aria-current="page"] .site-nav__label { background: var(--accent-night); }',
}).some((error) => error.includes("підсвітка")), "має відхилити помаранчеву підсвітку");
assert.ok(auditActiveNav({
  template, html,
  css: css + '.site-nav a[aria-current="page"] .site-nav__label::before { content: "[ "; }',
}).some((error) => error.includes("дужки")), "має відхилити квадратні дужки");
assert.ok(auditActiveNav({ template, css: css.replace("border-left: 3px solid var(--accent-night);", ""), html }).length);
assert.ok(auditActiveNav({ template, css, html: '<nav class="site-nav"><a>Blog</a></nav>' }).length);
console.log("✅ active-nav drill: риска + вага прийняті; підсвітка, дужки, втрата риски й відсутній стан відхилені.");
