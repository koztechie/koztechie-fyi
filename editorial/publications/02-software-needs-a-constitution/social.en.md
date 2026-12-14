# Social adaptations (EN) — PUBLICATION 02 (for the author to post)

Canonical source: `https://koztechie.fyi/blog/software-needs-a-constitution/`
Platforms: X / Twitter (thread), Mastodon.
No social-network domains and no calls to action in the texts (`voice-lint` rules). The author posts these from his own accounts.

### **X / Twitter — thread (5 messages)**

1/ Every company has a values page. Transparency. Integrity. Respect.

Not once has anyone shown me a case where one of those words was violated in a way I could verify.

That's the trick: a declaration is built so it cannot fail. No threshold, no test, no failure state. Not true, not false — noise.

2/ So I asked: what would it take for my own principles to be falsifiable?

Three documents:
— CONSTITUTION.md: six rights, each with a verification mechanism
— ANTI-ROADMAP.md: the refusals, written so future-me can't quietly redefine the project
— contracts.json: 27 promises, each with a rule, a threshold and a test

3/ Rights that are enforced, not declared:

· zero bytes of JavaScript, scanned every build
· no third-party origins — build fails on one foreign domain
· pages under 50 KiB after compression
· contrast computed at 7:1, not eyeballed
· zero broken links
· no accounts, no analytics

4/ The honest part: I cannot guarantee I'll never betray these principles. No test verifies a person's future character.

What I can guarantee: a betrayal can't be silent. Changing a principle requires a documented decision — what changed, why, what it affects. Old records are never edited retroactively. The git history remembers every position I've held.

5/ Tests verify today's state. Process makes tomorrow's dishonesty expensive.

That's Ideology as Code: ideology you can run. When a promise breaks, the build goes red before any reader has to notice.

Full text on my website.

### **Mastodon — single post**

Software needs a constitution, not another roadmap.

Every values page I've ever read was built so it couldn't fail: no threshold, no test, no failure state.

So mine can fail. Six rights with verification mechanisms, a list of refusals, and 27 contracts — each with a rule, a threshold and a test. Break one, the build goes red.

The part I can't guarantee: that I'll never betray my own principles. The part I can: that the betrayal won't be silent. Any change needs a documented decision, and the git history never forgets.

Ideology as code. Full text on my website.
