// Контракт етапу 104: компонент відкритого індексу.
// Кожен рядок — семантична навігація (<ol>/<li>/<a>), а не імітація кнопок;
// номер, назва, опис/статус або дата за потреби (у <time>/<dl>).

export function auditOpenIndex({ homeTemplate, listTemplate, htmlPages }) {
  const errors = [];
  for (const [name, template] of [["home.njk", homeTemplate], ["list.njk", listTemplate]]) {
    if (!/<(?:ol|ul)\s+class="[^"]*archive-list/.test(template)) {
      errors.push(`${name}: відсутній упорядкований список .archive-list`);
    }
    if (!/index-entry__number/.test(template)) {
      errors.push(`${name}: відсутній серійний номер рядка`);
    }
    if (!/<a\s+href="\{\{ [^}]+\.url \}\}"/.test(template)) {
      errors.push(`${name}: назва рядка має бути посиланням <a href>`);
    }
    if (!/<time\s+datetime=/.test(template)) {
      errors.push(`${name}: дата має бути семантичною <time datetime>`);
    }
    if (/<(?:button|div|span)\b[^>]*(?:role="button"|onclick=)/i.test(template)) {
      errors.push(`${name}: індекс не може імітувати кнопки (role="button" / onclick)`);
    }
  }

  for (const { path, content } of htmlPages) {
    const list = content.match(/<ol class="[^"]*archive-list[^"]*">([\s\S]*?)<\/ol>/)?.[1] ?? "";
    const rows = [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, row]) => row);
    if (!rows.length) {
      errors.push(`dist/${path}: відсутні рядки відкритого індексу`);
      continue;
    }
    for (const [index, row] of rows.entries()) {
      const links = (row.match(/<a\s+href="/g) ?? []).length;
      if (links !== 1) errors.push(`dist/${path}: рядок ${index + 1} має ${links} посилань (очікується 1)`);
      if (/<button\b|role="button"|onclick=/i.test(row)) {
        errors.push(`dist/${path}: рядок ${index + 1} імітує кнопку`);
      }
      if (!/index-entry__number/.test(row)) errors.push(`dist/${path}: рядок ${index + 1} без серійного номера`);
    }
  }
  return errors;
}
