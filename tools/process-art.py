#!/usr/bin/env python3
"""Turns the raw AI-generated images in art-src/ into game assets (green-screen removal, crop, resize).
Run from anywhere: python3 tools/process-art.py"""
from PIL import Image, ImageFilter
import numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'art-src'); OUT = os.path.join(ROOT, 'game', 'assets', 'img'); os.makedirs(OUT, exist_ok=True)
def key(name, out, width=None, height=None):
    a = np.asarray(Image.open(os.path.join(SRC, name + '.jpg')).convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    gx = g - np.maximum(r, b)
    alpha = np.clip(1 - (gx - 30) / 70, 0, 1)
    a[..., 1] = np.where(gx > 0, np.minimum(g, np.maximum(r, b)), g)   # despill
    img = Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), 'RGBA')
    img.putalpha(img.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7)))
    img = img.crop(img.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())
    w, h = img.size; s = (width / w) if width else (height / h)
    img.resize((round(w * s), round(h * s)), Image.LANCZOS).save(os.path.join(OUT, out + '.png'), optimize=True)
for n in ['hero_jump', 'hero_fall', 'hero_rocket']: key(n, n.replace('_', '-'), height=300)
key('gull', 'gull', width=300)
for n in ['white', 'storm', 'spring']: key('cloud_' + n, 'cloud-' + n, width=440)
for i in range(1, 6):
    Image.open(os.path.join(SRC, 'bg%d.jpg' % i)).convert('RGB').resize((720, 1280), Image.LANCZOS).save(os.path.join(OUT, 'bg%d.jpg' % i), quality=80, optimize=True, progressive=True)
print('done')
