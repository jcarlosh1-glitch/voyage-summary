# Instagram con Claude (las 13 skills)

Estas son las skills del vídeo "¿Claude ha matado a Instagram?": el paquete gratuito
**instagram-agent-skill** de Jake Schincariol (licencia MIT,
https://github.com/Jakeschincariol/instagram-agent-skill). Están copiadas en
`.claude/skills/` de este repositorio, así que funcionan en cualquier sesión de Claude Code
abierta sobre él.

**Ninguna publica nada.** Escriben los textos y tú los publicas a mano.

## Las 13 órdenes

| orden | para qué sirve |
| --- | --- |
| `/ig-reel` | Guion de un reel: 3 ganchos sacados de 26 fórmulas, puntuados, más el texto en pantalla y los tiempos. |
| `/ig-viral` | Mira las cuentas de tu nicho, encuentra los reels que funcionaron mucho más de lo normal y explica por qué. |
| `/ig-caption` | El texto de la publicación, enseñando lo que se lee antes del "más" (125 letras). Máximo 5 hashtags. |
| `/ig-carousel` | Carrusel: portada, texto de cada diapositiva e imágenes de 1080x1350. |
| `/ig-story` | Las historias del día y qué sticker usar en cada una. |
| `/ig-profile` | Nota del perfil sobre 100 y qué cambiar primero. |
| `/ig-plan` | La semana: qué subir, a qué hora y con qué 10 cuentas interactuar. |
| `/ig-human` | Quita lo que suena a texto de máquina (rayas largas, palabras de relleno, letras invisibles). |
| `/ig-comment` | Comentarios para publicaciones de otros. |
| `/ig-reply` | Respuestas a los comentarios de tus publicaciones. |
| `/ig-dm` | Mensajes privados: envío de la palabra clave, primer mensaje, propuesta de colaboración y 2 seguimientos. |
| `/ig-repurpose` | Convierte un vídeo largo, un podcast o un artículo en una semana de reels y carruseles. |
| `/ig-audit` | Repasa lo que ya has publicado y dice qué funciona y qué dejar de hacer. |

## Varias cuentas

El paquete original está pensado para una sola cuenta y guarda sus archivos en
`~/.claude/instagram/`. Aquí usamos **una carpeta por cuenta** dentro de `instagram/`, para
que no se pierda nada entre sesiones y no se mezclen las voces:

```
instagram/
  _plantilla/voice.md      la ficha en blanco
  <cuenta>/voice.md        quién eres, cómo hablas, qué vendes (rellenar primero)
  <cuenta>/swipe.md        lo que saca /ig-viral
  <cuenta>/plan.md         lo que saca /ig-plan
  <cuenta>/log.md          lo que ya se ha publicado
```

Para dar de alta una cuenta: copiar `_plantilla/` con el nombre de la cuenta (sin @) y
rellenar `voice.md`. Lo más fácil es pasarle a Claude tres reels o textos tuyos de esa cuenta
y decirle "escríbeme el voice.md de esta cuenta a partir de estos".

Al usar cualquier orden, di para qué cuenta es, por ejemplo: `/ig-reel para @micuenta: idea…`
