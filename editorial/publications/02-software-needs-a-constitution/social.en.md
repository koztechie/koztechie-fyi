# Social adaptations (EN) — PUBLICATION 02

**Canonical source:** `https://koztechie.fyi/blog/software-needs-a-constitution/`
**Platforms:** X / Twitter (thread), Mastodon
**Publication:** The author posts from his own accounts.
**Restrictions:** No links to social-network domains and no calls to action (`voice-lint`).

### X / Twitter — thread (5 posts)

**1/5**

Every company has a page about its values. Transparency. Integrity. Respect.

But I've yet to see anyone explain how to verify that these values are actually being upheld — or what happens when they're not.

That's the trick: declarations are usually written so they can't fail. No threshold, no test, no failure state. Neither true nor false. Just noise.

**2/5**

So I asked myself a different question: how do I make my own principles falsifiable?

I ended up with three documents:

— `CONSTITUTION.md`: six rights, each with a way to verify whether it's upheld
— `ANTI-ROADMAP.md`: a list of things the project refuses to become, so future-me can't quietly redefine it
— `contracts.json`: 27 promises, each with a rule, a threshold and a test

**3/5**

Rights aren't much use if they're only written down. These are enforced:

· Zero bytes of client-side JavaScript, checked on every build
· No third-party origins — one external domain is enough to fail the build
· Pages under 50 KiB after compression
· Contrast calculated at 7:1, not judged by eye
· Zero broken links
· No accounts or analytics

**4/5**

Here's the part I can't promise: that I'll never betray my own principles. No test can verify someone's future character.

What I can do is make sure it doesn't happen silently.

Changing a principle requires a documented decision: what changed, why, and what it affects. Old records aren't rewritten retroactively. Git history keeps track of every position I've taken.

**5/5**

Tests verify the state of the project today. The process makes dishonesty tomorrow more expensive.

That's what I mean by *Ideology as Code*: principles written in a form that can actually be tested. When a promise is broken, the build fails before a reader has to find out.

**Free software. Not free labour.**

### Mastodon — single post

Software needs a constitution, not another roadmap.

Every corporate values page I've read seems designed to be impossible to fail: no thresholds, no tests, no defined failure states.

I wanted something different for my own project.

Three documents: six rights with verification mechanisms, a list of explicit refusals, and 27 machine-verifiable contracts. Each contract has a rule, a threshold and a test. Break one, and the build fails.

There's one thing I can't guarantee: that I'll never betray my own principles. No test can guarantee that.

What I can make sure of is that any such change won't happen silently. It requires a documented decision. Previous records stay intact. Git history preserves the positions I've taken.

Tests verify today's state. The process makes tomorrow's dishonesty more expensive.

That's *Ideology as Code*.

**Free software. Not free labour.**
