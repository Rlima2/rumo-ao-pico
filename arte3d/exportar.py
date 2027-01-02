# Converte os PNG dos renders em WebP para o site: exportar.py <pasta dos renders> <pasta arte/>
import sys, glob, os
from PIL import Image
de, para = sys.argv[1:3]
for f in glob.glob(de + '/*.png') + glob.glob(de + '/av/*.png'):
    n = os.path.basename(f)[:-4]; im = Image.open(f)
    if n[0] == 'b' and n[1].isdigit():
        x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox()
        assert x0 > 0 and y0 > 0 and x1 < im.width and y1 < im.height, n + ': boneco cortado na margem'
        im.save(f'{para}/bonecos/{n}.webp', quality=82, method=6)
    elif n.split('-')[0] in ('trio', 'bau', 'bandeira', 'gelo', 'nevoa', 'piramide'): im.save(f"{para}/{n.split('-')[0]}.webp", quality=84, method=6)
    else: im.convert('RGB').save(f'{para}/{n}.webp', quality=80, method=6)
