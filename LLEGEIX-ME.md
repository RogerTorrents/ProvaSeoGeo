# VILAX: context per crear pàgines de servei

Aquesta carpeta conté tot el que una IA necessita per crear pàgines de servei de VILAX amb la mateixa estètica. Encara no hi ha codi.

## Com es fa una pàgina nova

1. Copia `plantilla/pagina.md` dins de `pagines/<nom-del-servei>/`.
2. Omple-la: marca amb **sí** o **no** quins apartats vols i escriu-ne els textos.
3. Posa les imatges a `pagines/<nom-del-servei>/imatges/`.
4. Demana a la IA: «Crea la pàgina de `pagines/<nom-del-servei>`».
5. Revisa el resultat i demana els canvis que calguin.

## Què hi ha a cada lloc

| Carpeta o fitxer | Per a què serveix |
|---|---|
| `CLAUDE.md` | El primer que llegeix la IA: normes i on és cada cosa |
| `context/1-projecte.md` | Què fem, amb quins objectius i què demana la prova |
| `context/2-textos.md` | Format dels textos, textos fixos i dades de contacte |
| `context/visual/` | Colors, lletres, espais i components |
| `context/apartats/` | Els apartats que pot tenir una pàgina |
| `context/3-astro.md` | Com es programa: responsive, imatges, SEO i accessibilitat |
| `plantilla/pagina.md` | La plantilla que es copia i s'omple |
| `pagines/` | Una carpeta per servei. Ara només hi ha `seo-geo` |
| `referencia/` | Els logos de VILAX |
| `skills/` | Tres guies de feina per a la IA |

## Les tres skills

| Skill | Quan es fa servir |
|---|---|
| `nova-pagina` | Per crear una pàgina a partir de la plantilla omplerta |
| `nou-component` | Per afegir un apartat o una peça que encara no existeix |
| `revisar-pagina` | Per comprovar una pàgina abans de donar-la per bona |

No cal fer res per activar-les: `CLAUDE.md` indica a la IA quan ha de llegir cadascuna. Si fas servir Claude Code i vols cridar-les pel nom (`/nova-pagina`), copia la carpeta `skills` dins d'una carpeta `.claude`.

## Si vols canviar alguna cosa

| Vols canviar | Toca |
|---|---|
| Un color, una mida o un espai | `context/visual/tokens.css` i la taula de `fonaments.md` |
| Com és una peça | `context/visual/components.md` |
| Quins apartats existeixen o els seus límits | `context/apartats/` i `plantilla/pagina.md` |
| El text d'una pàgina | El `pagina.md` d'aquell servei |
