# Com es programa amb Astro

La web és a `web/`. Aquestes són les normes per programar-hi. Documentació oficial: https://docs.astro.build.

## Com s'organitza

1. **Una pàgina `.astro` per servei.** Posa els components en ordre i els passa els textos.
2. **Els components són els mateixos per a tots.** Si una peça només serveix per a una pàgina, el seu nom ho diu: `ExemplesSeoGeo`.
3. **Un component per a cada peça** de `components.md`.
4. **Els estils surten de `tokens.css`.**
5. **Poc JavaScript.** Només per als passos de «Com treballem», els botons que porten a un apartat i l'avís del formulari.

```
web/
├─ public/             icona de la pestanya
└─ src/
   ├─ assets/          imatges i logos
   ├─ styles/          estils generals
   ├─ components/
   │  ├─ apartats/     Portada, Senyals, QueInclou…
   │  ├─ estructura/   capçalera, peu i les composicions columna i mosaic
   │  └─ peces/        botó, enllaç, icona, camp…
   ├─ layouts/         l'HTML comú i el SEO
   └─ pages/serveis/   una pàgina per servei
```

`tokens.css` es queda a `context/visual/` i la web el llegeix des d'allà. Així només n'hi ha un.

La IA passa els textos de `context/pagines/<servei>/pagina.md` a `src/pages/serveis/<servei>.astro`. Si un text canvia, es canvia als dos llocs.

Els textos fixos, com «Com treballem», són dins del component. La negreta s'escriu amb `<strong>`.

## Responsive

- La pàgina es veu bé al mòbil, a la tauleta i a l'ordinador.
- No hi ha res tallat ni cal desplaçar-se cap als costats.
- Els botons són fàcils de tocar i el text es llegeix sense ampliar.

## Imatges

- Totes tenen **text alternatiu** que descriu què s'hi veu. Si només decoren, es deixa buit (`alt=""`).
- Es posen amb el component `<Image />` d'Astro, que les optimitza i en reserva l'espai.
- El nom del fitxer descriu la imatge: `escola-pilots-eas.jpg`, no `IMG_001.jpg`.
- La imatge de la portada es carrega de seguida. Les altres, quan s'hi arriba.
- Cap text important va dins d'una imatge.

## SEO

**A cada pàgina:**

- Títol i descripció propis, sense repetir els d'una altra pàgina.
- Un sol títol principal (H1). Els apartats són H2 i el que hi ha a dins, H3.
- Adreça curta i clara: `/serveis/seo-geo`.
- Enllaços que diuen on porten. Mai «clica aquí».
- Dades estructurades (`JSON-LD`) del servei i de VILAX. Només amb informació que es vegi a la pàgina.

**A tota la web:**

- Idioma indicat (`lang="ca"`) i versions enllaçades entre elles (`hreflang`) quan n'hi hagi més d'un.
- Pàgina d'error 404.

**Només si es publica**, perquè necessiten el domini final: adreça oficial de cada pàgina (`canonical`), mapa de la web, `robots.txt` i dades per compartir a xarxes (`Open Graph`).

## Velocitat

- Imatges optimitzades i només les variants de lletra que es fan servir.
- Res no es mou de lloc mentre la pàgina carrega.
- Objectiu: 90 o més a tots els apartats de Lighthouse, al mòbil.

## Accessibilitat

- Tot funciona amb el teclat i es veu on ets.
- Cada camp del formulari té el seu nom (`label`) i els errors s'expliquen amb text.
- Cada element fa servir l'etiqueta HTML que li toca: botó, enllaç, llista, taula.

## Abans de donar-la per bona

1. `npm run build` no dona errors.
2. S'ha mirat al mòbil (390 px), a la tauleta (768 px) i a l'ordinador (1440 px).
3. S'ha passat Lighthouse.
4. S'ha passat la skill `revisar-pagina`.
