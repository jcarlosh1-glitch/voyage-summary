#!/usr/bin/env python3
"""Medir y ajustar figuras de NAMU.
  python3 medir.py regla lamina.png            -> lamina_regla.png con líneas cada 20 px para leer
                                                  coronilla, barbilla y planta de cada figura
  python3 medir.py cabezas CORONILLA BARBILLA PLANTA   -> cuántas cabezas mide
  python3 medir.py ajustar lamina.png X0 X1 CORONILLA BARBILLA PLANTA CABEZAS salida.png
      estira o encoge el cuerpo por debajo de la barbilla, solo entre las columnas X0..X1,
      hasta que la figura mida CABEZAS (5.5 Namu, 6 Taro y Antón). La cabeza no se toca.
"""
import sys
from PIL import Image, ImageDraw

def regla(p):
    im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im)
    for y in range(0, im.height, 20):
        d.line((0, y, im.width, y), fill=(255, 0, 0) if y % 100 == 0 else (255, 170, 170))
        if y % 100 == 0:
            for x in range(0, im.width, 330): d.text((x + 2, y + 1), str(y), fill=(255, 0, 0))
    out = p.rsplit('.', 1)[0] + '_regla.png'; im.save(out); print(out)

def ajustar(p, x0, x1, cr, ch, so, n, out):
    im = Image.open(p).convert('RGB'); W, H = im.size
    col = im.crop((x0, 0, x1, H)); pad = 20
    cuerpo = col.crop((0, ch, x1 - x0, min(H, so + pad)))
    nuevo = int((n - 1) * (ch - cr))
    cuerpo = cuerpo.resize((x1 - x0, int(cuerpo.height * nuevo / (so - ch))), Image.LANCZOS)
    extra = max(0, ch + cuerpo.height - H)
    lienzo = Image.new('RGB', (W, H + extra), 'white'); lienzo.paste(im, (0, extra))
    lienzo.paste(Image.new('RGB', (x1 - x0, H + extra), 'white'), (x0, 0))
    base = so + extra                      # la planta se queda en el mismo suelo
    arriba = base - nuevo - ch             # desplazamiento de la cabeza
    lienzo.paste(col.crop((0, 0, x1 - x0, ch)), (x0, arriba))
    lienzo.paste(cuerpo, (x0, arriba + ch))
    lienzo.save(out); print(out, 'ahora mide', n, 'cabezas')

if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == 'regla': regla(a[1])
    elif a and a[0] == 'cabezas':
        cr, ch, so = map(float, a[1:4]); print(round((so - cr) / (ch - cr), 2), 'cabezas')
    elif a and a[0] == 'ajustar':
        ajustar(a[1], *map(int, a[2:7]), float(a[7]), a[8])
    else: print(__doc__)
