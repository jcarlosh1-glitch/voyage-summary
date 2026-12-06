# Instrucciones para Claude en este repositorio

## Herramientas que hay que usar cuando hagan falta

Lista sacada del vídeo "5 MCP servers every Claude Code user needs right now" (InsiderForce,
https://youtube.com/shorts/aX7QAfld7hs). Para cada una, qué usar en estas sesiones en la nube:

1. **Búsqueda en internet en tiempo real** (en el vídeo: Perplexity MCP).
   Usar la búsqueda web (WebSearch) para datos actuales: precios, puertos, normas, novedades.
   No responder de memoria cuando el dato puede haber cambiado.
2. **Controlar un navegador** (en el vídeo: Playwright MCP).
   Playwright y Chromium ya están instalados en el contenedor. Usarlos para abrir la app,
   pulsar botones, rellenar formularios y hacer capturas antes de dar un cambio por bueno.
3. **Leer una página web entera y limpia** (en el vídeo: Firecrawl MCP).
   Usar el agente web-fetch con la URL y la pregunta. Si el sitio bloquea la lectura
   automática, decirlo y no inventar el contenido.
4. **Generar imágenes y vídeos** (en el vídeo: Higgsfield MCP).
   Higgsfield está conectado en esta cuenta. Usarlo cuando se pida una imagen o un vídeo,
   dando antes el coste estimado en créditos.
5. **Ver y manejar el Chrome del usuario** (en el vídeo: Chrome DevTools MCP).
   Equivalente: Claude in Chrome (skill chrome-browser). Solo funciona con el ordenador del
   usuario conectado a la sesión; pedir permiso antes de usarlo.

## Datos del proyecto

- Netlify publica solo la carpeta `public/` (ver `netlify.toml`); el resto del repositorio no se ve en la web.
  - `public/index.html`: LA app de verdad del usuario (portada + editor + hoja, versión 13 Nov 2026),
    un único archivo de unos 2,8 MB con letras, imágenes y librerías dentro. Se recuperó de la
    publicación de Netlify del 23 Nov 2026 (08:49 UTC). Es la versión buena: partir siempre de ella.
  - La versión antigua que había en GitHub antes (y los cambios del 24 Nov hechos sobre ella: mapa
    mundial, puertos UN/LOCODE, texto para WhatsApp) está en el historial de git, no publicada.
- Antes de sustituir algo publicado, mirar qué hay en la web y no perderlo.
- Se publica en Netlify, sitio `voyage-summary-jc`, dominio https://www.jccruisesummary.com.
- Cambios: rama de trabajo, solicitud de cambio (pull request) a `main`, y el usuario la
  aprueba. Netlify está conectado a GitHub y publica solo al aprobar; después comprobar que
  la web publicada coincide con `main`.
- El mapa usa la costa de Natural Earth (dominio público) y los puertos de UN/LOCODE más una
  lista de nombres añadidos a mano. Si el usuario da puertos que no salen, añadirlos ahí.
- Hablar con el usuario en español, sin tecnicismos.

## Instagram (skills /ig-*)

- En `.claude/skills/ig-*` están las 13 skills de instagram-agent-skill (Jake Schincariol, MIT).
  Guía en español: `instagram/README.md`.
- Hay varias cuentas. Donde las skills dicen `~/.claude/instagram/` (voice.md, swipe.md, plan.md,
  log.md), usar en su lugar `instagram/<cuenta>/` de este repositorio. Si no está claro para qué
  cuenta es el trabajo, preguntarlo. Si la cuenta no tiene carpeta, crearla desde `instagram/_plantilla/`.
- Nunca publicar, comentar, seguir ni mandar mensajes en Instagram por el usuario: solo escribir
  los textos para que él los publique.
