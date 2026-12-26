# The mcstack guide

Describe what you want and how you'll know it's done. The skills below help with the parts around that. [Install the plugin](../../../../README.md#install-as-a-plugin), then type the one you need.

## Aim the prompt

- [`/sharpen`](../../skills/sharpen/SKILL.md) rewrites your prompt to ask for what an expert would: deeper, not bigger. It doesn't do the task.
- [`/in-your-own-words`](../../skills/in-your-own-words/SKILL.md) restates your goals and the problem, so a misreading shows up before any code does.
- [`/expert-prompt`](../../skills/expert-prompt/SKILL.md) replaces your approach with the one the best person in the field would ask for, then does it.

## Verify

[Verify the result](./verification.md) covers generating and maintaining verification skills for your app, and formally verifying a property that tests rarely reach.

## Build and refine visuals

- [`polish-game-visuals`](../../skills/polish-game-visuals/SKILL.md) gets a baseline running, compares real renders and gameplay to references, and iterates on defects until the final artifact has been inspected.

## Read the reply

- [`/bro`](../../skills/bro/SKILL.md) restates the last message in plain words.
- [`/show-me`](../../skills/show-me/SKILL.md) explains the current work with a diagram or other visual.
- [`/ketchup`](../../skills/ketchup/SKILL.md) catches you up on a chat you left running and lists each call waiting on you.
- [`/ketchup-video`](../../skills/ketchup-video/SKILL.md) does the same with a short subtitled video.

## Rethink a design

[`/first-principles-challenge`](../../skills/first-principles-challenge/SKILL.md) imagines the codebase never existed, prototypes alternatives, and recommends the highest-leverage change.
