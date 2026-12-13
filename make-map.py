import math, sys, time, urllib.request, os
from PIL import Image
# Board map panel (css px) and route box inside it; must match board-route in assets.html.
PX, PY, PW, PH = 600, 120, 1110, 700
BX, BY, BW = 705, 208, 900
MINLON, MAXLON, MINLAT, MAXLAT = -6.52092, -6.468355, 53.169087, 53.187424
BH = BW / 1.7180
ppx = BW / (MAXLON - MINLON); ppy = BH / (MAXLAT - MINLAT)
lon0 = MINLON - (BX - PX) / ppx; lon1 = lon0 + PW / ppx
lat0 = MAXLAT + (BY - PY) / ppy; lat1 = lat0 - PH / ppy
Z = 15
def merc(lat, lon):
    n = 2 ** Z; x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x * 256, y * 256
xa, ya = merc(lat0, lon0); xb, yb = merc(lat1, lon1)
tx0, ty0, tx1, ty1 = int(xa // 256), int(ya // 256), int(xb // 256), int(yb // 256)
print('tiles', (tx1 - tx0 + 1) * (ty1 - ty0 + 1))
big = Image.new('RGB', ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
for tx in range(tx0, tx1 + 1):
    for ty in range(ty0, ty1 + 1):
        f = f'{Z}_{tx}_{ty}.png'
        if not os.path.exists(f):
            req = urllib.request.Request(f'https://tile.openstreetmap.org/{Z}/{tx}/{ty}.png', headers={'User-Agent': 'CourseMapPrint/1.0 (one-off race course map)'})
            open(f, 'wb').write(urllib.request.urlopen(req, timeout=30).read()); time.sleep(0.2)
        big.paste(Image.open(f).convert('RGB'), ((tx - tx0) * 256, (ty - ty0) * 256))
crop = big.crop((round(xa - tx0 * 256), round(ya - ty0 * 256), round(xb - tx0 * 256), round(yb - ty0 * 256)))
crop = crop.resize((PW * 2, PH * 2), Image.LANCZOS)
crop.save(sys.argv[1], quality=90)
print('saved', crop.size, 'from', (round(xb - xa), round(yb - ya)))
