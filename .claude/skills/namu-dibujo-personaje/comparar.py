#!/usr/bin/env python3
"""Pone un dibujo nuevo al lado del modelo aprobado para compararlos antes de enseñarlo.
Uso: python3 comparar.py dibujo_nuevo.png salida.png
Mirar la salida entera Y ampliada (cabeza y ropa). Si no parecen de la misma mano, no se envía."""
import sys, os
from PIL import Image
aqui = os.path.dirname(os.path.abspath(__file__))
m = Image.open(os.path.join(aqui, 'referencias', '15_estilo_lapiz_aprobado.jpg')).convert('RGB')
n = Image.open(sys.argv[1]).convert('RGB')
H = 1200
m = m.resize((int(m.width * H / m.height), H), Image.LANCZOS)
n = n.resize((int(n.width * H / n.height), H), Image.LANCZOS)
# ampliaciones x2 de la zona alta de cada uno (cabeza y hombros)
def zoom(im):
    w, h = im.size
    return im.crop((w // 4, 0, 3 * w // 4, h // 3)).resize((w, 2 * h // 3), Image.LANCZOS)
zm, zn = zoom(m), zoom(n)
c = Image.new('RGB', (m.width + n.width + 30, H + max(zm.height, zn.height) + 30), 'white')
c.paste(m, (0, 0)); c.paste(n, (m.width + 30, 0))
c.paste(zm, (0, H + 30)); c.paste(zn, (m.width + 30, H + 30))
c.save(sys.argv[2])
print('Izquierda: MODELO APROBADO. Derecha: DIBUJO NUEVO. Arriba enteros, abajo ampliados ->', sys.argv[2])
