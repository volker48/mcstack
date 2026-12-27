---
name: polish-game-visuals
description: Build or refine games, 3D scenes, animation, and interactive visuals through reference study, real renders, playtesting, and repeated visual critique. Use when the user wants professional-quality visuals rather than a quick prototype.
---

# Polish game visuals

Aim for a convincing finished artifact, not a convincing implementation report. Put the bulk of the effort into observing and correcting the actual result. Keep the requested art direction, gameplay, platform, and scope intact; a stylized game need not be photorealistic.

## Establish a visual target

- Study several relevant references: real subjects, environment and material photographs, motion footage, or finished work in the chosen style. Identify concrete traits to reproduce (silhouette, proportion, light, texture, movement, composition) rather than collecting mood images alone. Record their sources and use assets only with appropriate rights.
- **Take responsibility for the art direction within the brief.** Decide what should draw the eye first, what rewards a closer look, and what the audience should remember. In a game, give the player a reason to approach a landmark and something to discover on the way. Use composition, light, and signs of activity to tell that story.
- Define a few acceptance criteria visible at the player's normal viewing distance, and include the device, resolution, and performance expectations when relevant. Give priority to readability and the intended experience over ornamental complexity.
- Make reversible creative decisions yourself. Respect the user's time, budget, tool access, and approval boundaries; quality is not a reason to expand permissions.

## Make the loop runnable

1. Get a representative scene or gameplay path working from start to finish. If improving existing work, capture its baseline before changing anything. Reuse the project's actual engine, camera, input, and rendering pipeline.
2. Establish a repeatable capture route: a command or replay, a scene or seed, camera positions, and timestamps or player actions. Capture fast previews at the intended gameplay scale, plus detail views where appropriate. Save enough context to compare the same conditions after a change.
3. Open the rendered images or frames and actually inspect them alongside the references. For interactive work, play the representative path using the real input and runtime. Reading source, reviewing an implementation diff, or passing headless tests cannot establish visual quality by itself.

## Refine by evidence

Repeat the capture, critique, fix, and recapture cycle:

- First diagnose the most conspicuous break in the intended illusion or experience. Check composition, scale, silhouettes, lighting, materials, texture repetition, contact shadows, and whether objects feel grounded. Zoom in on distant scenery and frame edges alongside the references, then judge the impact at gameplay scale. Check silhouettes and contrast during normal gameplay, not just in a posed beauty shot.
- Compare neighboring frames and moving sequences for unstable shadows, clipping, popping, flicker, jitter, odd interpolation, collisions, and motion that does not fit the subject. For games, try every supported control, push against level boundaries, collide with obstacles, and interrupt actions during transitions. Check camera behavior, feedback, and recovery. Check performance on a representative target; visual improvements must not break playability.
- Choose the highest-impact defect, record the observation and likely cause, make a focused change, and capture the same view or replay again. Compare the result against both baseline and reference.
- **Keep the strongest candidate recoverable.** Save its source, settings, and matched captures before a substantial revision. Compare each revision with that candidate along the same route. Step back and judge the whole experience. If the scene feels generic despite well-made parts, reconsider its focal point, composition, or visual identity within the brief.
- A local fix can weaken the whole scene. If the earlier version reads better in play, restore it or bring only the successful changes into it. Recapture any combined version before choosing it. Keep the strongest earlier alternative available for review.
- **You have permission to start over when the approach itself is wrong.** Ask whether the current technique can meet the visual target within the performance budget. If it cannot, keep a recoverable checkpoint and try a different approach immediately, even if that means rebuilding the whole scene within scope. Time already spent is no reason to keep polishing. If three attempts leave the same defect, pause and reassess that choice before another tweak.
- For example, if a camera orbit exposes the flatness of distant tree cards, try simple branching geometry as soon as you see the problem. Replay the same orbit and compare silhouettes and frame time with the earlier version.
- Once the main problems are resolved, pick a few details that make the world respond to its surroundings or the player. Let nearby grasses bend in the same gust, wet stone catch a moving light, or impacts sound different on wood and metal when audio is in scope. Check that the cues read during play and fit the performance budget.
- Continue until the acceptance criteria hold and the remaining issues are minor relative to the intended experience, or until a real constraint stops further work. Do not add unrelated features. Use inexpensive previews for iteration; reserve full-quality renders and representative runtime checks for the end.

## Review the candidate independently

Treat the first apparently finished candidate as a draft. When a fresh reviewer or subagent is available and authorized, give it matched views and motion sequences from the current candidate and the strongest distinct earlier version. Use neutral labels in randomized order and hide chronology, implementation details, and your preference. Supply the brief, references, acceptance criteria, and playable builds when available. Keep the review read-only.

Ask **“Which version would you ship, and why?”** Have the reviewer identify where each version gains or loses ground, what must survive the next pass, and which defects matter most, with locations or timestamps. If only one version exists, review it against the brief and references.

When delegation is unavailable, make the same comparison using held-out views or actions and label it as self-review. In either case, weigh the findings against the brief, address material weaknesses, and run another complete capture and play pass. Compare the result with the strongest candidate again before selecting the version to deliver.

## Final acceptance

Deliver the strongest version that meets the requirements, even if it predates the last revision. Render it at the intended delivery settings and inspect the final artifacts, including representative motion and gameplay. Compare them with the selected captures and verify performance.

Return the artifact or build, representative before/after captures, the commands or replay used, measured checks where applicable, and a concise list of remaining weaknesses and unverified conditions. If visual inspection, interaction, or independent review could not run, be explicit about the missing evidence rather than declaring it passed.
