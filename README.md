# VILAX, landing de SEO i GEO

Landing del servei de SEO i GEO de VILAX, feta amb [Astro](https://astro.build). Els components es poden reutilitzar per crear les pàgines d'altres serveis.

## Executar el projecte en local

**Requisits:** [Git](https://git-scm.com) i [Node.js](https://nodejs.org) 22.23.4 o superior. Es pot comprovar amb `node -v`.

```bash
git clone https://github.com/RogerTorrents/ProvaSeoGeo.git
cd ProvaSeoGeo/web
npm ci
npm run dev
```

Obre http://localhost:4321 al navegador. Per aturar-ho, prem `Ctrl + C`.

## Estructura

```
context/               normes de disseny i de textos, i guies per a la IA
web/                   el projecte Astro
└─ src/
   ├─ pages/serveis/   una pàgina per servei
   ├─ components/
   │  ├─ apartats/     els blocs: Portada, Senyals, QueInclou…
   │  ├─ estructura/   capçalera, peu i les dues composicions
   │  └─ peces/        botó, enllaç, icona, camp…
   ├─ layouts/         l'HTML comú i el SEO
   ├─ styles/          els estils generals
   └─ assets/          imatges i logos
```

## Límits de la prova

- **El formulari no envia dades** i ho avisa. Falta decidir on han d'arribar.
- **El menú, els idiomes i els textos legals** són només visuals.
- **Els logos i la foto** són còpies petites de la web de VILAX.
