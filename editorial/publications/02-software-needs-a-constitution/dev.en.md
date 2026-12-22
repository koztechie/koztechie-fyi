# DEV.to adaptation — PUBLICATION 02

**Platform:** DEV.to
**Canonical source:** https://koztechie.fyi/blog/software-needs-a-constitution/
**Core concept:** **Ideology as Code**
**Publication constraints:** No social-network links or calls to action.

**Title (DEV title field):** Ideology as Code: Making My Principles Testable in CI

**Tags:** `showdev` `webdev` `opensource` `privacy`

**Canonical URL:** https://koztechie.fyi/blog/software-needs-a-constitution/

---

# Ideology as Code: Making My Principles Testable in CI

Every company seems to have a page about its values.

Transparency. Integrity. Respect. Privacy.

I've yet to see many explain what would count as a violation, how to detect it, or what happens when one occurs.

That's the problem with declarations: they usually have no threshold, no test, and no defined failure state. There's no practical way to establish whether they're true or false. They're just words.

When I rebuilt my personal website around an idea I call **Ideology as Code**, I started with a different question:

How do I make my own principles falsifiable?

Not all of them. Some things cannot be reduced to automated checks. But the parts that can be tested shouldn't have to rely on my good intentions.

## Three documents. No technical promises without tests.

The system is built around three documents.

### `CONSTITUTION.md`: rights and obligations

The constitution defines six rights:

- Intellectual autonomy.
- Privacy.
- Independent verification.
- The right to refuse a product.
- The right to preserve one's own data and materials.
- The right to be wrong and to exist without being useful.

Each right has a verification mechanism, an implementation reference, or an explicit statement of what remains unimplemented.

That distinction matters. A document shouldn't present an intention as an existing feature just because the wording sounds convincing.

The constitution also defines its own limits. It does not guarantee that the domain will exist forever, that the hosting provider keeps no logs, or that the document itself will never change.

A constitution that claims to guarantee its own permanence is just another values page.

### `ANTI-ROADMAP.md`: things this site will not do

The anti-roadmap records explicit refusals: paid access to published content, trackers, hidden data collection, dark patterns, and other mechanisms that could gradually turn the site into something else.

These aren't features waiting to be implemented. They're constraints.

The point is to make those constraints explicit, so future-me can't quietly redefine the project and pretend nothing changed.

Changes to these principles require a documented decision. Silence is not an acceptable way to change the rules.

### `docs/contracts.json`: machine-verifiable promises

This is the registry of technical contracts. It currently contains **27 contracts**.

Each contract has six required fields:

- `id` — unique identifier;
- `rule` — what must be true;
- `method` — how it is checked;
- `threshold` — the acceptable limit;
- `exceptions` — what is explicitly outside the rule;
- `test` — the actual enforcing mechanism.

Here's one of them:

```json
{
  "id": "NO-THIRD-PARTY-ORIGINS",
  "rule": "No requests to third-party origins while reading (trackers, CDN, ads)",
  "method": "Scan all HTML in dist for foreign origins (fonts, CSS, images, iframe, scripts, preconnect)",
  "threshold": "0",
  "exceptions": "Own canonical absolute URLs are not third-party",
  "test": "scripts/check.mjs — gate «4. Third-party origins in dist/»"
}
```

The wording of the contract is intentionally narrower than a universal privacy guarantee. The check scans the generated output for external resource origins. It does not prove that every browser, network, or hosting layer behaves in a particular way.

If a technical promise can't name its test, it doesn't belong in the registry.

It remains a wish. I'm trying to keep those two things separate.

## What CI actually checks

The current repository contains automated checks for several categories of constraints.

### Privacy and dependencies

- **Zero bytes of executable client-side JavaScript** in the production output. The build checks script tags, inline event handlers, `javascript:` URLs, and generated `.js` files.
- **Zero unauthorized third-party resource origins** in the generated HTML. External links that a reader deliberately opens are not treated as page dependencies.
- Content Security Policy and other security-related headers are checked separately.

### Size and performance budgets

- **Each page:** no more than 50 KiB Brotli q11, including its HTML and active CSS pair.
- **Active CSS pair:** no more than 15 KiB Brotli q11.
- **Each public image:** no more than 80 KiB Brotli q11, excluding the favicon set.
- **The site:** no more than 2 MiB Brotli q11, excluding images and the main RSS feed.

These are budgets defined by the repository's measurement scripts. They aren't measurements of every possible network request or a guarantee that all pages load equally fast on every device.

### Accessibility and contrast

- **Text contrast:** at least 7:1 for the palette pairs covered by the contrast check.
- **Accessibility matrix:** Playwright and axe-core check generated pages in seven modes:
  - default;
  - forced colors;
  - increased contrast;
  - reduced motion;
  - 320 px reflow;
  - 200% zoom;
  - increased text spacing.
- Additional checks cover overflow, focus visibility, and obscuration.

The automated matrix checks defined conditions. It does not establish full WCAG conformance by itself, and it does not replace manual testing with keyboards, screen readers, and other assistive technologies.

A manual assistive-technology audit remains separate work. I'm not going to pretend that an automated scan covers it.

### Integrity and deployment

- **Internal links:** broken internal links are checked.
- **Feeds and metadata:** RSS validity, sitemap and hreflang parity are checked.
- **Redirects:** permanent redirects must return exactly `301`.
- **Build determinism:** two production builds with the same source state and defined environment must produce identical output trees.
- **Pinned toolchains:** Node.js and deployment-tool versions are checked.
- **Deployment provenance:** the published version and commit metadata must match the expected Git revision. The deployment workflow also verifies that the uploaded artifact matches the artifact that passed the preceding checks.
- **Post-deploy smoke test:** production URLs, security headers, caching, and deployment provenance are checked. A failed smoke test triggers an automatic rollback to the previous ready production deployment and an incident issue.

These checks don't all prove the same thing. Some validate source files, some inspect generated output, and others test the deployed site. Their scope and exceptions are recorded in the contracts.

A green check is evidence that a particular test passed under particular conditions. It isn't a universal guarantee.

## What no pipeline can verify

I can't guarantee that I'll never betray my own principles.

No test can verify a person's future character. No CI workflow can establish whether I'll always make the right decision.

What I can enforce is narrower:

**A change of principles won't be silent.**

Changing a principle requires a documented decision: what changed, why, what evidence supports the change, and what it affects.

Previous records aren't rewritten retroactively. Git history preserves earlier positions, including the ones I might later disagree with.

The tests verify defined properties of the project at a particular point in time. The decision process makes it harder to quietly change the rules and pretend nothing happened.

That's the actual point of *Ideology as Code*.

Not to pretend that principles can be automated completely, but to make the parts that can be checked difficult to ignore.

## Running the checks

The repository is public. The basic local workflow is:

```sh
git clone https://github.com/koztechie/koztechie-fyi
cd koztechie-fyi
npm ci
npm run build
npm run check
```

`npm run check` runs the repository's core checks against the generated site, including contract checks and palette validation. The broader QA workflow is available through:

```sh
npm run qa:all
```

The exact scope of each check is defined in the repository. If an enforced technical contract is violated, the relevant check should fail rather than silently accept the change.

*Prepared with AI assistance. The checks are real. The constitution is mine to sign.*
