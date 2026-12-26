"""Check both plugin catalogs use the same portable skills."""

import json
from pathlib import Path
import re
import shutil
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins" / "mcstack"
EXPECTED = {
    "build-port-comparator",
    "define-port-contract",
    "polish-game-visuals",
    "port-rust-slice",
    "roll-out-rust-slice",
    "verify-rust-port",
}


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def document(path):
    return json.loads(path.read_text(encoding="utf-8"))


def plugin_source(path, codex=False):
    entries = [
        entry for entry in document(path)["plugins"] if entry["name"] == "mcstack"
    ]
    require(len(entries) == 1, f"Expected one McStack entry in {path}")
    source = entries[0]["source"]
    if codex:
        require(source["source"] == "local", f"Expected a local source in {path}")
        source = source["path"]
    require(source.startswith("./"), f"Expected a repo-relative plugin path in {path}")
    return (ROOT / source).resolve()


def check_skill(folder, name):
    path = folder / name / "SKILL.md"
    body = path.read_text(encoding="utf-8")
    match = re.match(r"\A---\n(.*?)\n---\n", body, flags=re.DOTALL)
    require(match, f"Missing frontmatter: {path}")
    fields = dict(line.split(": ", 1) for line in match[1].splitlines())
    require(set(fields) == {"name", "description"}, f"Nonportable metadata: {path}")
    require(fields["name"] == name, f"Skill name does not match directory: {path}")
    require(
        re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name) and len(name) <= 64,
        f"Invalid portable skill name: {path}",
    )
    desc = fields["description"]
    require(0 < len(desc.strip()) <= 1024 and ": " not in desc and " #" not in desc,
            f"Invalid plain description: {path}")
    for link in re.findall(r"\]\((references/[^)]+)\)", body):
        target = (path.parent / link).resolve()
        require(path.parent.resolve() in target.parents and target.is_file(),
                f"Missing or external standalone reference: {path}: {link}")


def main():
    require(plugin_source(ROOT / ".claude-plugin/marketplace.json") == PLUGIN,
            "Claude marketplace does not target the canonical plugin")
    require(plugin_source(ROOT / ".agents/plugins/marketplace.json", codex=True) == PLUGIN,
            "Codex marketplace does not target the canonical plugin")
    claude = document(PLUGIN / ".claude-plugin/plugin.json")
    portable = document(PLUGIN / "plugin.json")
    codex = document(PLUGIN / ".codex-plugin/plugin.json")
    require(
        portable["$schema"] == "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
        "Portable manifest schema is missing or wrong",
    )
    require(all(m["name"] == "mcstack" for m in (claude, portable, codex)),
            "Plugin manifest names differ")
    require(claude["version"] == portable["version"] == codex["version"],
            "Bump all three plugin versions together")
    skills = PLUGIN / "skills"
    require((PLUGIN / codex["skills"]).resolve() == skills,
            "Codex compatibility manifest does not target canonical skills")
    for name in sorted(EXPECTED):
        check_skill(skills, name)
    with TemporaryDirectory() as tmp:
        for host in (".agents", ".claude"):
            destination = Path(tmp) / host / "skills"
            for name in sorted(EXPECTED):
                shutil.copytree(skills / name, destination / name)
                check_skill(destination, name)
    print(f"Claude and Codex package paths and all {len(EXPECTED)} standalone skill folders passed.")


if __name__ == "__main__":
    main()
