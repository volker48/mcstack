---
name: polish-game-visuals
description: Build or refine games, 3D scenes, animation, and interactive visuals through reference study, real renders, playtesting, and repeated visual critique. Use when the user wants professional-quality visuals rather than a quick prototype.
---

# Polish game visuals

Aim for a convincing finished artifact, not a convincing implementation report. Put the bulk of the effort into observing and correcting the actual result. Keep the requested art direction, gameplay, platform, and scope intact; a stylized game need not be photorealistic.

## Establish a visual target

- Study several relevant references: real subjects, environment and material photographs, motion footage, or finished work in the chosen style. Identify concrete traits to reproduce (silhouette, proportion, light, texture, movement, composition) rather than collecting mood images alone. Record their sources and use assets only with appropriate rights.
- Define a few acceptance criteria visible at the player's normal viewing distance, and include the device, resolution, and performance expectations when relevant. Give priority to readability and the intended experience over ornamental complexity.
- Make reversible creative decisions yourself. Respect the user's time, budget, tool access, and approval boundaries; quality is not a reason to expand permissions.

## Make the loop runnable

1. Get a representative scene or gameplay path working from start to finish. If improving existing work, capture its baseline before changing anything. Reuse the project's actual engine, camera, input, and rendering pipeline.
2. Establish a repeatable capture route: a command or replay, a scene or seed, camera positions, and timestamps or player actions. Capture fast previews at the intended gameplay scale, plus detail views where appropriate. Save enough context to compare the same conditions after a change.
3. Open the rendered images or frames and actually inspect them alongside the references. For interactive work, play the representative path using the real input and runtime. Reading source, reviewing an implementation diff, or passing headless tests cannot establish visual quality by itself.

## Refine by evidence

Repeat the capture, critique, fix, and recapture cycle:

- First diagnose the most conspicuous break in the intended illusion or experience. Check composition, scale, silhouettes, lighting, materials, texture repetition, contact shadows, background and edge details, and whether objects feel grounded. Check silhouettes and contrast during normal gameplay, not just in a posed beauty shot.
- Compare neighboring frames and moving sequences for unstable shadows, clipping, popping, flicker, jitter, odd interpolation, collisions, and motion that does not fit the subject. For games, exercise camera movement, transitions, inputs, feedback, and a realistic range of states. Check performance on a representative target; visual improvements must not break playability.
- Choose the highest-impact defect, record the observation and likely cause, make a focused change, and capture the same view or replay again. Compare the result against both baseline and reference. Revert regressions. If an approach repeatedly fails, replace that piece rather than layering more cosmetic fixes onto it.
- Continue until the acceptance criteria hold and the remaining issues are minor relative to the intended experience, or until a real constraint stops further work. Do not add unrelated features. Use inexpensive previews for iteration; reserve full-quality renders and representative runtime checks for the end.

## Review the candidate independently

Treat the first apparently finished candidate as ready for critique, not delivery. When an independent reviewer or subagent is available and authorized, give it the actual screenshots, frame sequence or playable build, the reference set, and the acceptance criteria. Ask it to rank concrete defects with locations or timestamps, without suggesting what it should find. Keep the review read-only.

When delegation is unavailable, perform a separate evidence-based critique of held-out views or actions and label it as self-review, not independent verification. In either case, fix the material findings and run another complete capture and play pass.

## Final acceptance

Render at the intended delivery settings and inspect the final artifacts, including representative motion and gameplay. Compare them to the earlier captures; check that gameplay and performance requirements are preserved. A good preview is not proof of the final render.

Return the artifact or build, representative before/after captures, the commands or replay used, measured checks where applicable, and a concise list of remaining weaknesses and unverified conditions. If visual inspection, interaction, or independent review could not run, be explicit about the missing evidence rather than declaring it passed.

Inspired by [Vox's December 25, 2026 game-quality workflow](https://x.com/voxyz_ai/status/2136507271966564771); adapted for portable, evidence-driven execution.
