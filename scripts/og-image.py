import math, random
from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
S = 2  # Supersampling
FONT = 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'
import glob
mono_path = (glob.glob('/usr/share/fonts/**/DejaVuSansMono-Bold.ttf', recursive=True) + glob.glob('/usr/share/fonts/**/*Mono*Bold*.ttf', recursive=True))[0]
def manrope(size, weight):
    f = ImageFont.truetype(FONT, size * S)
    f.set_variation_by_axes([weight])
    return f
mono = ImageFont.truetype(mono_path, 13 * S)
paper, ink, grey = (242, 241, 238), (22, 22, 22), (107, 106, 101)
img = Image.new('RGB', (W * S, H * S), paper)
d = ImageDraw.Draw(img)

# Punktwolke rechts (gleiche Idee wie auf der Startseite)
rnd = random.Random(7)
cx, cy, scale = 880 * S, 330 * S, 300 * S
rotY, tilt = 0.6, 0.42
for i in range(5200):
    t = rnd.random()
    if t < 0.26:
        k = rnd.random() ** 1.6
        x, y, z = rnd.gauss(0, 0.07 * (0.4 + k)), rnd.gauss(0, 0.035 * (0.4 + k)), rnd.gauss(0, 0.07 * (0.4 + k))
    elif t < 0.86:
        r = 0.06 + rnd.random() ** 0.9 * 1.0
        a = (i % 2) * math.pi + r * 4.6 + rnd.gauss(0, 0.16 + r * 0.1)
        x, z, y = math.cos(a) * r, math.sin(a) * r, rnd.gauss(0, 0.03 * (1.1 - r * 0.6))
    else:
        r = 0.3 + rnd.random() * 1.4
        th, ph = rnd.random() * 2 * math.pi, math.acos(2 * rnd.random() - 1)
        x, y, z = r * math.sin(ph) * math.cos(th), r * math.cos(ph) * 0.55, r * math.sin(ph) * math.sin(th)
    s = 0.55 + rnd.random() * rnd.random() * 1.3
    x1 = x * math.cos(rotY) + z * math.sin(rotY)
    z1 = -x * math.sin(rotY) + z * math.cos(rotY)
    y2 = y * math.cos(tilt) - z1 * math.sin(tilt)
    z2 = y * math.sin(tilt) + z1 * math.cos(tilt)
    f = 2.4 / (2.4 + z2)
    px, py = cx + x1 * scale * f, cy + y2 * scale * f
    if not (0 <= px < W * S and 0 <= py < H * S):
        continue
    a = max(0.12, min(0.95, 0.2 + (f - 0.72) * 1.4))
    col = tuple(round(paper[j] + (ink[j] - paper[j]) * a) for j in range(3))
    size = min(2.2, s * f) * S
    d.rectangle([px - size / 2, py - size / 2, px + size / 2, py + size / 2], fill=col)

def label(x, y, text, fill=grey, spacing=2.0):
    for ch in text:
        d.text((x, y), ch, font=mono, fill=fill)
        x += d.textlength(ch, font=mono) + spacing * S
    return x

label(64 * S, 56 * S, 'STORO LAB', ink)
label(64 * S, 76 * S, 'M365, KI UND IT-BETRIEB')
title = manrope(92, 300)
y = 190 * S
for line in ['Komplexe IT,', 'verständlich', 'gemacht.']:
    d.text((60 * S, y), line, font=title, fill=ink)
    y += 92 * S
x = label(64 * S, 560 * S, 'LEITFÄDEN')
x = label(x + 22 * S, 560 * S, 'ERFAHRUNGEN')
label(x + 22 * S, 560 * S, 'NOTIZEN')
end = 'STOROLAB.GITHUB.IO'
w = sum(d.textlength(c, font=mono) + 2.0 * S for c in end)
label(W * S - 64 * S - w, 560 * S, end)
img.resize((W, H), Image.LANCZOS).save('public/og-default.png', optimize=True)
print('ok', mono_path)
