// Tras `vite build`: renderiza <App/> a HTML y lo mete en dist/index.html para que buscadores y
// vistas previas vean el contenido sin ejecutar JS. El navegador lo sustituye al cargar (createRoot).
// ponytail: sin hidratación; si el parpadeo molestara, pasar main.jsx a hydrateRoot y hacer el HTML idéntico al cliente.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
const html = renderToString(createElement(App));
// Cada uso del stack apunta a una tecnología, un proyecto o sitio reales y tiene texto en los dos idiomas
const { uses, places, projects, stack } = await vite.ssrLoadModule('/src/data.js');
const techs = new Set(stack.flatMap(g => g.items.map(i => i.name)));
const names = new Set([...projects.map(p => p.title), ...Object.keys(places)]);
for (const [tech, list] of Object.entries(uses)) {
  const bad = !techs.has(tech) || list.some(([key, es, en]) => !names.has(key) || !es || !en);
  if (bad) throw new Error(`uses: entrada inválida en "${tech}"`);
}
await vite.close();

const file = 'dist/index.html';
const page = await readFile(file, 'utf8');
if (!page.includes('<div id="root"></div>')) throw new Error('prerender: no encuentro <div id="root"></div> en ' + file);
await writeFile(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
console.log(`prerender: ${(html.length / 1024).toFixed(1)} kB de HTML en ${file}`);
