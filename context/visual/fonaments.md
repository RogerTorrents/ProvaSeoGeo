# Fonaments visuals

Els valors són a `tokens.css`. Aquí s'explica quan es fa servir cadascun.

## Colors

| Variable | Color | Per a què |
|---|---|---|
| `--bg-base` | #FFFFFF | Fons de la pàgina |
| `--bg-subtle` | #F3F3F3 | Caixes i mòduls |
| `--bg-inverse` | #040404 | Franges destacades, botó sobre groc i peu |
| `--text-primary` | #181818 | Títols i text principal |
| `--text-secondary` | #5A5A5A | Text secundari |
| `--text-inverse` | #EAEAEA | Text sobre negre |
| `--text-inverse-secondary` | #B5B5B5 | Text secundari sobre negre |
| `--action-bg` | #FFE843 | Accions: botons, bloc groc i contacte |
| `--action-text` | #181818 | Text sobre groc |
| `--border-base` | #D7D7D7 | Línies de separació |
| `--border-strong` | #181818 | Línia que obre una llista o una taula |

Dues regles:

- **El groc vol dir acció.** Només va a botons, al bloc groc i a l'apartat de contacte. Mai com a decoració ni com a color de text sobre blanc.

- **El negre és un toc.** Va en franges petites i al peu. Mai com a fons de la portada ni d'un apartat sencer.

## Lletra

Geist, en tres variants: Regular (400) per a tot, SemiBold (600) per a les negretes i Italic només dins d'exemples.

| Variable | Mòbil | Escriptori | Interlínia | Espai entre lletres | Per a què |
|---|---|---|---|---|---|
| `--fs-title` | 44 px | 88 px | 1 | -0,045em | Títol de la pàgina (H1) |
| `--fs-h2` | 34 px | 52 px | 1,1 | -0,02em | Títol d'apartat |
| `--fs-h3` | 24 px | 32 px | 1,1 | -0,01em | Títol de caixa i xifres |
| `--fs-h4` | 19 px | 24 px | 1,32 | -0,02em | Descripció de portada, preguntes i files |
| `--fs-lg` | 17 px | 20 px | 1,5 | 0 | Text d'introducció |
| `--fs-body` | 16 px | 18 px | 1,5 | 0 | Text normal |
| `--fs-label` | 14 px | 16 px | 1,5 | -0,02em | Botons i menú, en majúscules |

## Espais

| Variable | Valor | Per a què |
|---|---|---|
| `--space-module` | 8 px | Entre mòduls d'una quadrícula |
| `--space-text` | 12 px | Entre un títol i el seu text |
| `--space-inner` | 16 px | Entre elements d'una mateixa peça |
| `--space-column` | 24 px | Entre columnes |
| `--space-card` | 32 px, 24 al mòbil | Marge interior d'una caixa |
| `--space-head` | de 32 a 48 px | Entre el títol d'un apartat i els mòduls |
| `--space-section` | de 68 a 104 px | Entre apartats |
| `--gutter` | de 24 a 64 px | Marge lateral de la pàgina |

## Composició

El contingut fa 1312 px d'ample dins d'un màxim de 1440. Tots els apartats, menys la portada, fan servir una d'aquestes dues composicions:

| Composició | Com és | Apartats |
|---|---|---|
| **Columna** | Títol a l'esquerra (420 px) i contingut a la dreta (868 px) | Senyals, comparador, preguntes, contacte |
| **Mosaic** | Títol a dalt, amb un text opcional a la dreta, i mòduls a sota a tota l'amplada | Què inclou, com treballem, cas d'èxit |

La portada va a part: text a l'esquerra (828 px) i visual a la dreta (460 px).

## Mòbil i tauleta

- **Fins a 1100 px:** la portada passa a una columna, els mòduls van de dos en dos, els passos s'apilen i el menú s'amaga.
- **Fins a 760 px:** tot en una columna i els botons a tota l'amplada.

## Detalls

- Cantonades rectes, sense ombres ni degradats.
- Icones de línia, de 24 px i amb traç d'1,5.
- El focus del teclat es veu amb una línia de 2 px.

