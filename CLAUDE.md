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

## Herramientas de diseño (pedidas por JC el 8 dic 2026)

Sacadas del vídeo https://youtube.com/shorts/FNQ8WJa786M ("5 herramientas para que tus apps no
parezcan de 2006"). Copiadas de sus fuentes originales (licencias MIT / Apache) en
`.claude/skills/`, así que cualquier sesión de este repositorio las tiene:

1. **Taste Skill** (`design-taste-frontend`, de Leonxlnx/taste-skill): criterio estético para que
   la web se vea profesional y no "hecha por IA". Trae un comprobador que mira la página en un
   navegador real a varios tamaños. Necesita Node 22+ y Chromium (ya están).
2. **Guías de diseño web** (`web-design-guidelines`, de Vercel): revisa lo que ya está hecho contra
   las guías de interfaz de Vercel y da la lista de fallos con archivo y línea. Usarla antes de
   publicar un cambio visible.
3. **Awesome Design** (`awesome-design`, de VoltAgent/awesome-design-md): 134 sistemas de diseño
   (colores, letras, espacios, componentes) de webs reales como Apple, Airbnb o Stripe, para
   tener una referencia clara. Se toma el estilo, nunca el logo ni el nombre de otra marca.
4. **Image to Code** (`image-to-code`, de Leonxlnx/imagegen-skills): de una imagen de diseño
   (una captura que mande JC, o una generada) a una web que se le parezca lo más posible.
5. **Playwright CLI** (`playwright-cli`, de Microsoft): Claude abre el navegador, usa la web, hace
   capturas y comprueba lo que ha construido. Instalar en cada sesión nueva con
   `npm i -g @playwright/cli@latest`; usa el Chromium que ya trae el contenedor.

Orden de trabajo para cualquier cambio visual: referencia (Awesome Design o la imagen de JC) →
construir con Taste Skill / Image to Code → revisar con las guías de diseño web → abrir y mirar
con Playwright antes de darlo por bueno.

## Vídeo de personajes en 3D (pedido por JC el 10 dic 2026)

Del reel https://www.instagram.com/reel/Dgv9Ie9R4bU/. Skill `personaje-3d-a-video` en
`.claude/skills/`: dibujo del personaje → 3D → escenario y recorrido → estética → vídeo en
Higgsfield con `happy_wan` usando la vista previa 3D como guía. Es la norma para animar a
Rico, Namu y demás personajes cuando tengan que moverse por un sitio. Siempre con las reglas
de créditos de JC: precio antes, una prueba barata y máximo dos intentos por escena.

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

## Lista de seguridad (pedida por JC el 8 dic 2026)

Copiada del vídeo https://youtube.com/shorts/1FZ2aWNzYvQ. Repasarla antes de publicar cualquier
app nueva o cambio grande, y decir en el informe qué se ha encontrado y qué se ha arreglado.
Lo que no aplique a una app (por ejemplo, pagos en una app sin pagos) se dice y se salta.

1. Entrada: acceso con contraseña bien hecho; las zonas de administración, cerradas.
2. Claves: ninguna clave en el navegador ni en el código; van en las variables de Netlify.
   Revisar esas variables.
3. Datos: base de datos protegida y consultas con parámetros.
4. Conexión: siempre https.
5. Contraseñas: nunca guardadas tal cual.
6. Formularios: comprobados en el servidor; protección contra código colado en la página (XSS)
   y contra envíos desde otra web (CSRF).
7. Vigilancia: registrar la actividad sospechosa y poner límite de intentos y de peticiones.
8. Navegador: cabeceras de seguridad, acceso desde otras webs restringido (CORS), cookies de
   sesión seguras.
9. Recuperación: los enlaces para recuperar la contraseña caducan.
10. Archivos: limitar tipo y tamaño de lo que se sube.
11. Dinero: precios y pagos comprobados en el servidor.
12. Publicación: modo de pruebas apagado; sin archivos a la vista que no deban verse.
13. Piezas de terceros: actualizar las que tengan fallos y quitar las que no se usen.
14. Historial: buscar claves filtradas en git; si aparece alguna, anularla y cambiarla
     (eso lo hace JC, con su cuenta).
15. Al final: probar las protecciones y dar el informe.

### Auditoría a fondo con equipo de agentes (pedida por JC el 8 dic 2026)

Sacada del vídeo https://youtube.com/shorts/tqlIyKwCOXk. Skill `security-audit` (de
cloudflare/security-audit-skill, MIT) copiada en `.claude/skills/security-audit/`; resumen en
castellano en `LEEME-JC.md` de esa carpeta. Antes de publicar una app nueva o un cambio grande:

1. Plano de la app con cada puerta de entrada.
2. Cazadores, cada uno con un tipo de ataque (entrar sin contraseña, ver datos de otro cliente,
   engañar al chatbot…).
3. Cada fallo lo revisa un agente nuevo que intenta tumbarlo.
4. Informe en tres montones: demostrado, falta comprobar, descartado.
5. Pasarla al menos dos veces (una sola pasada encuentra más o menos la mitad).

Solo código y pruebas locales con datos inventados; nunca atacar la web publicada ni datos reales.
El informe se guarda fuera del repositorio para que Netlify no lo publique.

## Normas de JC para hablar y enseñar pruebas (11 dic 2026)

1. **Mensajes escuetos, una pregunta cada vez.** JC responde y se pasa a la siguiente.
   Nada de listas largas ni varias preguntas en el mismo mensaje.
2. **Prueba en PNG antes de aplicar nada.** En todos los proyectos (NAMU, Rico, CruiseStamp,
   CafeStamp…), cualquier diseño se le enseña primero como PNG. No se sube, programa ni cambia
   nada hasta que JC lo vea y diga que sí.
3. **Marketing: mirar el mercado antes de contestar.** Ante cualquier encargo de marketing, primero
   un repaso rápido de lo último que funciona online (mejores webs y cuentas del nicho, y sus
   tácticas). Después, ideas ordenadas por lo que más vende o más se ve, con la fuente. Si la idea
   de JC no es la que mejor funciona, decírselo.

## Dibujo de Namu (11 dic 2026)

Antes de generar o retocar cualquier imagen de NAMU, usar la skill `namu-dibujo-personaje`
(`.claude/skills/namu-dibujo-personaje/`) y pasar su lista final antes de enseñar la prueba.

## Control de vídeo de NAMU (pedido por JC el 12 dic 2026)

Antes de generar una imagen clave o una toma de vídeo de NAMU, y antes de enseñar cualquier
prueba, usar la skill `namu-control-video` (`.claude/skills/namu-control-video/`): hoja de
instrucciones numerada que nunca se borra, guion con herramienta por escena, tres revisiones con
comparación lado a lado (la tercera por otro agente) y tabla «pasa / falla» con cada prueba.
