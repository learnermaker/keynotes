# Downloads the 3 RoboWM-Bench project-page figures (status: REQUIRES HUMAN PERMISSION CHECK). Run from collected/.
import urllib.request,os
os.makedirs("images/research",exist_ok=True)
for f in ["teaser_overview","pipeline_figure","qualitative_results"]:
    d=urllib.request.urlopen(urllib.request.Request(f"https://robowm-bench.github.io/RoboWM-Bench/static/images/{f}.png",headers={"User-Agent":"Mozilla/5.0"}),timeout=40).read()
    open(f"images/research/robowm-bench-{f}.png","wb").write(d)
