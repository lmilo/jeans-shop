# Indigo Atelier — landing de tienda de jeans

Landing de una boutique ficticia de denim en Medellín, hecha como **caso de diseño**: hero editorial, galería asimétrica de estilos, proceso de compra y ubicación, con conversión dirigida a WhatsApp. Marca, teléfono, dirección e imágenes son de ejemplo.

![Captura de la landing](docs/captura.webp)

## Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · lucide-react · Vitest + Testing Library · GitHub Actions.

## Uso

```bash
npm install
npm run dev      # http://localhost:5183
npm run lint
npm test
npm run build
```

## Decisiones de diseño

- **Editorial y sobrio:** serif Prata en mayúsculas con tracking amplio frente a Inter para el cuerpo; paleta crema, negro e índigo (`_branding/TOKENS.md`).
- **Galería asimétrica:** rejilla de 3 columnas en escritorio que colapsa a una columna en móvil (probado a 375 px, sin desbordes).
- **Un solo CTA:** todos los botones de WhatsApp salen de `buildWhatsAppLink()` (`src/constants/links.ts`), con el mensaje codificado y cubierto por tests.
- **Imágenes propias:** generadas con IA y servidas en WebP desde `public/img/` (ver `public/CREDITOS.md`), sin hotlinks.
- **Accesibilidad básica:** `alt` en todas las imágenes, `lang="es"`, `rel="noopener noreferrer"` en enlaces externos y texto secundario con contraste AA.

## Rendimiento

Build de producción: JS 213 kB (67 kB gzip), CSS 31 kB (6 kB gzip). Imágenes WebP de 14 a 132 kB. No se ha medido Lighthouse todavía; no hay demo desplegada.

## Licencia

MIT. Ver [LICENSE](LICENSE).

<details>
<summary>English summary</summary>

A landing page for a fictional denim boutique in Medellín, built as a design case study: editorial hero, asymmetric style gallery, a three-step buying flow and a location section, with all calls to action routed to WhatsApp. Brand, phone number, address and images are placeholders (images are AI-generated, see `public/CREDITOS.md`).

**Stack:** React 19, TypeScript, Vite 7, Tailwind CSS 4, Vitest + Testing Library, GitHub Actions (lint, test, build).

**Run:** `npm install && npm run dev` (port 5183).

**Notes:** no live demo is deployed and Lighthouse has not been measured yet. Production build is 67 kB gzip JS and 6 kB gzip CSS.

</details>
