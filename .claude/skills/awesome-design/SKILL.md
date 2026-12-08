---
name: awesome-design
description: Library of 134 ready-made design systems (DESIGN.md files) analysed from real websites such as Apple, Airbnb, Stripe, Linear, Notion, Spotify and Tesla: colours, typography, spacing, components and layout. Use when building or restyling a page and you need a solid visual reference to follow, when the user says "make it look like <brand>", or to stop dithering over colours and fonts.
---

# Awesome Design (DESIGN.md library)

Source: https://github.com/VoltAgent/awesome-design-md (MIT, copied 8 Dec 2026).

Each folder in `design-md/<site>/` holds a `DESIGN.md`: a plain-text design system with
colour tokens, type scale, spacing, radii, shadows, components and layout rules taken from
that website.

## How to use it

1. List the options: `ls design-md/` (134 sites: apple, airbnb, stripe, linear.app, notion,
   spotify, tesla, vercel, figma, revolut, wise, uber, starbucks, nike...).
2. Pick one or two whose feel suits the project. For a travel or cruise app, good starting
   points are `airbnb`, `apple`, `wise`, `revolut`, `notion` and `linear.app`.
3. Read the whole `DESIGN.md` before writing any CSS.
4. Build with its tokens (colours, fonts, spacing, radii) as the single source of truth.
   Keep the project's own brand name, logo and texts: take the *design language*, never a
   brand's logo, name or trademarked assets.
5. If the project should keep a fixed look, copy the chosen file as `DESIGN.md` at the
   project root, adapted to the project's own colours.

Some folders hold only a `README.md` pointing to getdesign.md; if a folder has no
`DESIGN.md`, choose another.
