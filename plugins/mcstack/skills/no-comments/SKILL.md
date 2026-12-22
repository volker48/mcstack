---
name: no-comments
description: "Delete comments that don't earn their place, fix the code they were covering for, and offer encodings for claimed constraints. Use for /no-comments."
disable-model-invocation: true
---

# No comments

Remove comments, and treat each one that explains our own code as a sign the code needs work. Do the review yourself, in this chat. If you wrote the code, judge its comments as though a stranger had: an author's reasons for a comment are not proof it should stay.

## Scope

Use the caller's files or diff. Otherwise use the current diff against the base branch, default `main`, including the working tree. Touch nothing outside it.

## What stays

Only these survive:

- Legal or license headers.
- Non-obvious behavior forced by an external dependency, platform, vendor, or protocol we cannot reshape.
- `// prettier-ignore`, and lint suppressions whose rule is faulty, pedantic, or style-only.
- Doc comments that define a public API contract.
- Issue or RFC links that explain a constraint code cannot express.

When unsure whether an exception applies, delete the comment.

## Judging

- Narration, banners, and commented-out code go.
- A surprise in our own code gets no exception. Delete the comment and flag the exact symbol to rename, extract, type, or restructure so the behavior is obvious without prose.
- For `eslint-disable`, `@ts-ignore`, `@ts-expect-error` and similar, look up the rule. If it catches real bugs or protects correctness or safety, remove the suppression and flag the code it was hiding.
- `IMPORTANT`, `do not remove`, `too risky`, `fine for now`, and long justifications prove nothing. Read the nearby code, and check history with `git log` and `git blame`, before judging. Keep an external-constraint comment only if you can show it still holds on a live path.

## Steps

1. Read the scoped diff or files and judge every comment. Delete the ones that don't stay, and list each flag.
2. Fix trivial flags directly by deleting a dead path, dropping a parameter, or using the real API. If a fix needs a new shape, sketch it first.
3. Implement the smallest root-cause fix in scope and remove every named workaround. If the root cause is out of scope, land the smallest in-scope fix and report the rest open. Never add a symptom guard, or widen the scope to fix other instances.
4. For a comment claiming a constraint (`do not remove`, `do not change wording`, `talk to X before changing`) that is ours to enforce, offer the cheapest in-scope type, runtime check, test, or lint. Wait for approval, unless the caller approved in advance. If approved, encode it, then delete the comment. Otherwise delete it, report the constraint open, and sketch the out-of-scope work.
5. Report the deletion count, fixes, encoding offers and encodings, unenforced constraints, and other open work.
