# McStack

A Claude Code and Codex plugin marketplace. Skills can also be installed independently.

| Plugin | What it is |
|---|---|
| [`mcstack`](./plugins/mcstack) | Rigorous agent workflows and engineering skills, ported from Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) for Cursor. |

## Install as a plugin

### Claude Code

The marketplace lives in this repository's `.claude-plugin/marketplace.json`.

In Claude Code:

```text
/plugin marketplace add volker48/mcstack
/plugin install mcstack@mcstack
```

Or from a shell:

```bash
claude plugin marketplace add volker48/mcstack
```

```bash
claude plugin install mcstack@mcstack
```

To set up every machine the same way, add this to `~/.claude/settings.json` (for example from your dotfiles). Claude Code clones the marketplace and installs the plugin on the next session start. This shape comes from the plugin docs and has not been tested here yet.

```json
{
  "extraKnownMarketplaces": {
    "mcstack": {
      "source": { "source": "github", "repo": "volker48/mcstack" }
    }
  },
  "enabledPlugins": {
    "mcstack@mcstack": true
  }
}
```

Before the repository is pushed, a local checkout works as the marketplace source:

```bash
claude plugin marketplace add /path/to/mcstack
```

### Codex

In the Codex CLI:

```bash
codex plugin marketplace add volker48/mcstack
codex plugin add mcstack@mcstack
```

For a local checkout, give `codex plugin marketplace add` the absolute path to the repository instead. In the desktop Plugins Directory select the McStack marketplace entry, install, and start a new chat. Use the skill picker to select, for example, `build-port-comparator`. See the [Codex plugin packaging guide](https://developers.openai.com/plugins/build/plugins).

The Codex marketplace and the Claude marketplace point at the same `plugins/mcstack/skills/` files. The Rust migration and game visual refinement skills use no host-specific tool or agent. Older McStack workflows that depend on Claude Code tools or settings are not interchangeable with Codex; see the [plugin README](./plugins/mcstack/README.md#get-started) for their existing setup.

## Updates

Keep the [Claude manifest](./plugins/mcstack/.claude-plugin/plugin.json), [portable manifest](./plugins/mcstack/plugin.json), and [Codex compatibility manifest](./plugins/mcstack/.codex-plugin/plugin.json) on the same version. Bump them together for plugin changes so existing installs can detect the update. For Codex, run `codex plugin marketplace upgrade mcstack`, then `codex plugin add mcstack@mcstack` and start a new chat. For a local marketplace, refresh the checkout and restart the desktop app if it still shows the cached copy.

To refresh the marketplace and update an installed copy:

```bash
claude plugin marketplace update mcstack
claude plugin update mcstack@mcstack
```

In an open Claude Code session, run `/reload-plugins` to apply the update, or start a new session. See [Claude Code’s plugin update guide](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated).

## Standalone skills

No plugin is required. Copy the whole folder for each desired skill from [`plugins/mcstack/skills/`](./plugins/mcstack/skills) into your target project's `.agents/skills/` (Codex) or `.claude/skills/` (Claude Code). Keep any adjacent `references/` or `scripts/` in the copied folder. Start a new session and choose the installed skill. For example: `$build-port-comparator` in Codex or `/build-port-comparator` in Claude Code.

You can also install from the [skills CLI](https://github.com/vercel-labs/skills), for example:

```bash
npx skills add volker48/mcstack --skill build-port-comparator
```

Use one installation mode per project to avoid duplicate skills. For Claude Code cloud sessions on a repository that don't load plugins, commit the project's `.claude/skills/` copy. Update installed copies through the installer or replace them from the source; edit the canonical files here.

For a package layout check from a checkout, run `python scripts/check-plugin-packaging.py`.

## Rust migration skills

Run these as separate stages for a correctness-first port. Use one shared comparator and slice-specific adapters:

- [`define-port-contract`](./plugins/mcstack/skills/define-port-contract/SKILL.md)
- [`build-port-comparator`](./plugins/mcstack/skills/build-port-comparator/SKILL.md)
- [`port-rust-slice`](./plugins/mcstack/skills/port-rust-slice/SKILL.md)
- [`verify-rust-port`](./plugins/mcstack/skills/verify-rust-port/SKILL.md)
- [`roll-out-rust-slice`](./plugins/mcstack/skills/roll-out-rust-slice/SKILL.md)

## Game visual refinement

- [`polish-game-visuals`](./plugins/mcstack/skills/polish-game-visuals/SKILL.md) — study references, get a real playable/renderable baseline, iterate on observed defects, independently critique when possible, and inspect the final result. Invoke with `$polish-game-visuals` in Codex or `/polish-game-visuals` in Claude Code.

## Layout

- `plugins/<name>/` holds each plugin.
- `repos/` holds vendored upstream sources, read-only. Adding the marketplace clones them too (about 9 MB).
