# Asset agent brief template (parallel session)

**Contents:** 1 Scope · 2 Objective · 3 How to acquire · 4 Quality checks · 5 Folder layout · 6 Manifest · 7 Video review · 8 Final checks · 9 Restrictions · 10 Report.

Run this in a **separate session** while the build agent works. It is generalised from the asset brief used for the first keynote. Replace each `‹slug›`.

---

**Task: collect and prepare visual assets for the keynote.**

You are a focused asset acquisition agent. Inspect the existing asset research, retrieve suitable media where it is legally permitted, and organise the results for the React presentation that is being built separately.

## 1. Scope

**Inputs**

- **Primary input:** `keynotes/‹slug›/assets/MEDIA_ASSET_REGISTER.md`.
- **Also read:** `assets/CAPTIONS_AND_ATTRIBUTION.md`, `assets/README.md`, `assets/diagrams/`.

**Write scope: only `keynotes/‹slug›/assets/collected/`.**

- Do not modify anything outside it.
- Do not change the storyboard, research, narrative, presentation code, existing diagrams, the asset register or the attribution log.

**Git:** commit to `main` only. There are no branches.

## 2. Objective

Collect a small set of excellent, usable media:

- real photographs;
- official demonstration footage, or reliable playback references;
- research figures where reuse is explicitly permitted;
- open-licence images where official media can't be stored.

Follow the register's slide mapping and priorities, and cover every main slide where it's relevant. Don't duplicate the existing diagrams.

## 3. How to acquire

- **Direct downloads first.**
  - Check the real file type and the response before saving. An HTML error page saved as `.jpg` is the classic failure.
  - Use descriptive, stable filenames.
  - Get the full resolution, not thumbnails.
  - Open each file to confirm it works.
- **Browser automation** (Playwright or the built-in browser), only when interaction is genuinely needed. Use an explicit download option, and only for media authorised for reuse. Don't automate complicated sites when a simpler route exists.
- **Wikimedia Commons and Openverse** to fill gaps.
  - Open the original file page, not the search result.
  - Verify the exact licence.
  - Record the creator, source, licence and required attribution.
  - Prefer CC0, public domain and CC BY. Check share-alike and non-commercial terms.
  - Don't trust Openverse's licence field without checking the source.
- **Videos.**
  - Find the most useful segment, and record its URL and timestamps.
  - Prefer the official player.
  - Download locally only with documented permission.
  - **No yt-dlp, stream extraction, hidden media URLs or DRM workarounds.**
  - Without permission to download, provide a playback reference and a still fallback.
  - Public accessibility is not permission.

## 4. Quality and relevance checks

For each asset, check:

- relevance to its slide;
- clarity and resolution on a 16:9 screen;
- that the subject really is what the source claims;
- whether it is documentary evidence or a conceptual illustration;
- watermarks, compression and framing;
- duplicates.

Never use an attractive image that could misrepresent a research result or a deployment. A few excellent assets beat many weak ones.

## 5. Folder layout

```
collected/
├── README.md
├── ASSET_MANIFEST.md
├── ATTRIBUTION_LINES.md
├── images/{robotics,industrial,mechanical,sensors,research,…}/
├── videos/               (authorised local files only)
├── playback/OFFICIAL_VIDEO_LINKS.md
├── review/ASSET_REVIEW.md
└── scripts/              (download / manifest helpers, if any)
```

## 6. Manifest (mandatory)

Record these for every asset:

- register id;
- path;
- slide(s);
- title;
- source URL;
- creator or publisher;
- licence or permission;
- required attribution;
- publication date;
- date accessed;
- dimensions or duration;
- any modifications;
- why it's useful.

Give each asset one status:

- `DOWNLOADED — REUSE VERIFIED`
- `PLAYBACK ONLY — DOWNLOAD NOT VERIFIED`
- `NOT AVAILABLE`
- `REPLACEMENT FOUND`
- `REQUIRES HUMAN PERMISSION CHECK`

Never label an asset reuse-verified without evidence.

## 7. Video review

For each candidate clip, record:

- the URL;
- title and publisher;
- the timestamp range;
- what the audience sees;
- which slide it supports;
- whether download is authorised;
- the playback method;
- a still fallback.

The keynote's total video budget is about ‹45–60› seconds, so aim for short segments. Don't edit footage without rights to do so.

## 8. Final checks

- Open every image.
- Check that nothing is an HTML file.
- Check that file sizes are sensible.
- Remove duplicates.
- Confirm every asset has a documented reuse basis.
- Confirm every playback-only clip has a working link.
- Make sure paths are stable.
- Make sure all work is inside `collected/`.

## 9. Restrictions

- Don't build slides or generate synthetic images.
- Don't invent attribution or licence details.
- Don't bypass access controls.
- Don't commit huge videos or add Git LFS without approval.

## 10. Report

Report:

- the counts: usable images, authorised videos, playback-only clips, assets needing permission checks;
- slide coverage and gaps;
- assets that failed the quality checks;
- exact paths.

The build agent may message you to request specific downloads.
