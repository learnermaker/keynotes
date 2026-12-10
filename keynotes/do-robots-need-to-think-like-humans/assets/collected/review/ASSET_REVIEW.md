# Asset Review

## Collected
13 verified Commons images + 3 research figures (45 MB total). Pillow opened all 16; no duplicates by hash; no HTML-as-image files.

| Slide | Coverage |
|---|---|
| 1, 2 | atlas (2013), spot, humanoid-tsukuba, optimus (static display), robonaut2, yandex delivery robots |
| 3, 13, 14 | shadow-hand, nist testbed, nasa conformal gripper, robonaut2 |
| 10 | RoboWM-Bench figures (permission check) |
| 12 | fanuc welding line, fanuc pharmacy arm, UR16e cobot |
| 15 | yandex robots, silicon tactile sensor |
| 16 | UR16e (collaborative/safety context only, weak) |
| 4–9, 11 | none: conceptual; use original diagrams. Slide 9 stills (Genie 4/Cosmos 3) not collected |

## Issues
- **Slide 12 gap:** no real humanoid factory-deployment photo is open-licensed (BMW/Figure/AEON are company media). Industrial photos show conventional arms, not humanoid deployments; do not caption them as such.
- Atlas photo is the 2013 DARPA research robot; Optimus and Tsukuba humanoids are static displays. Caption accordingly.
- silicon-tactile-sensor is a small (685x598) webp, low resolution for full screen; use as an inset. Its tactile relevance is only from its Commons title, not inspected in detail.
- UR16e PNG is 10 MB; convert to JPEG before bundling if size matters.
- LIDAR mobile robot image failed to download (HTTP 429). Sensors folder is thin.
- Video timestamps are unpreviewed; sources confirmed to exist (YouTube oEmbed for VID-01/02, page fetch for others).
- Genie 4 / Cosmos 3 / BMW / Boston Dynamics pages: no reuse licence found, so no stills saved.
- Images were spot-verified by file validity, not each viewed by eye; do a visual pass.
- Scope: I wrote only inside `assets/collected/` (scripts kept in `scripts/`); nothing in `presentation/` or elsewhere was touched.

## Recommendations
Clear RoboWM-Bench figures with the authors (wuruihai@pku.edu.cn is listed on the page). Ask BMW/Boston Dynamics/NVIDIA/DeepMind for press-use terms if stills are wanted.
