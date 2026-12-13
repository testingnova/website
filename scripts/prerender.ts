import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const htmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

async function prerender() {
  const template = fs.readFileSync(htmlPath, 'utf-8');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml: string = render();

  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error(`Could not find ${marker} in ${htmlPath}`);
  }

  const finalHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(htmlPath, finalHtml, 'utf-8');
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${htmlPath} (${finalHtml.length} bytes)`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
