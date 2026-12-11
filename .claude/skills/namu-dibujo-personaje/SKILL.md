---
name: namu-dibujo-personaje
description: Biblia de personajes de NAMU (Namu, Taro, Antón el profesor y Lula) con medidas, caras, ropa, paletas, estilo y láminas de referencia aprobadas por JC. Úsala SIEMPRE antes de generar, retocar o describir cualquier imagen o vídeo de NAMU (posts, reels, carruseles, fichas, portadas, escenas), en Higgsfield o donde sea, y pasa la lista final antes de enseñar la prueba.
---

# Personajes de NAMU: la referencia fija (aprobada por JC el 11 dic 2026)

Esto es lo que vale a partir de ahora. Nada de lo que hay aquí se cambia sin preguntar antes a JC
y enseñarle una prueba en PNG. JC además los dibuja a mano: lo generado tiene que parecerse a un
boceto suyo, no a un dibujo de ordenador.

Las láminas aprobadas están en `referencias/` (mirarlas antes de dibujar). El dosier completo para
imprimir es `entregas/NAMU_dosier_personajes.docx` (JC lo guarda en Drive; no está en git).

## 1. Medidas (no se tocan)

| Personaje | Altura | Notas |
|---|---|---|
| **Namu** | **5,5 cabezas** | Niño de 5–6 años. Mide el 77 % de Taro: su coronilla llega al hombro de Taro. |
| **Taro** | **6 cabezas** | Adulto alto y delgado, nunca gordo ni bajo. |
| **Antón** | **6 cabezas** | Igual de alto que Taro. |
| **Lula** | largo de la mano de Namu | Libélula. |

- «Cabeza» = de la coronilla a la barbilla (en Taro, hasta el final de la barba). Altura = de la
  coronilla a la planta del pie. Todos sobre la misma línea de suelo.
- Para que Namu mida 5,5 cabezas y a la vez el 77 % de Taro, la cabeza de Namu es el 84 % de la de Taro.
- **Medir CADA figura de pie de CADA lámina antes de enseñarla, también las de color.** Las IA
  fallan siempre: Namu sale de 4–5 cabezas (chibi) o de 6; Taro de 5 o de 6,6; Antón de 6,6.
  Herramienta: `python3 medir.py regla lamina.png`, leer coronilla/barbilla/planta,
  `medir.py cabezas …` y, si no da, `medir.py ajustar …` (estira o encoge solo el cuerpo; la cabeza
  no se toca). Enseñar la prueba con la regla numerada dibujada al lado.
- Referencia: `referencias/01_alturas_medidas.jpg`.

## 2. Cara (igual para todos)

- **Ojos SIEMPRE CERRADOS**, también para «curioso» o «sorprendido». Forma exacta, copiada del libro
  (`referencias/08_ojos_del_libro_ampliados.jpg` y `07_namu_expresiones_ojos.jpg`): cada ojo es una
  media luna corta y oscura, **arriba casi plana y con la panza suave hacia abajo**, más gruesa en el
  centro y con las puntas finas. **Prohibido** el arco de sonrisa de anime (forma de «n» o arcoíris),
  las pestañas, los brillos y los ojos abiertos. JC se quejó dos veces: ampliar los ojos y
  compararlos con el libro antes de enseñar nada.
- Cejas pequeñas y finas, nariz mínima («solo un pico»), sonrisa pequeña, colorete muy leve.
- Cara siempre tranquila o sonriente: sin ceños, lágrimas ni bocas muy abiertas. Las emociones
  difíciles las cuenta el texto. La expresión la dan la boca, las cejas y las manos.

## 3. Fichas

### Namu
- Niño monje calvo de 5–6 años. Cabeza algo estrecha, orejas pequeñas. Ni delgado ni gordito.
- Túnica naranja cruzada sobre un hombro hasta los tobillos, descalzo, bastón de madera.
- Invierno: gorro fino de punto pegado a la cabeza (sin pompón grande, que agranda la cabeza),
  chaqueta acolchada sencilla sobre la túnica, bufanda, mochila pequeña, sandalias con calcetín.
  Poco detalle. JC la quiere en blanco y negro (`09_namu_invierno.jpg`).
- **Modelo fijo: Higgsfield media `2e83b2d0-c94e-4187-8daf-7b07a269a52e`** (`03_namu_modelo_fijo.jpg`).
  JC: «no vuelvas a cambiar la forma ni la altura». Dibujo del libro: media
  `b9268817-812c-4418-acc4-dd33025649ef`.
- Láminas: paso a paso (04), poses a lápiz (05), cabeza en todas las vistas (06), expresiones (07).

### Taro, el maestro
- Adulto tranquilo de unos 50 años, alto y delgado. Calvo, barba gris corta.
- Kimono gris azulado **oscuro** con obi, descalzo; a veces bastón. Sin collar de cuentas.
- Referencia de JC: Higgsfield media `ccf37270-7bfe-444e-87fd-7f945453d3fc`. Lámina: `10_taro_poses_lapiz.jpg`.

### Antón, el profesor
- Profesor de escuela de 45–50 años, amable. «Antón» en castellano; «Anton» en inglés y catalán.
- Pelo castaño corto con gris en las sienes, bigote castaño, sin barba.
- Ropa normal: rebeca ocre de punto, camisa crema, pantalón gris azulado, zapatos marrones, libro
  bajo el brazo.
- Modelo: Higgsfield job `cb05b900-32f0-49fe-973d-9aafb67cf402` (sale de 6,6 cabezas: ajustar a 6).
  Láminas: `12_anton_color.jpg`, `13_anton_lapiz.jpg`.

### Lula
- **Libélula**, no pájaro: cabeza verde salvia con carita sonriente y antenas, alas crema
  transparentes, cola azul gris por segmentos. Del largo de la mano de Namu.
- Si Namu camina, Lula va con él. Referencia: `14_lula.jpg` y Higgsfield media
  `c80ebf20-5b10-442f-ae4b-ec847dcfc65e`.

## 4. Estilo: dibujo a lápiz con acuarela ligera (modelo aprobado el 11 dic 2026)

**Modelo a seguir en TODOS los dibujos y láminas: `referencias/15_estilo_lapiz_aprobado.jpg`**
(job `0688846c-69f5-4836-b295-f2ccb30dc3fb`). JC: «Este es lo que me gusta a mí, con lápiz. Así es
como quiero que sean los dibujos de Namu.» Pasarlo siempre como referencia de estilo.

- **Lápiz de grafito de verdad**, gris claro (nunca línea oscura ni negra): líneas sueltas y
  repetidas, doble línea en algunas zonas, líneas de construcción y **rayado dentro de la ropa**.
- **Acuarela siempre** (nunca color plano), ligera y limpia, **dentro del dibujo**. El lápiz manda.
- **Sin manchas grandes que se salgan del contorno.** Fuera de la figura, como mucho unos puntitos.
  JC rechazó la versión con manchas alrededor de los cuerpos («demasiadas manchas… unos puntitos sí»).
- Colores suaves y poco detalle. Nada de manga, anime, chibi, acabado liso ni «dibujo de IA».
- En el prompt: «real graphite pencil sketch, light grey loose lines, double outlines, hatching
  inside the clothes, light clean watercolour wash that stays inside the pencil outlines, no big
  stains or splashes outside the figures, only a few tiny paint dots, pure white paper background,
  hand made, not digital, not anime, not chibi», la altura en cabezas de cada personaje y la regla
  de los ojos. Pasar como referencia el modelo fijo de Namu y la lámina 15.
- Se genera sobre papel blanco y se monta sobre el fondo en modo «multiplicar», sin recortar:
  así no quedan halos ni manchas blancas detrás de los personajes.

## 5. Paleta (`referencias/02_paletas.jpg`; Procreate: `NAMU_paleta.swatches`)

- Namu: piel #FCE4B4, sombra #E4B484, mejilla #F6C2A6, túnica clara #FC9C54, túnica #EC6C12,
  túnica sombra #C0500C, bastón #A86B3C, lápiz #5A4A40.
- Taro: kimono #6D7382, sombra #565B69, obi #727580, piel #FBD2AA, mejillas #F7B27F, barba #BDB5AC.
- Antón: rebeca #D9B36A, camisa #F3E9D2, pantalón #9EA3AD, zapatos #8A6A55, pelo y bigote #8B6B55,
  piel #FBD9BC.
- Lula: cabeza #9DB38A, alas #F3ECD8, cola #5D9DAC, cola oscura #3F6F7C.
- Fondos: tronco #CCB484, tronco oscuro #845424, musgo #A8A45C, piedra #B8B2A6, pizarra #7E8590,
  madera #A86B3C, flor #EC6C12.

## 6. Fondo

1. Papel blanco con el objeto suelto (un árbol, piedras, banderas de oración…), o
2. Las láminas de mandala del libro: línea suave, solo sobre el papel, o
3. Papel de color con una aguada de acuarela **muy ligera** (crema, verde salvia, arena), más
   suave todavía en los bordes; puede llevar el mandala tenue en una esquina. JC: «no pongas tanta
   acuarela por los bordes, más ligerito».
- Prohibido: paisajes pintados enteros, montañas, cielos, aulas. Logo y mandalas nunca encima ni
  pegados a la cabeza de un personaje. Dejar sitio libre para el texto.

## 6 bis. Publicaciones para redes (modelo: `referencias/16_post_modelo_los_3_sonidos.jpg`)

- **Lo primero y más grande es el gancho**: una pregunta que nombra a quien va dirigido
  («¿Eres docente?»). Sin etiqueta que repita la misma palabra.
- Debajo, qué se lleva y cuánto dura («Prueba este juego con tu grupo. Solo dura 1 minuto»).
- El nombre de la pieza va abajo, pequeño. Al final, una llamada a la web
  («Más ejercicios en universonamu.com»); comprobar antes que esa página existe.
- Para docentes, vocabulario pedagógico («grupo», «escucha atenta», «volver a la calma»); nunca
  «cuando gritan» ni «clase movida».

## 7. Cómo se trabaja con JC

- Una prueba en PNG antes de aplicar nada; **una lámina cada vez**, y la siguiente solo con su sí.
- Si la prueba casi vale, se corrige solo el detalle que pide, sobre la misma imagen.
- Higgsfield: decir el precio antes, una prueba barata, máximo dos intentos por escena (salvo que JC
  diga otra cosa ese día).
- No repetir siempre a Namu meditando o de pie con el bastón: buscar poses nuevas.
- Se toma la técnica de las referencias que mande JC, nunca la obra ni el estilo de otro artista.

## 8. Lista antes de enseñar cualquier prueba

- [ ] He mirado `referencias/` y he pasado el modelo fijo y la lámina de estilo
- [ ] Cada figura de pie medida: Namu 5,5 · Taro 6 · Antón 6 · Namu al hombro de Taro
- [ ] Ojos ampliados y comparados con el libro: cerrados, panza hacia abajo, sin anime
- [ ] Se ven los trazos de lápiz y la doble línea; color suave; poco detalle
- [ ] Taro delgado y con el kimono oscuro; Namu ni delgado ni gordito
- [ ] Fondo blanco o mandala; sitio para el texto; logo lejos de la cabeza
- [ ] Lula si Namu camina
Si algo falla, no se envía: se corrige o se le dice a JC qué falla.

## 9. Para dibujar a mano (JC, iPad y papel)

**Procreate:** boceto «HB Pencil» al 30 %; línea «6B Pencil» 3–5 %, trazos repetidos y abiertos;
acuarela «Salamanca» o «Styx» al 40–60 % en capa Multiplicar debajo de la línea; gotas con
«Splatter». Capas: Guía (lámina al 20 %) → Boceto → Línea → Color → Sombra → Gotas.

**Acuarela de verdad:** piel amarillo de Nápoles + punta de siena tostada; túnica naranja pirrol o
cadmio (sombra + siena tostada); kimono de Taro gris de Payne + ultramar; Lula azul cerúleo + gris
de Payne; tronco ocre + sombra natural; musgo verde vejiga + ocre. Línea con lápiz 2B o rotulador
sepia 0,05 resistente al agua. Papel 300 g grano fino. Pinceles redondos n.º 8 y n.º 4, liner fino.
Proceso: boceto HB → línea 2B → primera mancha muy aguada sin llegar al borde → secar → sombras →
cara al final → gotas.

## 10. Lo que ya se rechazó (no usar de referencia)

Namu de 5 cabezas `437b1d19`; láminas `0fe1df43` (delgado) y `93e2b3ec` (gordo); Taro chibi
`6764f3f1`; color «de ordenador»: invierno `fa924218`, Taro `e3728104` y `a8a0d2d0`, Lula `f4dedcb3`;
expresiones con ojos de anime `8324e11b`.
