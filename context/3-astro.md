# Com es programa amb Astro

Normes bàsiques per quan es comenci la web. Documentació oficial: https://docs.astro.build.

## Com s'organitza

1. **Una sola plantilla per a tots els serveis.** Cada servei és un fitxer amb els seus textos.
2. **Textos i disseny, separats.** Cap component porta escrit el text d'un servei concret.
3. **Un component per a cada peça** de `components.md`.
4. **Els estils surten de `tokens.css`.**
5. **Poc JavaScript.** Només per al menú del mòbil i els passos de «Com treballem».

```
web/
├─ public/             favicon i robots.txt
└─ src/
   ├─ content/         els textos de cada servei
   ├─ assets/          imatges i logos
   ├─ styles/          tokens.css i estils generals
   ├─ components/      les peces
   ├─ layouts/         capçalera, peu i dades de SEO
   └─ pages/           la plantilla dels serveis
```

La IA passa els textos de `pagines/<servei>/pagina.md` a `src/content/`. Si un text canvia, primer es canvia a `pagina.md`.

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
- Adreça oficial de la pàgina (`canonical`), per evitar duplicats.
- Títol, descripció i imatge per quan es comparteix a xarxes (`Open Graph`).
- Dades estructurades (`JSON-LD`) de VILAX, del servei i de la ruta. Només amb informació que es vegi a la pàgina.

**A tota la web:**

- Idioma indicat (`lang="ca"`) i versions enllaçades entre elles (`hreflang`) quan n'hi hagi més d'un.
- Mapa de la web (`@astrojs/sitemap`) i `robots.txt`.
- Pàgina d'error 404.

**Per als assistents d'IA (GEO):** tot el text ha de ser a l'HTML, també el dels passos i les preguntes tancades. Cada resposta s'ha d'entendre sola.

## Velocitat

- Imatges optimitzades i només les variants de lletra que es fan servir.
- Res no es mou de lloc mentre la pàgina carrega.
- Objectiu: 90 o més a tots els apartats de Lighthouse, al mòbil.

## Accessibilitat

- Tot funciona amb el teclat i es veu on ets.
- Cada camp del formulari té el seu nom (`label`) i els errors s'expliquen amb text.
- Cada element fa servir l'etiqueta HTML que li toca: botó, enllaç, llista, taula.

## Abans de donar-la per bona

1. `npx astro check` i `npm run build` no donen errors.
2. S'ha mirat al mòbil (390 px), a la tauleta (768 px) i a l'ordinador (1440 px).
3. S'ha passat Lighthouse.
4. S'ha passat la skill `revisar-pagina`.
