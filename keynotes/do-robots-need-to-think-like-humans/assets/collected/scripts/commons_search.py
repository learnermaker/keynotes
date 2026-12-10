import sys,json,urllib.request,urllib.parse,re
UA={"User-Agent":"keynote-asset-research/1.0"}
def api(**p):
    p["format"]="json"
    r=urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA)
    return json.load(urllib.request.urlopen(r,timeout=30))
import time
for q in sys.argv[1:]:
    time.sleep(4)
    d=api(action="query",generator="search",gsrsearch=q+" filetype:bitmap",gsrnamespace=6,gsrlimit=12,prop="imageinfo",iiprop="url|size|extmetadata",iiextmetadatafilter="LicenseShortName|Artist|DateTimeOriginal|ImageDescription")
    print("##",q)
    for pg in d.get("query",{}).get("pages",{}).values():
        ii=pg["imageinfo"][0];m=ii["extmetadata"]
        g=lambda k:re.sub("<[^>]+>","",m.get(k,{}).get("value",""))[:50]
        print(ascii(pg["title"]),ii["width"],ii["height"],g("LicenseShortName"),"|",g("Artist"))
