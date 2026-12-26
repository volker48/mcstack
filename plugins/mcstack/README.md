# mcstack

A Claude Code port of [pstack](https://github.com/cursor/plugins/tree/main/pstack), the Cursor plugin by [Lauren Tan (poteto)](https://x.com/poteto). The plugin is named `mcstack` and it is a set of skills for rigorous agent work: understand before building, verify against the real artifact, and keep prose and code small.

## Source and license

- Upstream: [`cursor/plugins`](https://github.com/cursor/plugins), directory `pstack/`, version `0.15.36`.
- Vendored here as a git subtree at [`repos/cursor-plugins/pstack`](../../repos/cursor-plugins/pstack) (subtree commit `ae5650f`). Diff this plugin against that copy to see every change.
- MIT licensed. The original copyright notice is kept in [LICENSE](./LICENSE).

This copy is meant to diverge. The skills will be reshaped to my own style over time, so do not expect it to track upstream.

## Install

See the [repository README](../../README.md).

## Get started

Type the skill you need. The [guide](./docs/guide/README.md) covers several of them.

The Claude workflows set `disable-model-invocation: true`, as upstream does, so they load when you type them. The Rust migration and game visual refinement skills instead use portable frontmatter and can be discovered in either host. Plugin skills are also reachable as `/mcstack:<name>`.

## Rust migration skills

The five stages listed in the [repository README](../../README.md#rust-migration-skills) run standalone, in the Claude plugin, or in the Codex plugin. They do not require a host-specific agent. A contract, comparator, implementation, independent verification, and rollout each have a separate handoff.

## Game visual refinement

[`polish-game-visuals`](./skills/polish-game-visuals/SKILL.md) applies reference-driven iteration, rendered-frame critique, playtesting, and a final evidence pass to games and interactive visuals. Inspired by [Vox's game-quality workflow](https://x.com/voxyz_ai/status/2136507271966564771), with an explicit fallback when independent review or visual tooling is unavailable. It works in either plugin or as a standalone skill.

## What changed from the Cursor version

| Cursor | Claude Code |
|---|---|
| `Task` tool, `subagent_type: generalPurpose` | `Agent` tool, `subagent_type: "general-purpose"` |
| `readonly: true` subagents | `Explore` for exploration, otherwise `general-purpose` told not to edit |
| `pstack` plugin | `mcstack` plugin |
| Cloud subagents (`environment: "cloud"`) | Background agents with `isolation: "worktree"`, or `"remote"` where available |
| Nested subagent spawns | The coordinator spawns everything, since Claude Code subagents cannot spawn subagents |
| `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.claude/projects/<slug>/` |
| `AskQuestion` | `AskUserQuestion` |
| `control-ui`, `control-cli` (`cursor-team-kit`) | the project's `verify-*` skill, browser tools, or Bash |
| `create-skill` | `skill-creator` |
| `.cursor/skills/` | `.claude/skills/` |
| An embedded chat video | `SendUserFile`, or the file's path |

Added from other sources (MIT, notices in [THIRD_PARTY_NOTICES](./THIRD_PARTY_NOTICES)):

- `/retro` from [`mattpocock/skills`](https://github.com/mattpocock/skills/tree/main/skills/engineering/retro) (commit `49dd158`). It points at `reflect` and `skill-creator` in place of upstream's `writing-for-agents` skill and generic reviewer.
- `/show-me` from [`humanlayer/skills`](https://github.com/humanlayer/skills/tree/main/plugins/show-me/skills/show-me) (commit `653b641`).
- `/be-ambitious`, merged from [`robonuggets/be-ambitious`](https://github.com/robonuggets/be-ambitious) (commit `dc116a3`) and [`DannyMac180/skills`](https://github.com/DannyMac180/skills/tree/main/be-ambitious) (commit `7dc63b7`), both built on Felix Rieseberg's [How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/). It keeps RoboNuggets' Altitude, Depth, and Range structure, takes DannyMac180's concrete Depth answers and pass-and-fail judge, drops the motivational narrative, and points at `sharpen`.

Not ported:

- `make-bot-ui`. It builds a UI for Cursor's Grok Bot webhooks, which have no Claude Code counterpart.
- `automations/benny`. It runs on Cursor Automations.
- Cursor plugin metadata and assets (`.cursor-plugin/`, `assets/`).

Removed here: upstream's router mode, playbooks, principle skills, and many of its other skills. Diff against the vendored copy to see them.

Known gaps:

- `/ketchup-video` needs a local way to render an mp4, such as ffmpeg, which the skill does not install.
