# DEV.to adaptation — PUBLICATION 02 (for the author to post)

Platform: DEV (author's account). Canonical source: `https://koztechie.fyi/blog/software-needs-a-constitution/`
Accent required by the content plan: **Ideology as Code**. No social-network domains, no calls to action.

**Title (for the DEV title field):** Ideology as Code: How I Turned My Principles Into Things CI Can Fail

**Tags (DEV allows up to 4):** `#showdev` `#webdev` `#opensource` `#privacy`

**Canonical URL (paste into the DEV field):** `https://koztechie.fyi/blog/software-needs-a-constitution/`

---

## Ideology as Code: How I Turned My Principles Into Things CI Can Fail

Every company has a values page. Nobody has ever shown me a case where one of those words was violated *in a way I could verify*.

A declaration has no threshold, no test, and no failure state. It isn't true or false — it's noise. So when I rebuilt my personal site around a principle I call **Ideology as Code**, the first question was: what would it take for my own values to be falsifiable?

### Three documents, zero vibes

**`CONSTITUTION.md`** — six rights (intellectual autonomy, privacy, independent verification, right to refuse a product, preservation of my own data, right to be wrong and to exist without producing anything useful). Each right ships with a *mechanism of verification*, not a sentiment. The document also states what it does **not** guarantee: the domain, hosting journals, immutability. A constitution that claims to be eternal is just another values page.

**`ANTI-ROADMAP.md`** — the refusals. What this site will never do regardless of fashion: no trackers, no dark patterns, no engagement metrics, no content quotas. It exists so that future-me can't quietly redefine the project into something it promised not to become.

**`docs/contracts.json`** — the registry of machine-verifiable promises. 27 contracts, each with six fields. No test, no contract:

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

If a promise can't name its test, it doesn't enter the registry. It stays a wish — and I'm not in the wish business.

### What CI actually enforces today

- **0 bytes of executable client-side JS** — scanned in the built HTML
- **0 third-party origins** — one foreign domain fails the build
- **Budgets**: page ≤ 50 KiB Brotli, CSS ≤ 15 KiB, image ≤ 80 KiB, site ≤ 2 MiB
- **Contrast ≥ 7:1** (AAA) — computed from theme tokens by `palette-check`
- **Accessibility matrix** — axe-core on every public page × modes (light/dark, desktop/mobile, forced-colors, zoom)
- **0 broken internal links**, valid feeds, sitemap/hreflang parity, redirects exactly 301
- **Build determinism** (two builds → identical tree), pinned Node and deploy toolchain
- **Deploy provenance**: published bytes ↔ git SHA; a mismatch blocks deploy
- **Post-deploy smoke probe** against production, with auto-rollback

And the honest gaps, written into the contract instead of hidden: a manual screen-reader audit (automation can't cover AT behaviour — scheduled, not pretended) and retries for smoke timeouts (a known exception, recorded *in* the contract).

### The part no pipeline can verify

I cannot guarantee I'll never betray these principles. No test verifies a person's future character.

What I can guarantee is narrower: **a betrayal can't be silent.** Changing a principle requires a documented decision — what changed, why, what it affects — and old records are never edited retroactively. Git history keeps every previous position.

The tests verify today's state. The process makes tomorrow's dishonesty expensive. That's the actual contract.

### Run it yourself

```sh
git clone https://github.com/koztechie/koztechie-fyi
cd koztechie-fyi && npm ci && npm run build && npm run check
```

`npm run check` runs the registry against a fresh build. If I ever break a promise, this command is what turns red — before any reader has to notice.

*Written with AI assistance during preparation. The checks are real; the constitution is mine to sign.*
