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

### Láminas aprobadas en el estilo fijo (JC, 11 dic 2026). Usarlas como referencia al generar
| Personaje | Lámina | Higgsfield job |
|---|---|---|
| Namu | `referencias/19_namu_lamina_aprobada.jpg` | `a475c917-d117-46a2-95bd-04ff27f414e4` |
| Antón | `referencias/20_anton_lamina_aprobada.jpg` | `06b3f952-20e8-4359-b9bf-24eab091d070` |
| Taro | `referencias/21_taro_lamina_aprobada.jpg` | `cc0efe54-290a-48f9-8b2b-559647892923` |
| Taro y Namu | `referencias/22_taro_y_namu_lamina_aprobada.jpg` | `a010aee0-aa5d-48b2-b5b6-1a5e73fc7d90` |

Pedir un personaje pasando su job de esta tabla más el modelo de estilo. Si la primera versión
sale con contorno limpio o rayas en la ropa (le pasó a Taro), corregir con «Redraw exactly the
second reference… The ONLY changes are the LINE and the WASH» antes de enseñarla.

## 3 bis. ESTILO VIGENTE desde el 12 dic 2026 (manda sobre la sección 4 donde choquen)

JC comparó las láminas del 11 dic con su Namu original (`referencias/25_namu_original_que_camina.jpg`,
Higgsfield media `2e83b2d0-c94e-4187-8daf-7b07a269a52e`) y dijo: «no se parecen», «es menos
cartoon, este es el original», «es más original así». Aprobó estas fichas (Taro y Antón con
«adelante», Namu con «me vale»):

| Personaje | Ficha | Higgsfield job |
|---|---|---|
| Namu | `referencias/26_namu_ficha_aprobada_12dic.jpg` | `335232bc-7f12-46af-afc5-6de95c0d7bb8` |
| Taro | `referencias/23_taro_ficha_aprobada_12dic.jpg` | `3e24d140-872b-448c-93d0-3ad86ffa310d` |
| Antón | `referencias/24_anton_ficha_aprobada_12dic.jpg` | `3b802724-fb38-48b7-8fc7-e56cfbf65d25` |

Las láminas de la tabla del 11 dic (19 a 22) quedan como versión anterior: no usarlas de modelo.
Las medidas no cambian (Namu 5,5 cabezas y 77 % de Taro; Taro y Antón 6 cabezas).

Qué es este estilo, con las palabras de JC:
- **Menos cartoon.** Cabeza pequeña y natural como la del Namu original; nada de cabezón redondo de
  bebé ni cara mofletuda. Piel tostada cálida, no pálida. **Sin coloretes redondos rosas** («sin
  manchas en la cara»); como mucho un tinte cálido muy leve. Ojos cerrados en media luna, como siempre.
- **Ropa a toquecitos de acuarela** en varios tonos del mismo color, pliegues solo con tonos más
  oscuros. «Sin destello blanco en la ropa, solo los bordes inacabados», «no quiero pinceladas,
  quiero manchas», «manchas, no líneas». Nada de rayas en diagonal ni parches geométricos.
- **Kimono de Taro gris pizarra oscuro**, liso, con faja plana del mismo color (sin nudo, sin
  marrón). Cara sencilla, sin arrugas. «Mantén su formato».
- **Líneas: «a lápiz suave».** Contorno y trazos en grafito gris claro, fino. Nunca tinta negra.
- **Algunas líneas sueltas de boceto** alrededor de hombros, mangas, costados y pies, y algún
  contorno repasado dos veces. Pocas. Ninguna sobre las cabezas calvas (parecen pelos).
- **Unas manchitas**: pocas salpicaduras de acuarela alrededor y aguada ocre en el suelo.
- Papel crema cálido. Que parezca hecho a mano, «no dibujo IA».

Cómo se genera: primera referencia = el personaje (job de la tabla o el Namu original); segunda =
una ficha aprobada de la tabla «solo para el acabado». Para corregir, «Redraw exactly this
reference… ONLY ONE CHANGE». Las referencias de otros artistas que manda JC: solo la técnica.

## 4. Estilo fijo (aprobado por JC el 11 dic 2026). LEER ENTERO ANTES DE DIBUJAR

JC: «A partir de ahora va a ser todo así, en este tono: los colores, los puntos, los trazos de
lápiz.» Y después, cuando una lámina volvió a salir mal: «Repite los mismos errores. Por eso tenéis
que crear un skill… una instrucción bastante concreta, matizando cada detalle y poniendo de ejemplo
la imagen.» Esta sección es esa instrucción. No se interpreta: se cumple punto por punto.

**Imágenes que hay que ABRIR Y MIRAR antes de generar nada** (con Read, no vale recordarlas):
- `referencias/15_estilo_lapiz_aprobado.jpg`: EL modelo. Todo dibujo nuevo tiene que parecer hecho
  por la misma mano, el mismo día.
- `referencias/17_bien_y_mal.jpg`: el modelo junto a las cinco versiones que JC rechazó.
- `referencias/18_linea_de_lapiz_bien_y_mal.jpg`: la línea de lápiz ampliada, bien y mal.
- `referencias/16_post_modelo_los_3_sonidos.jpg`: cómo queda montado en una publicación.

### 4.1 La línea de lápiz (lo que más veces ha fallado)
- Lápiz de grafito **gris claro y fino**. Nunca negro, nunca tinta, nunca trazo grueso.
- Cada contorno está dibujado **dos o tres veces**, con líneas que se cruzan y **no cierran** la
  forma. Tiene que haber huecos: sitios donde el contorno se interrumpe.
- **Líneas de construcción a la vista**: eje vertical de la cara, óvalo de la cabeza repasado,
  líneas rectas de encaje en brazos y piernas.
- **Rayado suelto dentro de la ropa** (pliegues y sombras), en trazos cortos.
- **Algunos trazos sueltos separados del contorno** (cabeza, hombro, bajo de la ropa, suelo).
- PROHIBIDO: una sola línea oscura y continua que rodea toda la figura. Si al entornar los ojos
  la figura parece un recortable o una pegatina, está mal (ejemplo en la lámina 18, derecha).
- Los ojos cerrados son un trazo fino de lápiz, no dos rayas negras gruesas.

### 4.2 La acuarela
- **Aguada, pintada en húmedo.** Dentro de CADA prenda el color pasa de una zona oscura (pigmento
  acumulado en sombras y pliegues) a una zona clara y diluida, con transición blanda.
- **Fuerza media.** Ni pálido (lámina 17, «color liso») ni saturado (lámina 17, «demasiado fuerte»).
  Prueba rápida: al lado del modelo, el naranja de la túnica y el ocre de la rebeca se ven igual.
- La prenda está **toda pintada**: sin rayas blancas, sin brillos blancos, sin pinceladas en diagonal.
- En **dos o tres sitios** el color se corre un poco fuera de la línea. No más.
- PROHIBIDO: manchas grandes que salen del cuerpo y lo rodean; color plano y limpio; textura densa
  de motitas como papel de lija; rebajar o subir el color a mano después de generar.

### 4.3 Los puntitos
- Unos **16 a 22**, de 3 a 8 píxeles de radio (en un dibujo de 880 de ancho), en ocre, naranja, azul
  grisáceo y melocotón. Cerca de las figuras, nunca encima, nunca amontonados.
- Se ponen SIEMPRE con `python3 puntitos.py dibujo.png salida.png` para que salgan iguales.

### 4.4 Cómo se genera (siempre igual)
1. Abrir y mirar las cuatro imágenes de arriba.
2. Generar en Higgsfield (`gpt_image_2_6`) pasando SIEMPRE como referencia de estilo el job
   `6e20a1c7-f89a-4025-84eb-f7c10cff3988` (el modelo) y, además, la ficha del personaje.
3. Prompt: copiar este bloque entero y añadir solo personaje, postura, altura en cabezas y ojos:
   «real loose graphite pencil sketch: very light soft grey pencil, thin, sketchy, broken and
   searching lines drawn several times, double and triple overlapping strokes that do not close
   the shape, visible construction lines on head and body, loose hatching inside the clothes, a
   few stray pencil strokes floating slightly away from the contour; NOT a clean continuous dark
   outline, no black line, no inked contour, no sticker or cut-out look. Watercolour painted
   wet-on-wet by hand with a soft round brush: inside each garment the wash flows from a darker
   pooled area of pigment to a much lighter diluted area, soft bleeding transitions, gentle
   blooms, a second darker glaze in shadows and folds; medium strength colour, clearly coloured
   but soft, not saturated, not pale; in two or three places the wash softly bleeds a little past
   the pencil line; no dense speckled texture, no diagonal brush stripes, no hard white streaks,
   no big stains around the figures. Pure white paper background, hand made, children's picture
   book, not digital, not anime.»
4. Medir con `medir.py` y ajustar alturas (sección 1).
5. `puntitos.py`.
6. **Control obligatorio:** `python3 comparar.py dibujo.png comparacion.png` y MIRAR la comparación
   (entera y ampliada). Repasar 4.1, 4.2 y 4.3 punto por punto contra lo que se ve. Si falla uno
   solo, NO se le enseña a JC: se corrige sobre el mismo dibujo (pasándolo como segunda referencia
   y diciendo «the ONLY change is…») y se vuelve a comparar.
7. Montar sobre el fondo en modo «multiplicar», sin recortar (así no quedan halos blancos).

### 4.5 Errores ya cometidos (cada uno costó una prueba rechazada)
| Qué salió | Qué dijo JC | Cómo se evita |
|---|---|---|
| Manchas grandes alrededor de los cuerpos | «Demasiadas manchas… unos puntitos sí» | 4.2 y 4.3 |
| Color liso dentro de la ropa | «No veo diferentes colores en la ropa» | 4.2, de oscuro a claro |
| Rayas y brillos blancos | «No trazos blancos… manchas de acuarela» | 4.2, prenda toda pintada |
| Color rebajado a mano | «Están muy pálidos los colores» | no tocar el color después |
| Color saturado tipo libro | «Demasiado fuerte» | 4.2, fuerza media |
| Contorno limpio y cerrado | «Repite los mismos errores… trazos que se vean sueltos» | 4.1 y control del paso 6 |
| Namu más bajo junto a Antón | «El profesor tiene que ser tan alto como Taro» | sección 1, medir siempre |

Y siempre: nada de manga, anime, chibi, acabado liso ni «dibujo de IA».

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

- [ ] He abierto y mirado las láminas 15, 17 y 18 ANTES de generar
- [ ] He pasado `comparar.py` y he mirado la comparación entera y ampliada
- [ ] Línea (4.1): gris clara, repetida, con huecos, construcción a la vista, trazos sueltos; NO
  contorno limpio y cerrado
- [ ] Acuarela (4.2): de oscuro a claro en cada prenda, fuerza media, sin blancos ni manchas fuera
- [ ] Puntitos (4.3) puestos con `puntitos.py`
- [ ] Antón mide lo mismo que Taro (6 cabezas) y Namu le llega al hombro (77 %)
- [ ] He mirado `referencias/` y he pasado el modelo fijo y la lámina de estilo
- [ ] Cada figura de pie medida: Namu 5,5 · Taro 6 · Antón 6 · Namu al hombro de Taro
- [ ] Ojos ampliados y comparados con el libro: cerrados, panza hacia abajo, sin anime
- [ ] Sin manchas grandes alrededor, sin rayas blancas, ni pálido ni fuerte; poco detalle
- [ ] Taro delgado y con el kimono oscuro; Namu ni delgado ni gordito
- [ ] Fondo blanco, mandala o aguada muy ligera; sitio para el texto; logo lejos de la cabeza
- [ ] Lula si Namu camina
Si algo falla, no se envía: se corrige o se le dice a JC qué falla.

## 8 bis. Antes de animar un vídeo (obligatorio, JC 12 dic 2026)

Viene de los fallos del reel «Todo empezó así» (`fallos-reel-12dic.md`). No se lanza ningún vídeo sin pasar
esto sobre CADA imagen de escena, puesta al lado de la anterior y del dibujo del libro:

- [ ] Namu es el del libro: se genera dando `referencias/25_namu_original_que_camina.jpg` como imagen de
      referencia («copiado fielmente, no rediseñar»), nunca descrito con palabras. JC, 12 dic: es un niño de
      7/8 años, alto y delgado, nariz muy corta, oreja pequeña.
- [ ] Namu y Taro miden lo mismo que en la escena anterior (medir en píxeles; ninguno encoge al sentarse).
- [ ] Taro con barba, más alto que Namu; nada tapa ni roza una cara.
- [ ] Nada aparece antes de que la pluma lo dibuje; la pluma no se levanta ni se para; una sola toma.
- [ ] Efectos (aire, respiración): mirar antes cómo son en el libro (está en el Drive de JC; el aire es el rizo
      blanco de acuarela de la pág. 18, pequeño, sin línea ni palabra: JC lo prefirió pequeño el 12 dic).
- [ ] La sombra del suelo coincide con lo que hay encima (no la de una pose anterior); sin hierba ni añadidos.
- [ ] Las imágenes cuestan 1 crédito cada una; el vídeo 2 por segundo. Decir el saldo real antes de lanzar.
- [ ] Enseñar a JC la tira de imágenes y esperar su sí antes del primer vídeo.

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
