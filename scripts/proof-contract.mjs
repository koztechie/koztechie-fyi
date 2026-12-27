// Контракт етапу 105: компонент доказу для технічних тверджень.
// Джерело, дата перевірки, методика, артефакт і результат; без фактичного
// результату блок не рендериться, зелена позначка без тесту заборонена.

const FIELDS = ["label", "source", "checked", "method", "artifact", "result"];

export function auditProof({ template, componentsCss, stringsUk, stringsEn, contentFiles = [] }) {
  const errors = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };

  require(/\{%-?\s*if proof and proof\.result\s*%\}/.test(template),
    "proof.njk: рендер має бути обумовлений фактичним proof.result");
  require(/role="note"/.test(template), "proof.njk: відсутня семантика role=\"note\"");
  for (const field of ["source", "checked", "method", "artifact", "result"]) {
    require(template.includes(`proof.${field}`), `proof.njk: відсутнє поле proof.${field}`);
  }
  require(/<time\s+datetime="\{\{ proof\.checked \}\}">/.test(template), "proof.njk: дата має бути <time datetime>");
  require(/<a\s+href="\{\{ proof\.artifact \}\}">/.test(template), "proof.njk: артефакт має бути посиланням");
  require(!/✅|badge color="success"/.test(template), "proof.njk: не може містити зелену позначку без результату");

  for (const [lang, data] of [["uk", stringsUk], ["en", stringsEn]]) {
    for (const field of FIELDS) {
      require(!!data?.proof?.[field], `strings/${lang}.json: відсутнє proof.${field}`);
    }
  }
  const proofCss = componentsCss.match(/\.proof\s*\{([^}]*)\}/)?.[1] ?? "";
  require(/border-left:/.test(proofCss), "components.css: .proof має мати лінійний роздільник");
  require(!/box-shadow|border-radius/.test(proofCss), "components.css: .proof не може бути карткою");

  for (const { path, content } of contentFiles) {
    if (/<badge color="success">|✅/.test(content)) {
      errors.push(`${path}: зелена позначка в публічному контенті без фактичного результату тесту`);
    }
  }
  return errors;
}
