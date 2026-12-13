# Lemo-Opuscar (copiada el 13 dic 2026)

Origen: github.com/lemomo-ai/lemo-opuscar (versión 439b98a). Ya no son 66 estilos: son 99,
en 15 familias (óleo, acuarela, ukiyo-e, pizarra, 3D, documental…). Galería:
https://lemomo-ai.github.io/lemo-opuscar/

Qué hace: Claude dirige y monta un vídeo corto hecho todo con código (sin pagar créditos de
Higgsfield ni vidIQ) en el estilo que se elija. Se pide así: «Haz un vídeo en estilo
Watercolor Brush sobre …».

Cómo funciona: esta carpeta solo trae la skill (instrucciones + `scripts/setup.sh`). Al usarla,
el script descarga la biblioteca de estilos en `~/lemo-opuscar` y luego instala lo necesario
(`setup.sh deps`, unos minutos).

Ojo:
- Pide ffmpeg 7 o más; el contenedor trae ffmpeg 6. Habrá que instalar uno más nuevo al usarla.
- Licencias: el código es MIT; los textos (SKILL.md y guías) son CC BY-NC 4.0, no comerciales.
  Los vídeos que hagamos con ella son nuestros, también para uso comercial, sin citar a nadie.
- No usar a Clawd (el personaje naranja de sus demos) ni copiar películas o marcas ajenas.
