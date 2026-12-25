// Контракт етапу 094: вісім низькодеталізованих макетів R4.
// Кожен архетип має власну секцію, ASCII-схему, прив'язку до шаблона .njk
// і посилання на чинні токени/правила; схеми не містять банерних прийомів.

export const ARCHETYPES = [
  ["Головна", "home.njk"],
  ["Маніфест", "page.njk"],
  ["Продукт", "project.njk"],
  ["Експеримент", "case.njk"],
  ["Блог", "list.njk"],
  ["Поезія", "poetry.njk"],
  ["Кладовище", "cemetery-entry.njk"],
  ["Службова сторінка", "stub.njk"],
];

export function auditLayouts(markdown) {
  const errors = [];
  const sections = markdown.split(/^## /m).slice(1);
  for (const [title, template] of ARCHETYPES) {
    const section = sections.find((part) => new RegExp(`^\\d+\\.\\s*${title} \\(`).test(part));
    if (!section) {
      errors.push(`відсутня секція «${title}»`);
      continue;
    }
    if (!section.includes(template)) {
      errors.push(`«${title}»: відсутня прив'язка до шаблона ${template}`);
    }
    const code = section.match(/```text\n([\s\S]*?)```/)?.[1];
    if (!code) {
      errors.push(`«${title}»: відсутня низькодеталізована ASCII-схема`);
    } else {
      if (!/[┌└│─]/.test(code)) errors.push(`«${title}»: схема не має структурних меж`);
      if (/box-shadow|border-radius|gradient|linear-gradient/i.test(code)) {
        errors.push(`«${title}»: у схемі виявлено картковий/банерний прийом`);
      }
    }
    if (!/(?:--[a-z-]+|§\d)/.test(section)) {
      errors.push(`«${title}»: відсутня прив'язка до чинних токенів або правил`);
    }
  }
  return errors;
}
