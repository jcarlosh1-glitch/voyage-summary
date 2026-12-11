---
name: voces-personajes
description: Voces oficiales de los personajes de JC (Rico, la señora de CruiseStamp, Lula de NAMU y los que vengan), con su referencia guardada y con título. Úsala siempre que un personaje hable en un vídeo, antes de generar la escena, para que tenga la misma voz que en sus otros vídeos; y cada vez que aparezca un personaje nuevo con voz, para extraer su voz y guardarla aquí.
---

# Voces de los personajes

Norma de JC (11 dic 2026): «extrae la voz, ponle título y guárdala como referencia; haz lo mismo
con todos los personajes a partir de ahora y súbelos a skills». Motivo: la primera prueba de la
presentación de Rico salió con una voz distinta a la de sus otros vídeos.

## Voces guardadas

| Personaje | Voz en Higgsfield (voice_id, tipo element) | Referencia guardada en Higgsfield (media_id del audio) | Qué dice la referencia |
|---|---|---|---|
| **Rico** (CruiseStamp, Crew Tales) | «CruiseStamp El» · `6fa583be-b7bb-425a-8671-e006f151ed9e` | `a610ceac-a956-4398-b1ff-3fe040876213` «Rico_voz_referencia_CruiseStamp_El» (5 s) | «Easy, CruiseStamp, our guide to every port and you'll never be late back on board.» |
| Rico, sacada del vídeo de Alaska (sin música) | — | `79892bd0-92ba-41e0-baac-fe07f23ca5cf` «Rico_voz_Alaska_sin_musica» (9 s) | «Sea level, sir, same as yesterday and tomorrow.» / «That's the Alaska Effect.» |
| Rico, frase nueva con su voz | — | trabajo `fca9081e-5ad5-4ccb-a357-e0dab1b2d0a1` (4 s) · copia en `audios/Rico_voz_referencia_linea_Kumusta_crew.mp3` | «Kumusta, crew! I'm Rico, from Shorex.» |
| **Señora** (CruiseStamp) | «CruiseStamp Ella» · `a554be6c-4cf8-4833-8664-f342831dd7e7` | `adf3ac0f-4fa7-4668-8182-18c7cf99b3c6` «Senora_voz_referencia_CruiseStamp_Ella» (7 s) | «Six hours in a new port, where do we even start? CruiseStamp, your guide to every port.» |
| **Lula**, narradora de NAMU | «NAMU Lula narradora» · `04d8bd68-5d65-4edc-823a-6a2f12d4f7c8` | `50d4902a-540e-4cc8-bcaf-7406672b4c6a` «Lula_voz_referencia_NAMU_narradora» (15 s) | «Hola, soy Lula, la amiga de Namu. Respiramos con él…» |

Notas:
- En el vídeo de Alaska hablan dos personas. Se ha tomado como de Rico la que contesta
  («Sea level, sir…»). Lo ha decidido el texto, no el oído: Claude no oye. Si JC dice que no es él,
  se quita esa fila.
- Namu no habla en los vídeos (narra Lula). El maestro de Namu y los amigos de Rico (Marina, Dimi,
  Putu, Kofi, Lucas) aún no tienen voz guardada: se añaden aquí el día que hablen por primera vez.

## Cómo se usa al hacer un vídeo

1. Antes de generar una escena donde habla un personaje, mirar esta tabla.
2. Hacer la frase con su voz: `generate_audio`, modelo `seed_audio`, `voice_type: element` y su
   `voice_id` (unos 0,3 créditos por frase).
3. Generar la escena con esa frase como `audio_references` (con Happy Wan, 5 s a 720p, unos 10 créditos),
   más la imagen del personaje en `image_references`. Así la voz va hecha con la escena y no se
   arreglan bocas después (regla de JC).
4. Nunca dejar que el modelo de vídeo invente la voz (`generate_audio` sin referencia): sale otra voz.
5. JC escucha y decide. Claude no dice nunca que una voz «suena igual» o «está sincronizada».

## Cuando aparece un personaje nuevo con voz

1. Sacar su voz del primer vídeo aprobado: separar voz y música (`separate_stems` de Higgsfield),
   cortar solo sus frases y comprobar el texto con faster-whisper.
2. Ponerle título: `Personaje_voz_referencia_<origen>.mp3`.
3. Guardarla en Higgsfield (media_upload) y, si JC la aprueba, crear su voz (create_voice).
4. Añadir su fila a la tabla de arriba, con una copia del audio en `audios/` si se puede descargar.
5. Copia en Drive (carpeta del proyecto) y en el Mac, según la regla de copias de JC.

## Límites conocidos

- Las vistas previas y las subidas de Higgsfield viven en `d2ol7oe51mr4n9.cloudfront.net`, que la red de
  estas sesiones no deja descargar; por eso las referencias se guardan con su media_id en Higgsfield y
  solo hay copia local de lo que sale por `d8j0ntlcm91z4.cloudfront.net` (resultados de generaciones).
