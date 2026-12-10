# Auditoría de seguridad con equipo de agentes (pedida por JC el 8 dic 2026)

Origen: vídeo https://youtube.com/shorts/tqlIyKwCOXk (Andrea Eskailet, 3 dic 2026).
Herramienta: `cloudflare/security-audit-skill` (GitHub, licencia MIT), copiada sin cambios
desde la versión `c1c8a8c`. El texto original en inglés está en `SKILL.md` y `README-original.md`.

## Qué enseña el vídeo

1. Primero se dibuja el **plano de la app**: cada puerta por donde puede entrar alguien
   (formularios, enlaces, zonas de administración, datos que llegan de fuera).
2. Luego salen los **cazadores**, cada uno a lo suyo: uno intenta entrar sin contraseña, otro
   busca datos de un cliente que acaban en manos de otro, otro intenta engañar al chatbot.
3. Cada fallo encontrado pasa a **un agente nuevo que no lo ha visto nunca**, cuyo único trabajo
   es tumbarlo. Así nadie se da la razón a sí mismo.
4. El informe separa en tres montones: **demostrado**, **falta comprobar** y **descartado**
   (explicando por qué).
5. **Pasarla más de una vez.** En las pruebas de Cloudflare una sola pasada encontró más o menos
   la mitad de los fallos.

## Cómo se usa en este repositorio

- Se pide: «haz una auditoría de seguridad de la app» (modo completo) o una pregunta concreta
  de seguridad (modo consulta, sin crear archivos).
- El informe se guarda **fuera** del repositorio (por defecto `~/security-audit-skill/<repo>/run-N`),
  para que no se publique en Netlify por error.
- Solo mira el código y pruebas locales con datos inventados. **Nunca** ataca la web publicada,
  cuentas reales ni datos de clientes.
- Se complementa con la «Lista de seguridad» de `CLAUDE.md`: primero la lista (repaso rápido),
  y antes de publicar una app nueva o un cambio grande, esta auditoría, dos pasadas como mínimo.
- En el informe a JC, en castellano y sin tecnicismos: qué está demostrado (con gravedad), qué
  falta comprobar y qué tiene que hacer él (por ejemplo, cambiar una clave), marcado «espera a JC».
