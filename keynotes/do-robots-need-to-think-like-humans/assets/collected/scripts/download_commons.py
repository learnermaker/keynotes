import json,urllib.request,urllib.parse,re,time,os,sys
UA={"User-Agent":"keynote-asset-research/1.0"}
OUT=sys.argv[1]
# (title, subfolder, local name, slides, why)
L=[
("Atlas frontview 2013.jpg","robotics","atlas-humanoid-darpa-2013","1,2","Humanoid embodiment: early Atlas research platform (2013, not current Atlas)"),
("Spot Robot Dog Web Summit 2025 (54919262503).jpg","robotics","spot-quadruped-web-summit-2025","2","Quadruped embodiment (Boston Dynamics Spot)"),
("Humanoid robot at Science Square Tsukuba.jpg","robotics","humanoid-tsukuba","2","Generic humanoid in a public setting"),
("StockholmOptimusLeft01.jpg","robotics","optimus-humanoid-stockholm","2,12","Humanoid prototype on display (not a deployment)"),
("Robonaut 2 working.jpg","robotics","robonaut2-working-nasa","2,12,14","Humanoid upper body doing a manipulation task"),
("NIST Dexterous Manipulation Testbed (9502902636).jpg","mechanical","nist-dexterous-manipulation-testbed","3,14","Dexterous robotic hand/arm manipulation testbed"),
("Shadow Hand Bulb large.jpg","mechanical","shadow-hand-bulb","3,13,14","Tendon-driven dexterous hand holding a light bulb: contact and compliance"),
("CONFORMAL ROBOTIC GRIPPER- JOHN VRANISH - DPLA - 19071efe43e237f6c58d73a76a464e1f.jpg","mechanical","nasa-conformal-gripper","13,14","Compliant gripper conforming to an object"),
("FANUC 6-axis welding robots.jpg","industrial","fanuc-welding-robots-line","12","Real industrial robot arms in production (non-humanoid deployment)"),
("Fanuc LR Mate 200iD 7L aka “Roberta” counts meds and fills prescriptions Luke AFB.jpg","industrial","fanuc-lr-mate-pharmacy-luke-afb","2,12","Industrial arm repurposed for a real-world pick-and-place task"),
("UR16e robot arm.png","industrial","universal-robots-ur16e-cobot","2,12,16","Collaborative robot arm (safety-oriented design)"),
("Moscow, Valovaya 8c1, Yandex bots April 2025 14.jpg","sensors","yandex-delivery-robots-2025","2,15","Wheeled sidewalk delivery robots with visible sensors"),
("LIDAR equipped mobile robot.jpg","sensors","lidar-mobile-robot","15","Mobile robot carrying a LIDAR sensor"),
("Silicon Sensor.webp","sensors","silicon-tactile-sensor","15","Tactile sensor research image"),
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
