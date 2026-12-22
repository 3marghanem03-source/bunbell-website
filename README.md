# BUNBELL — Ring the Flavor

<div dir="rtl">

موقع مطعم BUNBELL في عمّان: المنيو كامل مع الأسعار، سلة طلبات بتنبعت على واتساب، بوكس المشاركة، الموقع وأوقات الدوام.

</div>

![BUNBELL](public/og.jpg)

## Run it

Needs Node.js 22 or newer.

```sh
npm install
npm run dev      # local preview while editing
npm test
npm run build    # finished site in dist/
```

Upload the contents of `dist/` to any static host. To host in a subfolder, build with `BASE_PATH=/folder/`.

## Edit it

| What | Where |
|---|---|
| Menu items and prices | `src/data/menu.ts` |
| Phones, address, hours, Instagram, site address | `src/data/site.ts` |
| Weekend offer | `src/data/offers.ts` |
| Photos | `public/images/` (menu photos: `public/images/menu/<item id>.webp`) |

Built with React, TypeScript, Vite, Tailwind CSS and GSAP.
