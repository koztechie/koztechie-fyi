function textOf(markup = "") {
  return markup.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function auditHomeConcept(html, lang) {
  const errors = [];
  const home = html.match(/<article class="home">([\s\S]*?)<\/article>/)?.[1] ?? html;
  const thesisMatch = home.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  const thesis = textOf(thesisMatch?.[1]);

  // Самоназва сайту (архів / особистий сайт тексти-проєкти-рішення) задає
  // автор словником; контракт забороняє лише порожній H1 і професійну роль.
  if (!thesisMatch || !thesis) {
    errors.push("головний h1 відсутній або порожній");
  } else if (/[·]|(?:\b(?:розробник|архітектор|інженер|developer|architect|engineer)\b)/iu.test(thesis)) {
    errors.push("головний h1 не може бути професійною роллю автора");
  }

  const heroStart = home.indexOf('<header class="home-hero">');
  const heroEnd = home.indexOf("</header>", heroStart);
  const latestStart = home.indexOf('<section class="home-panel home-panel--latest"');
  const latestSection = home.match(/<section class="home-panel home-panel--latest"[\s\S]*?<\/section>/)?.[0];
  const latestCount = latestSection ? [...latestSection.matchAll(/<li\b/g)].length : 0;
  const sectionsStart = home.indexOf('<section class="home-panel home-panel--sections"');
  const projectStart = home.indexOf('<section class="home-panel home-panel--nichlyst"');
  if (heroStart < 0 || heroEnd < 0 || sectionsStart < 0 || projectStart < 0) {
    errors.push("головна має містити H1, покажчик розділів і NICHLYST");
  } else {
    const firstMaterialStart = latestStart < 0 ? sectionsStart : latestStart;
    if (firstMaterialStart < heroEnd || sectionsStart < firstMaterialStart ||
        projectStart < sectionsStart || home.slice(heroEnd + "</header>".length, firstMaterialStart).trim()) {
      errors.push("порядок головної: H1 → останні записи (якщо є) → покажчик розділів → NICHLYST");
    }
  }
  if (latestSection && (latestCount < 1 || latestCount > 3)) {
    errors.push("секція останніх записів має містити від одного до трьох записів");
  }

  if (/home-opening|home-hero__aside|home-concept|home-lead|meta-line|home-panel--passport|home-panel--principles/.test(home)) {
    errors.push("головна не має дублювати пояснення, авторські метадані, паспорт або принципи");
  }

  const title = textOf(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]);
  const logo = textOf(html.match(/<a class="site-logo"[^>]*>([\s\S]*?)<\/a>/)?.[1]);
  if (/ВУЗОЛ-0|VUZOL-0/i.test(`${title} ${logo}`)) {
    errors.push("кодова назва використана замість публічного бренду в title або шапці");
  }
  return errors;
}
