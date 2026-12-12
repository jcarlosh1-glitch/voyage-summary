#!/usr/bin/env python3
"""Añade puntitos de acuarela alrededor de las figuras (nunca encima).
Uso: python3 puntitos.py dibujo_fondo_blanco.png salida.png [cuantos=22] [semilla=11]
Colores: ocre, naranja, azul grisáceo y melocotón, los de la prueba aprobada el 11 dic 2026."""
import sys, random
import numpy as np
from PIL import Image
from scipy import ndimage as ni

src, dst = sys.argv[1], sys.argv[2]
n = int(sys.argv[3]) if len(sys.argv) > 3 else 22
random.seed(int(sys.argv[4]) if len(sys.argv) > 4 else 11)
a = np.array(Image.open(src).convert('RGB')).astype(float)
H, W, _ = a.shape
libre = a.min(2) > 240
cerca = ni.binary_dilation(~libre, iterations=int(W * 0.09)) & libre   # franja junto a las figuras
yy, xx = np.mgrid[0:H, 0:W]
cols = [(226, 160, 60), (236, 120, 40), (120, 140, 180), (240, 170, 120)]
ys, xs = np.where(cerca)
hechos = intentos = 0
while hechos < n and intentos < 4000:
    intentos += 1
    i = random.randrange(len(ys)); cx, cy = int(xs[i]), int(ys[i])
    r = random.choice([3, 3, 4, 4, 5, 6, 7, 8]) * W // 880
    if not libre[max(cy-r-4, 0):cy+r+4, max(cx-r-4, 0):cx+r+4].all():
        continue
    e = 1 + 0.25 * random.random()
    d = np.hypot((xx - cx) / e, yy - cy) / r
    m = np.clip((1 - d) * r / 1.5, 0, 1) * (0.6 + 0.4 * np.clip(d, 0, 1) ** 2) * (0.5 + 0.3 * random.random())
    c = random.choice(cols)
    for k in range(3):
        a[..., k] = a[..., k] * (1 - m) + c[k] * m
    libre[max(cy-4*r, 0):cy+4*r, max(cx-4*r, 0):cx+4*r] = False   # que no se amontonen
    hechos += 1
Image.fromarray(a.clip(0, 255).astype('uint8')).save(dst)
print(f'{hechos} puntitos -> {dst}')
