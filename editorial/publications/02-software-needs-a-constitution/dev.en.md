# DEV.to adaptation — PUBLICATION 02

**Platform:** DEV (author's account)
**Canonical source:** `https://koztechie.fyi/blog/software-needs-a-constitution/`
**Required concept:** **Ideology as Code**
**Restrictions:** No social-network domains, no calls to action.

**Title (DEV title field):** Ideology as Code: Making My Principles Testable in CI

**Tags:** `showdev` `webdev` `opensource` `privacy`

**Canonical URL:** `https://koztechie.fyi/blog/software-needs-a-constitution/`

---

## Ideology as Code: Making My Principles Testable in CI

Every company seems to have a page about its values. Transparency. Integrity. Respect. Privacy.

I've yet to see one that explains what would count as a violation, how to detect it, and what happens when it occurs.

That's the problem with declarations: they usually have no threshold, no test and no defined failure state. There's no way to establish whether they're true or false. They're just words.

When I rebuilt my personal site around an idea I call **Ideology as Code**, I started with a different question: how do I make my own principles falsifiable?

### Three documents. No promises without tests.

**`CONSTITUTION.md`** defines six rights:

- Intellectual autonomy.
- Privacy.
- Independent verification.
- The right to refuse a product.
- The preservation of my own data and materials.
- The right to be wrong and to exist without being useful.

Each right has a verification mechanism. This isn't a list of things I happen to believe in; it's an attempt to define what can actually be checked.

The document also spells out what it does **not** guarantee: that the domain will exist forever, that the hosting provider keeps no logs, or that the constitution itself is immutable. A document that claims to guarantee its own permanence is just another values page.

**`ANTI-ROADMAP.md`** records the things this site will not do: trackers, dark patterns, engagement metrics, content quotas and other things that could gradually turn it into something else.

The point is to make those refusals explicit, so future-me can't quietly redefine the project and pretend nothing changed.

**`docs/contracts.json`** is the registry of machine-verifiable promises. It currently contains 27 contracts. Each has six fields: an identifier, a rule, a verification method, a threshold, exceptions and an enforcing test.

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

If a promise can't name its test, it doesn't belong in the registry. It remains a wish. I'm trying to keep those two things separate.

### What CI checks today

The current checks cover:

- **Zero bytes of executable client-side JavaScript** — scanned in the built HTML.
- **Zero third-party origins** — one foreign origin is enough to fail the build.
- **Size budgets:** each page ≤ 50 KiB Brotli, CSS ≤ 15 KiB, each image ≤ 80 KiB, the entire site ≤ 2 MiB.
- **Contrast ≥ 7:1 (WCAG AAA)** — calculated from theme tokens using `palette-check`.
- **Accessibility matrix** — axe-core runs against every public page across modes: light/dark, desktop/mobile, forced-colors and zoom.
- **Zero broken internal links**, valid feeds, sitemap/hreflang parity and redirects returning exactly 301.
- **Build determinism** — two builds must produce identical output trees. Node and deployment toolchain versions are pinned.
- **Deployment provenance** — published files are checked against the Git SHA. A mismatch blocks deployment.
- **Post-deploy smoke probe** against production, with automatic rollback.

There are also gaps. I don't hide them.

A manual screen-reader audit is still needed. Automated accessibility checks cannot establish how every assistive technology behaves. The audit is scheduled; I'm not going to pretend automation covers it.

Automatic retries for smoke-probe timeouts aren't implemented either. The timeout is a known exception, recorded in the contract rather than quietly ignored.

That's an important distinction: a check that doesn't exist isn't a check that passed.

### What no pipeline can verify

I can't guarantee that I'll never betray my own principles. No test can verify a person's future character.

What I can guarantee is narrower: **a change of principles won't be silent.**

Changing a principle requires a documented decision: what changed, why, and what it affects. Previous records aren't edited retroactively. Git history preserves the positions I've held, including the ones I might later disagree with.

The tests verify the state of the project today. The process makes dishonesty tomorrow more expensive.

That's the actual point of *Ideology as Code*. Not to pretend that principles can be automated completely, but to make the parts that can be checked difficult to quietly ignore.

### Running the checks

The repository is public, and the checks can be run locally:

```sh
git clone https://github.com/koztechie/koztechie-fyi
cd koztechie-fyi && npm ci && npm run build && npm run check
```

`npm run check` runs the contract checks against a fresh build. If one of the enforced promises is broken, this is where the build should fail — before a reader has to notice.

*Written with AI assistance during preparation. The checks are real. The constitution is mine to sign.*
