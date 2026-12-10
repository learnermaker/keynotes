# Research Questions and Verification Backlog

Use this list to close evidence gaps before final slide production.

## World-model fundamentals
- [ ] Inspect the full methods and taxonomies in the 2026 Physical AI and robot-learning surveys.
- [ ] Identify representative model families: latent dynamics, action-conditioned video, 3D/4D scene prediction, physics-informed models, and predictive modules within VLA systems.
- [ ] Clarify which systems predict pixels, latent state, object state, geometry, dynamics, or task outcomes.
- [ ] Determine when model predictive control or other planning methods use the model.
- [ ] Find a clear, sourced distinction between generative world simulation and physically validated simulation.

## Current model/platform claims
- [ ] Verify current Cosmos 3 availability, model variants, licensing, technical report, and independently measured capabilities.
- [ ] Verify Genie 4 availability, access restrictions, limitations, and whether robotics experiments are actually published.
- [ ] Avoid claims about capabilities that appear only in promotional material.
- [ ] Identify at least one open research implementation suitable for a technical Q&A reference.

## Evaluation and failure modes
- [ ] Read RoboWM-Bench paper, task suite, metrics, and limitations.
- [ ] Verify award status and exact award name from the workshop source.
- [ ] Find a real or benchmark example where plausible video prediction fails on contact, geometry, or executable action.
- [x] Add the Jena et al. (2026) evaluation-gap survey to the source base; distinguish the authors’ benchmark counts from a universal census.
- [ ] Compare open-loop visual metrics with closed-loop task success.
- [ ] Identify matched experimental studies that compare a world-model-enabled policy with a strong direct VLA baseline on the same robot tasks.
- [ ] Check whether any 2026 benchmark directly compares VLA and world-model-enabled policies under matched conditions.

## Embodiment and deployment
- [ ] Verify humanoid vs specialised robot trade-offs using independent sources.
- [ ] Confirm Figure 02 Spartanburg dates and metrics from both Figure AI and BMW sources.
- [ ] Confirm AEON Leipzig pilot status and tasks separately.
- [ ] Seek independent reporting on deployment limitations, intervention rates, task scope, uptime, and economics.
- [ ] Do not extrapolate from one pilot to industry-wide production readiness.

## Visual and media preparation
- [ ] Find official, reusable Cosmos 3 and Genie 4 demo footage.
- [ ] Check whether clips can be downloaded or reliably streamed at the event.
- [ ] Identify reusable RoboWM-Bench figures or recreate the explanatory diagram independently.
- [ ] Find a real cup/pick-and-place manipulation clip showing contact or recovery.
- [ ] Create original diagrams and record any third-party assets and licences.

## Audience adaptation
- [ ] Confirm likely audience composition: students, faculty, robotics researchers, industry practitioners.
- [ ] Prepare a terminology-light explanation and a deeper Q&A explanation for world models.
- [ ] Prepare concise answers on VLA vs world models, digital twins, tactile sensing, safety, and sim-to-real transfer.
