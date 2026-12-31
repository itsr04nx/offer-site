import { readFileSync, existsSync, readdirSync } from 'node:fs';
const sourceOnly = process.argv.includes('--source');
const files = sourceOnly
  ? ['src/pages/index.astro','src/components/Packages.astro','src/components/Hero.astro','src/layouts/Layout.astro']
  : ['dist/index.html'];
let html = files.map(f=>{ if(!existsSync(f)) throw new Error(`missing ${f}`); return readFileSync(f,'utf8'); }).join('\n');
const required = ['Your company, on','free-tier infrastructure','₹24,999','₹99,999','₹49,999','rohan@rohan.run.place','Pilot packages, fixed price'];
for (const text of required) if (!html.includes(text)) throw new Error(`missing content: ${text}`);
if (html.includes('—')) throw new Error('em dash found, site rule violated');
if (!sourceOnly) { const assets = readdirSync('dist/_astro').map(f=>readFileSync('dist/_astro/'+f,'utf8')).join(''); if (!assets.includes('ingest.de.sentry.io')) throw new Error('Sentry DSN missing from build'); }
console.log('content tests passed');
