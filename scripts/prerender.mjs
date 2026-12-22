// Writes the rendered page into dist/index.html, so content is readable before any script runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const { render } = await import(pathToFileURL(resolve(root, '.ssr/entry-server.js')).href);
const file = resolve(root, 'dist/index.html');
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Placeholder <!--app--> not found in dist/index.html');
// The stylesheet is small, so it goes inside the page and saves a blocking request.
const page = html
  .replace('<!--app-->', () => render())
  .replace(/<link rel="stylesheet"[^>]*href="[^"]*?(\/assets\/[^"]+\.css)"[^>]*>/, (_tag, href) => `<style>${readFileSync(resolve(root, `dist${href}`), 'utf8')}</style>`);
if (!page.includes('<style>')) throw new Error('Stylesheet link not found in dist/index.html');
writeFileSync(file, page);
rmSync(resolve(root, '.ssr'), { recursive: true });
console.log('Prerendered dist/index.html');
