import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const source = fileURLToPath(new URL('../docs/integrated-history.md', import.meta.url));
const target = fileURLToPath(new URL('../app/integrated-history/page.tsx', import.meta.url));
const md = readFileSync(source, 'utf8').replace(/\r\n/g, '\n');
const sections = {};
let locale = null;
for (const line of md.split('\n')) {
  if (/^## (KO|EN|JA|Evidence)$/.test(line)) {
    locale = line.slice(3);
    if (sections[locale]) throw new Error('Duplicate section: ' + locale);
    sections[locale] = [];
  } else if (locale && line.trim()) {
    if (!/^(### |\- )?[^<>]+$/.test(line)) throw new Error('Unsupported Markdown line');
    sections[locale].push([line.startsWith('### ') ? 'h3' : 'p', line.replace(/^(### |\- )/, '')]);
  }
}
for (const key of ['KO','EN','JA','Evidence']) {
  if (!sections[key]?.length) throw new Error('Missing section: ' + key);
}
const data = JSON.stringify(sections).replace(/</g, '\\u003c');
const tsx = '// Generated from docs/integrated-history.md; do not edit.\n' +
  'const sections = ' + data + ' as const;\n' +
  'export default function IntegratedHistory() { return <main style={{maxWidth:"72rem",margin:"auto",padding:"2rem",lineHeight:1.7}}><h1>Integrated development history</h1>{(["KO","EN","JA","Evidence"] as const).map(locale => <section key={locale} lang={locale === "KO" ? "ko" : locale === "JA" ? "ja" : "en"}><h2>{locale}</h2>{sections[locale].map(([kind,value],i) => kind === "h3" ? <h3 key={i}>{value}</h3> : <p key={i}>{value}</p>)}</section>)}</main>; }\n';
if (process.argv.includes('--check')) {
  if (readFileSync(target,'utf8') !== tsx) throw new Error('Generated TSX is stale');
} else {
  mkdirSync(dirname(target), {recursive:true});
  writeFileSync(target, tsx);
}
