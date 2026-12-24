---
title: "Your Content Shouldn't Die When Your CMS Does"
lang: en
slug: content-survives
entry: 13
date: 2026-12-24
summary: "Content shouldn't depend on its CMS: Markdown in git, stable entry/slug IDs, content separate from presentation, paired language files, build-time checks."
og_image: "/img/content-survives.png"
og_image_alt: "CONTENT SURVIVES.: a central MARKDOWN rectangle with a real Markdown fragment, surrounded by three damaged contours — HOST, GENERATOR and THEME — with breaks, strikes and displaced fragments; the central file stays intact."
translation_status: complete
tags: ["transformation"]
signoff: "free_software"
draft: false
layout: post.njk
---

*24 December 2026 — koztechie.*

Content usually starts inside some kind of container: a CMS, a blog, a social network, an editor. The problem begins when that container disappears and the content goes with it.

Try exporting material from a platform that was never designed to let you leave. You may get a pile of HTML, broken links, internal IDs that mean nothing outside the old system, and plenty of work just to recover something that should have remained plain text. Closed formats make things worse.

When I rebuilt my own site, I settled on a rule that now defines its structure:

**CONTENT MUST OUTLIVE ITS CONTAINER.**

Not an export button. Not a promise to help with migration on request. The content itself must remain readable, portable and independent of the software used to publish it.

## How it works on koztechie.fyi

**Markdown in git.**

Content is stored as ordinary text files in a repository. Metadata lives in YAML frontmatter; the actual text lives in the document body.

No HTML pages inside a database, no binary blobs and no dependency on a particular content-management system. Any text editor can open these files. You don't need my generator, access to the website or any special software just to read or edit them.

**Stable identifiers.**

Every entry has an `entry` value — a serial number that stays the same across renames and translations — and a `slug` shared by its Ukrainian and English versions.

The identity of an entry is separate from the way the site currently displays it. The presentation, structure or generator can change without breaking the existing URLs.

**Content separate from presentation.**

The generator reads the same source files and turns them into pages. Templates, styles, colour palette and navigation are a separate layer.

That layer can be replaced entirely. There is no need to rewrite the content, move it into another database or manually recover individual paragraphs.

**Separate files for each language.**

The Ukrainian and English versions are stored in separate files, with matching `slug` and `entry` values.

The build checks that the two versions belong together. If they drift apart, the build fails. A missing translation cannot quietly go unnoticed, and an unreviewed machine translation doesn't make it into the public build.

**Version control.**

Every change is a git commit with a date and a diff. You can compare versions, revert a mistake or restore deleted text.

The history of the content does not depend on the history of the platform. Even if the generator disappears, git still has the previous versions of the files.

**Automatic validation.**

The build rejects broken links, forbidden vocabulary, page-weight budget overruns, translation mismatches and corrupted entries.

Content doesn't just sit in the repository. It is checked during every build. Problems should be caught before publication, not after someone finds them on the website.

## A real example: the file and the page

Here is the actual beginning of `content/uk/blog/kill-the-personal-brand.md`:

```text
---
title: "Я не хочу бути персональним брендом. Я хочу бути людиною."
lang: uk
slug: kill-the-personal-brand
entry: 11
date: 2026-12-18
summary: "Чому я не перетворюю особистість на маркетинговий актив..."
---

*18 грудня 2026 року — koztechie.*
```

That's it. Ordinary text. You can open it, read it, edit it or copy it into another repository without involving the website.

The generator turns this file into `/blog/kill-the-personal-brand/`. Its English counterpart has the same `slug` and `entry` and produces `/en/blog/kill-the-personal-brand/`.

Replace the generator — the file stays. Replace the template — the text stays. Shut down the hosting that once served a copy — the repository doesn't care.

That's the separation I wanted: the content is not another part of the software that displays it.

## Verified in practice

On 19 December 2026, I passed Gate V — "content outlives the generator".

The full scan of `content/` returned:

- 78 files.
- Valid YAML frontmatter in every file.
- Zero violations.
- No HTML pages or binary content inside the content tree.

The schema is documented separately. It doesn't exist only inside the validator's source code, where you'd have to inspect the implementation to understand it.

The validator was also tested against deliberately corrupted entries. Five negative tests confirmed that it detects them.

Private drafts are checked separately to make sure they don't reach the public build. The checks cover `dist/`, the sitemap and the RSS feed.

The gate's conclusion, quoted verbatim:

**The content is not locked inside the generator. Even without it, the files remain ordinary documents you can read, edit and carry away.**

This doesn't mean another system can automatically reproduce every page from these files. It means something more basic: the content itself does not need that system in order to exist.

## Content belongs to the author, not the container

If your text cannot be opened in a plain text editor, moved to another repository and used with a different generator, you're already more dependent on the container than on the content itself.

I don't want that dependency for my own site.

Open formats, stable identifiers, separate language files, version control and build-time validation are not particularly innovative ideas. They're practical engineering decisions that keep the content separate from the software displaying it.

You don't have to wait for a platform to shut down before thinking about portability. Build things so that your content can outlive its tools from the beginning.

This isn't about archiving your work at the end of its life. It's about being able to take it somewhere else today.
