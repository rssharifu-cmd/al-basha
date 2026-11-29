# Al Basha Restaurant — Muruj Al Amir, Tabuk

Bilingual Arabic (default RTL) and English (LTR) restaurant website for **Al Basha Restaurant — Muruj Al Amir branch** (`Al Bazaei Street, Tabuk 47311, Saudi Arabia`).

## Local Development & Build

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Typecheck
npm run lint

# Create production build in dist/
npm run build
```

No API keys or paid third-party services are required to run the site.

## Project Structure

- `src/data/branches.ts` — Branch configuration (`ACTIVE_BRANCH_ID = 'muruj-al-amir'`). Designed so future Tabuk branches can be added cleanly while displaying only Muruj Al Amir in this release.
- `src/data/menu.ts` — Central typed dataset for all 10 categories and 62 dishes (`MENU_CATEGORIES`, `MENU_ITEMS`) with bilingual Arabic/English titles, local WebP image paths, source URLs, availability flags, and delivery reference prices in SAR.
- `src/data/gallery.ts` — Authentic Muruj Al Amir branch gallery (`BRANCH_GALLERY_PHOTOS`) covering 14 interior, food, and beverage photos.
- `src/data/i18n.ts` — Complete Arabic (`ar`) and English (`en`) UI translations, including headings, navigation, buttons, modals, accessibility labels, and meta tags.
- `src/data/assetManifest.json` — Local asset manifest tracking all 78 downloaded and WebP-optimized brand, gallery, and menu image files along with their original source URLs.
- `public/assets/` — Local WebP images organized under `brand/`, `gallery/`, and `menu/`.

## Owner Review & Preview Pricing

- Public view omits unconfirmed dine-in prices by default.
- Reference delivery prices (SAR) can be previewed internally using the **Owner Reference Pricing** toggle in the Menu section or by opening the app with `?demo=1` in the URL.
- A pre-launch **Owner Review Checklist** is included in the Location & Contact section for confirming dine-in prices, Friday hours (`13:15 – 01:00`), official high-resolution logo, storefront photo, and official social/delivery links before public launch.
