import json,urllib.request,urllib.parse,re,time,os,sys
UA={"User-Agent":"keynote-asset-research/1.0"}
OUT=sys.argv[1]
# (title, subfolder, local name, slides, why)
L=[
("White Ceramic Mug Filled With Coffee Beside Coffee Beans (43087322071).jpg","objects","white-ceramic-mug-coffee-beans","1,3,17","Plain white ceramic mug for the cup motif (not side-on, with coffee beans)"),
("Robot arm handles an assay plate.jpg","industrial","robot-arm-assay-plate-niaid","12","Fixed lab robot arm handling a plate in a workcell"),
]
def api(**p):
    p["format"]="json"
    r=urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA)
    return json.load(urllib.request.urlopen(r,timeout=30))
rows=[]
for t,sub,name,slides,why in L:
    time.sleep(3)
    d=api(action="query",titles="File:"+t,prop="imageinfo",iiprop="url|size|extmetadata|mime|sha1",iiurlwidth=2560)
    pg=list(d["query"]["pages"].values())[0]
    if "imageinfo" not in pg: print("MISSING",t);continue
    ii=pg["imageinfo"][0];m=ii["extmetadata"]
    g=lambda k:re.sub("<[^>]+>","",m.get(k,{}).get("value","")).strip()
    url=ii["thumburl"] if ii["width"]>2560 else ii["url"]
    ext=os.path.splitext(url.split("?")[0])[1].lower()
    if ext==".webp" or ext==".png" and url!=ii["url"]: pass
    os.makedirs(f"{OUT}/images/{sub}",exist_ok=True)
    fn=f"{OUT}/images/{sub}/{name}{ext}"
    time.sleep(2)
    data=None
    for a in range(4):
        if os.path.exists(fn) and os.path.getsize(fn)>1000: data=open(fn,'rb').read();break
        try:
            data=urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=60).read();break
        except Exception as e:
            print("retry",e);time.sleep(15)
    if data is None: print('FAILED',t);continue
    open(fn,"wb").write(data)
    rows.append(dict(title=t,sub=sub,file=f"images/{sub}/{name}{ext}",slides=slides,why=why,page="https://commons.wikimedia.org/wiki/File:"+urllib.parse.quote(t.replace(" ","_")),
      lic=g("LicenseShortName"),licurl=g("LicenseUrl"),artist=g("Artist"),credit=g("Credit"),date=g("DateTimeOriginal") or g("DateTime"),
      orig=(ii["width"],ii["height"]),resized=url!=ii["url"],bytes=len(data),src=url,mime=ii["mime"]))
    print("ok",name,ii["width"],ii["height"],g("LicenseShortName"),len(data))
json.dump(rows,open(sys.argv[2],"w",encoding="utf8"),indent=1,ensure_ascii=False)
