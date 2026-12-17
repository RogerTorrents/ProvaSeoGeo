---
name: nou-component
description: Dissenya i documenta un component o apartat nou per a les pàgines de VILAX. Fes-la servir quan calgui una peça que no existeix a context/visual/components.md, com un apartat extra nou.
---

# Nou component

Un component és una peça que es repeteix a les pàgines: les caixes de «Què inclou», els passos de «Com treballem» o la fitxa del cas d'èxit.

## Abans de començar

Llegeix `context/visual/fonaments.md`, `context/visual/components.md` i `context/visual/tokens.css`.

## Passos

1. **Comprova si cal.** Si un component existent serveix, o serveix amb un petit canvi, proposa-ho i atura't aquí.
2. **Defineix-lo en poques línies** i ensenya-ho a l'usuari:
   - Per a què serveix i quan es fa servir.
   - Quins camps té i els seus límits de text.
   - Si va en columna o en mosaic.
3. **Dissenya'l** amb els tokens i les regles de `fonaments.md`. Fes-lo a `web/src/components/`, aprofitant les peces i les composicions que ja hi ha.
4. **Prova'l** amb el text més curt, amb el més llarg i amb el mínim i el màxim d'elements.
5. **Espera l'aprovació** de l'usuari.
6. **Documenta'l:**
   - A `context/visual/components.md`, com és.
   - Si és un apartat, també a `context/apartats/extres.md` i a `context/plantilla/pagina.md`.

## Ha de complir

- Fa servir només colors, lletres i espais de `tokens.css`.
- Es llegeix bé al mòbil i es pot fer servir amb el teclat.
