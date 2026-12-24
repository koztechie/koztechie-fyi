# DEV.to adaptation — PUBLICATION 04

**Platform:** DEV.to
**Canonical source:** https://koztechie.fyi/blog/content-survives/
**Core concept:** **Content must outlive its container**
**Publication constraints:** No social-network links or calls to action.

**Title (DEV.to title field):** Your Content Shouldn't Die When Your CMS Does

**Tags:** `showdev` `webdev` `opensource` `markdown`

**Canonical URL:** https://koztechie.fyi/blog/content-survives/

---

# Your Content Shouldn't Die When Your CMS Does

Content usually starts inside some kind of container: a CMS, a blog, a social network, an editor. The problem begins when that container disappears and the content goes with it.

An export can leave you with HTML rubble, broken links and internal IDs that mean nothing outside the original platform. Readers may end up looking at a placeholder instead of the page. Closed formats make the rest of the problem worse.

When I rebuilt my own site, I settled on a rule that now defines its structure:

**CONTENT MUST OUTLIVE ITS CONTAINER.**

Not an export button. Not a promise to migrate your data on request. The content itself should remain readable, portable and independent of the software used to publish it.

## How it works on koztechie.fyi

**Markdown in git.**

Content is stored as ordinary text files in a repository. Metadata lives in YAML frontmatter; the actual text lives in the document body.

No HTML pages inside a database, no binary blobs and no dependency on a particular content-management system. Any text editor can open these files. You don't need my generator or access to the website just to read or edit them.

**Stable identifiers.**

Every entry has an `entry` value — a serial number that stays the same across renames and translations — and a `slug` shared by its Ukrainian and English versions.

The identity of an entry is separate from the way the site currently displays it. I can change the presentation, structure or generator without breaking existing URLs.

**Content separate from presentation.**

The generator reads the same source files and turns them into pages. Templates, styles, colour palette and navigation are a separate layer.

That layer can be replaced entirely. There is no need to rewrite the content, move it into another database or manually recover individual paragraphs.

**Separate files for each language.**

The Ukrainian and English versions are stored in separate files, with matching `slug` and `entry` values.

The build checks that the two versions belong together. If they drift apart, the build fails. A missing translation cannot quietly go unnoticed, and an unreviewed machine translation doesn't make it into the public build.

**Version control.**

Every change is recorded as a git commit with a date and a diff. I can compare versions, revert a mistake or restore deleted text.

The history of the content does not depend on the history of the platform. Even if the generator disappears, git still has the previous versions of the files.

**Automatic validation.**

The build rejects broken links, forbidden vocabulary, page-weight budget overruns, translation mismatches and corrupted entries.

Content doesn't just sit in the repository. It is checked during every build. Problems should be caught before publication, not after someone finds them on the website.

## A real example: the file and the page

Here is the actual beginning of a post in the repository. Just text, readable without any special tooling:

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

The generator turns this file into `/blog/kill-the-personal-brand/`. Its English counterpart has the same `slug` and `entry` and produces `/en/blog/kill-the-personal-brand/`.

Replace the generator — the file stays. Replace the template — the text stays. Shut down the platform that once hosted a copy — the repository doesn't care.

That's the separation I wanted: the content is not another part of the software that displays it.

## Verified in practice

Gate V — "content outlives the generator" — passed on 19 December 2026.

The full scan of the content tree returned:

- 78 files.
- Valid YAML frontmatter in every file.
- Zero violations.
- No HTML pages or binary content inside the content tree.

The schema is documented separately. It doesn't exist only inside the validator's source code, where you'd have to inspect the implementation to understand it.

The validator was tested against deliberately corrupted entries. Five negative tests confirmed that it detects them.

Private drafts are also checked to make sure they don't reach the public build. The checks cover the rendered output, the sitemap and the RSS feed.

The gate's conclusion, quoted verbatim:

**The content is not locked inside the generator. Even without it, the files remain ordinary documents you can read, edit and carry away.**

This doesn't mean another system can automatically reproduce every page from these files. It means something more basic: the content itself does not need that system in order to exist.

## Content belongs to the author, not the container

If your text cannot be opened in a plain text editor, moved to another repository and used with a different generator, you're already more dependent on the container than on the content itself.

I don't want that dependency for my own site.

Open formats, stable identifiers, separate language files, version control and build-time validation are not particularly innovative ideas. They're practical engineering decisions that keep the content separate from the software displaying it.

You don't have to wait for a platform to shut down before thinking about portability. Build things so that your content can outlive your tools from the beginning.

This isn't about archiving your work at the end of its life. It's about being able to take it somewhere else today.
