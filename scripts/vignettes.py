"""Petites images (640 px) des couvertures d'articles, pour la page Blog et les « articles liés ».
À relancer après l'ajout d'un article : python3 scripts/vignettes.py
Sans vignette, la page affiche simplement la grande image."""
import glob, json, os
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out = os.path.join(root, 'static/images/vignettes'); os.makedirs(out, exist_ok=True)
for f in glob.glob(root + '/content/blog*/*.json'):
    cover = json.load(open(f, encoding='utf-8')).get('cover') or ''
    src = os.path.join(root, 'static' + cover)
    if not cover.startswith('/images/') or not os.path.exists(src): continue
    dst = os.path.join(out, cover[len('/images/'):].rsplit('.', 1)[0].replace('/', '_') + '.webp')
    if os.path.exists(dst): continue
    im = Image.open(src).convert('RGB'); w, h = im.size
    if h > w * .75:  # portrait : on garde le centre
        nh = int(w * .75); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)); h = nh
    im.resize((640, round(h * 640 / w)), Image.LANCZOS).save(dst, quality=70, method=6)
