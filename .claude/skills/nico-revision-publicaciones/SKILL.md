---
name: nico-revision-publicaciones
description: Revisión de Nico tras cada publicación de una campaña de NAMU (u otro proyecto de JC) en Metricool. Úsala siempre que se programe una campaña o una publicación, para dejar puesta la revisión a los 5 minutos de la hora de salida, y cuando llegue ese aviso, para comprobar que ha salido todo en todas las redes y arreglar cualquier error en menos de 10 minutos.
---

# Nico revisa que la campaña ha salido (regla de JC, 10 dic 2026)

Responsable: **Nico**. Plazo: revisar a los **5 minutos** de la hora de salida; si hay un fallo,
dejarlo **arreglado en 10 minutos** como máximo desde la revisión.

## 1. Al programar cualquier publicación

Cada vez que se crea o se cambia una publicación en Metricool (marca NAMU 8693259, hora de España):

- Dejar puesto un aviso a la hora de salida **+5 minutos** (herramienta `send_later` de esta sesión;
  si la sesión no puede, una tarea programada). Un aviso por cada hora de salida distinta, no uno
  por red.
- El texto del aviso dice: qué campaña es, la hora, las redes y los id/uuid de Metricool.
- Antes de programar, usar ya los formatos que no fallan:
  - Imágenes siempre en **JPG** (TikTok rechaza PNG). Pasar a JPG con calidad 92, guardar copia en
    Drive y usar el enlace de Drive como imagen.
  - Instagram tiene que estar conectado en Metricool (mirar `getBrandSettings` → `instagramData`).
  - Pinterest: un pin es una sola imagen; necesita tablero.

## 2. Cuando llega el aviso (a los 5 minutos)

1. `getScheduledPosts` de esa franja (desde 15 min antes hasta 15 min después).
2. Para cada red, apuntar el estado:
   - `PUBLISHED` con enlace → publicado según Metricool.
   - `ERROR` → leer `detailedStatus`, es el motivo.
   - Sigue `PENDING` pasados 5 minutos → tratarlo como fallo.
3. Comprobar fuera de Metricool, porque Metricool ha dado «publicado» sin serlo (Threads y
   Facebook, 10 dic 2026):
   - Mirar las estadísticas (`getAnalyticsDataByMetrics`) o las herramientas de vidIQ de cada red.
   - Si el Mac de JC está conectado a la sesión, abrir la red en su navegador y ver la publicación.
   - Si nada de esto sirve, decir «no lo puedo comprobar desde aquí» y pedir a JC que lo mire.
     Nunca decir «publicado» solo porque lo diga Metricool.

## 3. Si algo ha fallado: arreglarlo ya (máximo 10 minutos)

**Autorización general de JC (10 dic 2026):** con Metricool conectado, lo que haga falta para que
salga una publicación que JC ya aprobó se hace **automáticamente, sin pedirle permiso**, porque
puede estar durmiendo: reenviarla (mismo texto, misma imagen o vídeo), cambiarla de hora o pasarla
a otro formato. Orden de arreglos:

| Fallo | Arreglo |
|---|---|
| Formato de imagen (PNG, webp…) | Pasar a JPG, subir a Drive, crear la publicación de nuevo para dentro de 2–3 minutos |
| TikTok: «account type does not allow… PUBLIC_TO_EVERYONE» | La cuenta de TikTok está en privada: solo JC puede ponerla pública (Perfil → ☰ → Ajustes y privacidad → Privacidad → quitar «Cuenta privada»). Avisarle y reenviar en cuanto diga «ya» (visto el 10 dic 2026) |
| Red desconectada o token caducado | Mandar a JC el enlace de `getConnectionsUrl` para reconectar; en cuanto diga «ya», reenviar |
| Texto demasiado largo / dato que falta | Recortar o completar sin cambiar el mensaje, y reenviar |
| Sigue en «Pending» | Esperar 2 minutos más; si no cambia, crear de nuevo para dentro de 2–3 minutos |
| Metricool no puede | Otras vías: vidIQ (`vidiq_social_post_publish`, `vidiq_instagram_publish_reel`), Higgsfield (`tiktok_prepare_publish`), o el navegador en el Mac de JC |

Reglas al arreglar:
- **Antes de reenviar, volver a leer el programador** para no publicar dos veces lo mismo.
- No cambiar el contenido aprobado. Si para arreglarlo hay que cambiar el texto o la imagen
  (más allá del formato o de recortar), eso sí espera a JC.
- Dejar otro aviso a los 5 minutos del reenvío para comprobar el arreglo.

## 4. El Mac de JC

JC tiene el Mac siempre encendido. Si la sesión ya está conectada a su Mac, usarlo directamente
para mirar o arreglar, sin preguntar. Si no está conectada, pedir la conexión
(`list_computer_folders` y luego `request_computer_folder`): la app de Claude enseña a JC un aviso
que tiene que aceptar una vez; eso no lo puede saltar ningún agente. Mientras tanto, seguir con
otras vías.

## 5. Aviso a JC (el mismo día, corto)

```
Revisión de Nico · <campaña> · <día> <hora>
- Instagram: ✅ <enlace> / ❌ <motivo> → <qué he hecho>
- Facebook: …
- Threads: …
- TikTok: …
- Pinterest: …
Espera a JC: <solo si hace falta algo de él>
```

Terminar con el cierre de siempre: Preparado / Programado / Publicado / Espera a JC / Siguiente paso.
