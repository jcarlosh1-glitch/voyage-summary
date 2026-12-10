---
name: personaje-3d-a-video
description: Convierte el dibujo de un personaje (Rico, Namu, Lula, el maestro u otro) en un modelo 3D, le monta un escenario y un recorrido, y con esa vista previa genera un vídeo con aspecto de videojuego o de película en Higgsfield con el modelo Happy Wan, que es más barato. Úsala cuando JC pida animar un personaje, hacerlo en 3D, un vídeo «tipo videojuego», o un vídeo donde el personaje tenga que seguir un camino concreto.
---

# Personaje dibujado → 3D → vídeo (flujo «videojuego»)

Origen: reel de Kata («Tu teacher de IA FAV»), https://www.instagram.com/reel/Dgv9Ie9R4bU/,
que JC pidió el 10 dic 2026 aprender y usar como norma. Se ha adaptado a las herramientas
de esta cuenta y a las reglas de JC.

## La idea del reel

1. Se sube el dibujo del personaje y se pide reconstruirlo en 3D con Blender.
2. Se construye el escenario y el recorrido que hará el personaje.
3. Se fija la estética: luz, materiales, colores. En el reel: luz cálida, caminos de piedra y vegetación.
4. Se pasa a Higgsfield la vista previa de Blender, que es un vídeo gris con el recorrido,
   junto con las imágenes de referencia, y se genera el vídeo con **Happy Wan**. Según el
   reel, Happy Wan es unas 2,5 veces más barato que Seedance 2.5. El vídeo sigue exactamente
   el recorrido, pero con el acabado final.

La clave: **el movimiento lo decide la vista previa 3D, no la suerte del generador.** Así el
personaje va por donde tiene que ir y no hay que repetir tomas.

## Cómo se hace aquí

En el contenedor no hay Blender instalado. Se usan las herramientas de Higgsfield que ya
están conectadas:

| Paso | Herramienta | Notas |
| --- | --- | --- |
| 1. Personaje en 3D | Higgsfield `generate_3d`, leyendo antes `get_preset_instructions` con `/photo-to-3d-model` | Se parte del dibujo aprobado del personaje (hoja de personaje), nunca de una descripción con palabras |
| 2. Escenario y recorrido | Higgsfield Scene Builder 3D (`scene_builder_3d_*`), que trabaja con Blender por dentro. Si hay dudas, `get_preset_instructions` con `/3d-jutsu` | Salida: vídeo de vista previa en gris (tipo `run_grey.mp4`) con el camino y la cámara |
| 3. Estética | Imágenes de referencia: paleta, luz, material (tipo `look.png`) | Para NAMU: boceto a lápiz y acuarela; para Rico: su diseño de siempre |
| 4. Vídeo final | Higgsfield `generate_video`, modelo `happy_wan` escrito a mano, con la vista previa en `video_references` y el personaje y el estilo en `image_references` | `happy_wan` acepta hasta 50 imágenes y 10 vídeos de referencia (45 s en total), de 2 a 45 s, 480p, 720p o 1080p |

Prompt de ejemplo del reel para el paso 4: «Here's my full asset pack. Use Higgsfield to
turn it into a game.» Aquí, escribirlo siempre diciendo qué debe respetar: el recorrido de la
vista previa, el diseño exacto del personaje de la hoja y la estética de las referencias.

## Reglas de JC que mandan sobre este flujo

1. **Precio antes de generar.** Pedir el presupuesto real de Higgsfield y decírselo a JC.
   Al generar, escribir el modelo `happy_wan` a mano, nunca la referencia del presupuesto, y
   comprobar después qué modelo se usó y cuánto se cobró de verdad.
2. **Primero una prueba barata:** una escena corta en 480p o 720p, enseñarla y esperar su
   «vale». Nunca varias a la vez.
3. **Máximo dos intentos por escena.** Al segundo fallo, se cambia el plano o la vista previa.
4. **Personajes con su dibujo de modelo**, nunca solo con texto. NAMU: cara tranquila o
   sonriente, estilo boceto. Rico: mismo diseño, chapa «RICO».
5. **Voces:** NAMU con la narradora encima, sin boca que se mueva. Si Rico habla, la voz se
   genera con la escena desde el principio. No se arreglan bocas después.
6. **Cierre fijo:** el sello que se estampa con su sonido. NAMU: lema + universonamu.com.
7. **Guion antes, en imagen PNG** escena por escena, y **consejos de mejora antes de publicar**.
8. **Revisar con sentido común** cada prueba antes de enseñarla, y copia en Drive de lo aprobado.
9. **Nada «hecho» sin prueba:** preparado / programado / publicado, con enlace o fecha.

## Cuándo no usarla

- Una escena fija o un plano sin recorrido: basta con imagen a vídeo normal, que es más barato.
- Si el personaje no tiene hoja de diseño aprobada por JC: primero la hoja.
