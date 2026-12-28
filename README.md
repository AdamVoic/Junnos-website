# Junnos gyvūnų kirpykla — interneto svetainės demonstracija

Profesionali, šilto redakcinio stiliaus **Junnos gyvūnų kirpyklos** (Alytus) interneto svetainės demonstracija su interaktyvia 3D šuniuko ir kailio priežiūros vizualizacija, paslaugų katalogu, galerija, DUK ir prieinama registracijos SMS užklausos forma.

> **Svarbu prieš viešinimą:** Prieš oficialiai paleidžiant svetainę, savininkas turi patvirtinti kontaktinius duomenis, paslaugų katalogą bei aprašymus, kačių priežiūros teikimą, darbo laiką, tikslų adresą, pateiktą įvertinimą (4,8 / 5 iš 65 atsiliepimų — šaltinį ir aktualumą) bei pakeisti iliustracines nuotraukas tikromis salono nuotraukomis.

## Vietinis paleidimas

Reikalingas Node.js (rekomenduojama 20+ versija) ir npm.

```bash
npm install
npm run dev
```

Kiti naudingi scenarijai:

- `npm run build` — sugeneruoja statinį svetainės paketą į `dist/` aplanką (`dist/index.html`, `dist/assets` ir `dist/src/assets`).
- `npm run preview` — leidžia vietoje peržiūrėti sukompiliuotą versiją.
- `npm run lint` — patikrina TypeScript tipus (`tsc --noEmit`).

## Kur keisti verslo duomenis ir nuotraukas

Visi verslo kontaktai, paslaugų katalogas, kailio priežiūros aprašymai, galerijos sąrašas ir DUK sukelti viename faile:

```
src/data/businessData.ts
```

- **Nuotraukos:** Visos demonstracinės nuotraukos laikomos `src/assets/images/` aplanke ir duomenyse pažymėtos žyma `isIllustrative: true`. Jas galima pakeisti tikromis savininko nuotraukomis, atnaujinus kelius faile `src/data/businessData.ts`.
- **Logotipas:** Demonstracinis logotipo ženklas yra `public/favicon.svg` ir `src/components/BrandLogo.tsx`.

## Publikavimas per Cloudflare Workers

Projekto šaknyje jau yra paruoštas failas `wrangler.jsonc`:

```jsonc
{
  "name": "junna-gyvunu-kirpykla",
  "compatibility_date": "2025-01-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

### Cloudflare Builds nustatymai

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

> Į GitHub saugyklą nekelkite `node_modules/` ar `dist/` aplankų (jie įtraukti į `.gitignore`). Jei diegiate per komandinę eilutę, pirmiausia paleiskite `npm run build`, tada `npx wrangler deploy`.
