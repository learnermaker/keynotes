# Writes ATTRIBUTION_LINES.md (per-file attribution table) from scripts/commons_rows.json. Run from collected/.
import json
r=json.load(open("scripts/commons_rows.json",encoding="utf8"))
o=["# Attribution lines (verified files)","","Generated from per-file Commons metadata, accessed 2026-12-10. 'Modified' = resized by Commons thumbnail service only. Public-domain files need no attribution; credit is given as courtesy.","","| File | Creator | File page | Licence | Attribution text | Modified |","|---|---|---|---|---|---|"]
for x in r:
    pd=x["lic"].lower().startswith(("public","cc0"))
    a=f'{x["artist"]}, {x["lic"]}, via Wikimedia Commons' if not pd else f'{x["artist"]} ({x["lic"]}), via Wikimedia Commons'
    o.append(f'| `{x["file"]}` | {x["artist"]} | {x["page"]} | {x["lic"]} {x["licurl"]} | {a} | {"Resized to 2560px wide" if x["resized"] else "No"} |')
o+=["","## NOT verified — do not use until cleared","","`images/research/robowm-bench-{teaser_overview,pipeline_figure,qualitative_results}.png` — Jiang et al., RoboWM-Bench. Site footer says CC BY-SA 4.0 but the paper is under arXiv's non-exclusive licence; unconfirmed."]
open("ATTRIBUTION_LINES.md","w",encoding="utf8").write("\n".join(o)+"\n")
