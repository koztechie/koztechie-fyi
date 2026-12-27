// Контракт етапу 110: друковані стилі.
// Приховуємо навігаційний шум, зберігаємо автора, дату, зміст, посилання
// і ліцензійні повідомлення.

const HIDDEN = [".skip-link", ".site-header nav", ".site-footer nav", ".lang-switch", ".pagination"];
const KEPT = [".site-logo", ".footer-legal", ".footer-license", ".entry-meta", "time", "a", "main"];

export function auditPrintStyles({ printCss, footerTemplate, baseTemplate, stringsUk, stringsEn }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };
  const print = printCss.match(/@media print\s*\{([\s\S]*)\}/)?.[1] ?? "";

  const hiddenBlock = print.match(/\.skip-link,[\s\S]*?\{\s*display:\s*none;\s*\}/)?.[0] ?? "";
  for (const selector of HIDDEN) {
    require(hiddenBlock.includes(selector), `print.css: не приховано навігаційний шум «${selector}»`);
  }
  require(/a\s*\{[^}]*text-decoration:\s*underline/.test(print), "print.css: посилання мають залишатися підкресленими");
  for (const selector of KEPT) {
    require(!new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{[^}]*display:\\s*none`).test(print),
      `print.css: не можна приховувати «${selector}»`);
  }
  require(/footer\.license/.test(footerTemplate), "footer.njk: відсутнє ліцензійне повідомлення");
  require(/href="\/styles\/print\.css"\s+media="print"/.test(baseTemplate), "base.njk: print.css не підключено з media=\"print\"");
  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    require(typeof data?.footer?.license === "string" && data.footer.license.length > 0,
      `strings/${lang}.json: відсутнє footer.license`);
  }
  return errors;
}
