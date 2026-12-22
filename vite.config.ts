import { existsSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { site } from './src/data/site.ts';

const imagesDir = resolve(import.meta.dirname, 'public/images');
const VIRTUAL = 'virtual:supplied-images';

/**
 * Lists the files in public/images at build time. Dropping a photo there swaps it in for
 * the illustration with no code change, and missing photos never cause a 404 request.
 */
function suppliedImages(): Plugin {
  const list = () =>
    existsSync(imagesDir)
      ? readdirSync(imagesDir, { recursive: true, withFileTypes: true })
          .filter((f) => f.isFile() && /\.(avif|webp|png|jpe?g|svg)$/i.test(f.name))
          .map((f) => relative(imagesDir, join(f.parentPath, f.name)).replaceAll('\\', '/'))
      : [];
  return {
    name: 'supplied-images',
    resolveId: (id) => (id === VIRTUAL ? `\0${VIRTUAL}` : undefined),
    load: (id) => (id === `\0${VIRTUAL}` ? `export default ${JSON.stringify(list())}` : undefined),
    configureServer(server) {
      const refresh = (file: string) => {
        if (!resolve(file).startsWith(imagesDir)) return;
        const mod = server.moduleGraph.getModuleById(`\0${VIRTUAL}`);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh).on('unlink', refresh);
    },
  };
}

/** Title, social tags and Restaurant JSON-LD, all generated from src/data/site.ts. */
function siteHead(): Plugin {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    slogan: site.tagline,
    servesCuisine: 'Burgers',
    telephone: site.phones.map((p) => `+962${p.slice(1)}`),
    address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'عمّان', addressCountry: 'JO' },
    hasMap: site.mapUrl,
    sameAs: [site.instagram.url],
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: days[h.day], opens: h.open, closes: h.close,
    })),
    ...(site.url && { url: site.url, image: `${site.url}/og.jpg` }),
  };
  const meta = (key: string, value: string, attr = 'property') => ({ tag: 'meta', attrs: { [attr]: key, content: value }, injectTo: 'head' as const });
  return {
    name: 'site-head',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) => /(lalezar-arabic-400|plex-sans-arabic-arabic-400).*\.woff2$/.test(f));
        return [
          { tag: 'title', children: site.title, injectTo: 'head' },
          meta('description', site.description, 'name'),
          meta('og:type', 'restaurant'),
          meta('og:locale', 'ar_JO'),
          meta('og:site_name', site.name),
          meta('og:title', site.title),
          meta('og:description', site.description),
          meta('og:image', `${site.url}/og.jpg`),
          meta('og:image:width', '1200'),
          meta('og:image:height', '630'),
          ...(site.url ? [meta('og:url', site.url), { tag: 'link', attrs: { rel: 'canonical', href: site.url }, injectTo: 'head' as const }] : []),
          meta('twitter:card', 'summary_large_image', 'name'),
          ...fonts.map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `${base}${f}` }, injectTo: 'head-prepend' as const })),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(jsonLd), injectTo: 'head' },
        ];
      },
    },
  };
}

/** Folder the site is served from. Set BASE_PATH=/name/ when it is not at the root of its domain. */
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), suppliedImages(), siteHead()],
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
