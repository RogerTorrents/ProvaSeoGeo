---
name: nova-pagina
description: Crea una pàgina de servei de VILAX a partir d'un pagina.md omplert. Fes-la servir quan l'usuari demani crear, muntar o actualitzar la pàgina d'un servei.
---

# Nova pàgina

## Abans de començar

Llegeix `context/1-projecte.md`, `context/2-textos.md`, `context/apartats/base.md`, `context/apartats/extres.md` i el `pagina.md` del servei. Com a exemple complet tens `context/pagines/seo-geo/pagina.md`.

Si no existeix el `pagina.md` del servei, copia `context/plantilla/pagina.md` a `context/pagines/<servei>/`, demana a l'usuari les dades que només ell sap i continua quan les tinguis.

## Passos

1. **Revisa el document.** Mira quins apartats tenen «Mostrar: sí» i què hi falta.
2. **Proposa els textos** marcats amb `[PENDENT]`, seguint `context/2-textos.md`. No toquis els que ja ha escrit l'usuari: si un és massa llarg i trenca el disseny, avisa'l.
3. **No proposis dades.** Xifres, clients, terminis, preus i compromisos es queden en `[PENDENT]` i es demanen a l'usuari.
4. **Ensenya el `pagina.md` completat** i espera que l'usuari l'aprovi.
5. **Munta la pàgina** seguint `context/3-astro.md`:
   - Crea `web/src/pages/serveis/<servei>.astro`. Com a model tens `seo-geo.astro`.
   - Posa-hi només els components dels apartats amb «Mostrar: sí», en l'ordre en què han de sortir.
   - Si no hi ha «Què inclou el servei», posa `senseEnllac` a `Portada`.
   - Les imatges van a `web/src/assets/`. Si en falta alguna, demana-la.
   - Executa `npm run build` dins de `web/`. Ha d'acabar sense errors.
6. **Passa la skill `revisar-pagina`** i corregeix el que surti.
7. **Explica el resultat** en poques línies: què has fet, què has proposat tu i què queda pendent.

## Tingues en compte

- Segueix l'ordre dels apartats base si l'usuari no en demana un altre. Els extres van on digui «Va després de».
- Un apartat amb «Mostrar: no» no deixa cap rastre: ni títol, ni espai, ni enllaç.
- Si cal una peça que no existeix, atura't i segueix `nou-component`.
