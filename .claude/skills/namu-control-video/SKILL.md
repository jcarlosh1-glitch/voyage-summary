---
name: namu-control-video
description: Control de calidad obligatorio para cualquier vídeo de NAMU (reels, stories, TikTok, vídeos con la mano que dibuja, escenas animadas en Higgsfield). Úsala SIEMPRE antes de generar una imagen clave o una toma de vídeo de NAMU y antes de enseñar cualquier prueba a JC: hoja de instrucciones numerada, guion con herramienta por escena, tres revisiones con comparación lado a lado y tabla «pasa / falla». Va junto con `namu-dibujo-personaje`.
---

# Control de vídeo NAMU (pedido por JC el 12 dic 2026)

Por qué existe: el reel «Todo empezó así» (33 s) costó unas 8 horas y unas 33 correcciones de JC.
Más o menos la mitad eran instrucciones que JC ya había dado (altura de Taro 4 veces, trazo
seguido 4, árbol con pincel 3, respiración y nariz 3). La causa: cada prueba se revisaba solo
contra lo último que pedía JC, no contra todo lo dicho, y se generaba vídeo con imágenes que aún
tenían fallos. Palabras de JC: «No hay segundas revisiones por tu parte, tiene que haberlas y
terceras revisiones, comparaciones con una y otra imagen, detectar los fallos y seguir las pautas».

Regla madre: **ninguna prueba llega a JC sin haber pasado las tres revisiones, y ningún vídeo se
genera con una imagen clave que no esté aprobada por JC.**

## 0. Antes de empezar

1. Abrir `namu-dibujo-personaje` (medidas, caras, ropa, estilo boceto a lápiz con acuarela) y
   las notas de memoria de NAMU que toquen al vídeo (cierre, voz, portadas, créditos).
2. Crear la **hoja de instrucciones del vídeo** (punto 1) a partir de `plantilla-hoja.md`.
3. Seguir valiendo las normas de siempre: preguntar antes de hacer algo no pedido, una pregunta
   cada vez, prueba en PNG, coste en créditos antes de cada vídeo, máximo dos intentos por toma.

## 1. Hoja de instrucciones del vídeo

Un archivo por vídeo, fuera de `public/` (en el scratchpad de la sesión y copia en la carpeta de
Drive de la campaña). Es la única lista contra la que se revisa.

- Cada cosa que diga JC sobre el vídeo se apunta **en el momento**, numerada, con la hora y sus
  palabras. También lo que diga de pasada («y luego le doy color con el pincel»).
- **Nunca se borra una línea.** Si JC cambia de idea, se añade una línea nueva que dice a cuál
  sustituye.
- Empieza ya rellena con las normas fijas (punto 6): no hay que esperar a que JC las repita.
- Si la conversación se resume por falta de espacio, la hoja se vuelve a leer entera antes de
  seguir. Lo que no está en la hoja se da por perdido, así que se apunta todo.

## 2. Guion técnico, escena por escena

Antes de la primera imagen, una tabla (y su PNG para JC) con una fila por escena:

| Escena | Qué pasa | Qué mano y qué herramienta | Quién sale y dónde | Qué se dibuja o aparece, en orden | Qué NO puede verse | Segundos | Voz |
|---|---|---|---|---|---|---|---|

- **Herramienta**: pluma para la línea, pincel para el color. Si cambia de herramienta, la mano
  anterior sale del todo del encuadre antes de que entre la nueva, y vuelve después.
- **Orden**: nada puede verse antes de que la mano lo dibuje.
- Una acción por toma. Si una escena tiene dos acciones (dibujar y pintar), son dos tomas.
- Al final de cada toma, **un segundo quieto como mínimo**; en el cierre con la web, dos segundos
  con el texto ya entero y quieto.

JC aprueba el guion antes de gastar un crédito.

## 3. Las tres revisiones (todas, siempre, antes de enseñar)

Se hacen con las imágenes abiertas de verdad, no de memoria, y dejando el montaje de comparación
guardado (es la prueba de que se hizo).

**Primera · contra la hoja de instrucciones.** Línea por línea, todas, no solo la última. Cada
línea: pasa, falla o no aplica a esta escena.

**Segunda · contra el libro y la ficha del personaje.** Montaje lado a lado con la lámina
aprobada de `namu-dibujo-personaje/referencias/`. Medir alturas en cabezas con `medir.py`
(no a ojo) y mirar: cara, ojos, nariz, barba de Taro, ropa y tonos, trazo de lápiz suelto,
manchas de acuarela con zonas en blanco, nada de aspecto manga ni de dibujo de ordenador.

**Tercera · contra la imagen anterior aprobada, hecha por otro.** Montaje lado a lado con la
última imagen que JC aprobó: los personajes y el decorado en el mismo sitio y tamaño, y solo el
cambio pedido. Esta revisión la hace **un agente nuevo** al que se le dan las dos imágenes, la
hoja de instrucciones y la ficha, **sin mi opinión**, con el encargo de buscar fallos. Lo que
encuentre se arregla o se le cuenta a JC; no se descarta porque sí.

Si algo falla y tiene arreglo, se arregla **antes** de enseñar (cambiando solo ese detalle sobre
la misma imagen). Si no se puede arreglar, se enseña diciendo el fallo lo primero.

## 4. Revisión propia de cada toma de vídeo

No puedo ver el movimiento ni oír el sonido: se revisa por fotogramas y se le dice a JC.

1. Sacar una tira de **4 fotogramas por segundo** de la toma entera, más el primero y el último
   a tamaño completo.
2. Mirar en la tira, de principio a fin:
   - qué herramienta lleva la mano en cada momento y que sea la del guion;
   - que no haya dos manos ni una mano que debía haberse ido;
   - que el trazo sea seguido: la punta no se levanta ni se para;
   - que nada aparezca antes de que la punta pase por ahí, ni «de golpe» entre dos fotogramas;
   - que nada tape una cara, ni la mano ni un objeto;
   - que los personajes no cambien de tamaño, de cara ni de ropa (comparar primer y último
     fotograma con la imagen clave);
   - que no salgan cosas inventadas (pelo, líneas, sombras, letras raras);
   - que cualquier texto se lea bien y esté bien escrito;
   - que el último segundo esté quieto, con todo lo que tiene que verse ya entero.
3. Cortes: el último fotograma de una toma y el primero de la siguiente, lado a lado.
4. Montaje final: duración, volumen, que la voz no se pise con la música, y **el final**: el
   lema y la web tienen que quedar enteros y quietos dos segundos antes de que acabe el vídeo.
   Si la toma no da para eso, se alarga manteniendo el último fotograma (no cuesta créditos).

Las pasadas segunda y tercera del punto 3 valen también aquí con el último fotograma de la toma.

## 5. Cómo se le enseña a JC

Cada prueba va con su tabla corta, y los fallos van lo primero:

| Nº | Instrucción | Resultado | Dónde se ve |
|---|---|---|---|
| 7 | Árbol pintado con pincel | pasa | segundos 3–6 |
| 12 | Nada tapa una cara | **falla**: la mano pasa medio segundo por delante de Taro | segundo 4 |

- «Pasa» solo si lo he visto en la imagen o en la tira. Si no lo puedo comprobar (sonido,
  ritmo, fluidez), se pone «no lo puedo comprobar desde aquí».
- Si hay un fallo de Higgsfield que no se quita en dos intentos, se le dice con las opciones
  (dejarlo, otra toma con su coste, arreglarlo en el montaje).

## 6. Normas fijas que ya van en toda hoja (no esperar a que JC las repita)

Salen de las correcciones del reel del 12 dic 2026 y de las normas anteriores de JC.

1. Medidas y aspecto de los personajes: los de `namu-dibujo-personaje`. No se cambian sin
   preguntar. Taro siempre claramente más alto que Namu, con su barba.
2. Estilo: boceto a lápiz suave con acuarela, manchas de color y zonas en blanco. En los vídeos
   de la mano: recortes de papel sobre papel blanco (sin filtro beige), fondo real desenfocado.
3. La mano dibuja con **pluma** y da color con **pincel**. Nunca se pinta con la pluma.
4. Al cambiar de herramienta, la mano anterior desaparece del encuadre y vuelve después.
5. El trazo va seguido: no se levanta la pluma ni se para, y nada se añade solo.
6. Nada aparece antes de que la mano lo dibuje (el puente, los escalones, el color).
7. Todo el vídeo se ve como una sola toma: sin parones entre piezas.
8. La respiración es un rizo de aire pequeño y blanco al lado del personaje, como en el libro;
   no una línea que sale de la nariz, y nunca tapa la cara.
9. Nada tapa una cara. A nadie se le mueve la boca: habla la narradora (Lula) con su voz de
   referencia guardada.
10. La música la elige JC.
11. Cierre: el lema «Una respiración cada vez» y la llamada «Visita a Namu en universonamu.com»,
    escritos o levantados en el papel, **enteros y quietos dos segundos** antes del final.
    La narradora **dice también la web en voz alta** («Visita a Namu en universonamu.com») y el
    cierre dura lo que haga falta para que la frase quepa entera con la tira ya quieta.
12. Edad en los textos: «de 5 a 9 años».
13. Créditos: precio antes de cada vídeo, una prueba barata primero, máximo dos intentos por toma.
14. Antes de publicar: consejos de mejora, las tres portadas en estilo web, y copia en Drive
    en la carpeta de la campaña, numerada.

Cuando JC corrija algo que sirva para todos los vídeos, se añade aquí una línea nueva.

## 7. Orden de trabajo

1. Hoja de instrucciones y guion técnico → JC aprueba el guion.
2. Imagen clave de cada escena → tres revisiones → JC la aprueba. **Todas** las imágenes clave
   aprobadas antes del primer vídeo.
3. Una toma de prueba barata → revisión por fotogramas → JC la ve.
4. Resto de tomas, cada una encadenada con el último fotograma real de la anterior.
5. Montaje con voz y música → revisión del punto 4 → JC lo aprueba.
6. Portadas, copia en Drive, publicación y comprobación a los 5 minutos
   (`nico-revision-publicaciones`), con el cierre de «Preparado / Programado / Publicado /
   Espera a JC / Siguiente paso».
