import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const source = fileURLToPath(new URL('../docs/integrated-history.md', import.meta.url));
const target = fileURLToPath(new URL('../app/integrated-history/page.tsx', import.meta.url));
const md = readFileSync(source, 'utf8').replace(/\r\n/g, '\n');
const keys = ['KO', 'EN', 'JA', 'Evidence'];
const sections = Object.create(null);
const evidence = [];
let locale = null;
for (const line of md.split('\n')) {
  if (!line.trim()) continue;
  if (line.startsWith('# ') && locale === null && !/[<>]/.test(line)) continue;
  if (/^## (KO|EN|JA|Evidence)$/.test(line)) {
    locale = line.slice(3);
    if (sections[locale] || locale !== keys[Object.keys(sections).length]) throw new Error('Invalid section order or duplicate: ' + locale);
    sections[locale] = [];
    continue;
  }
  if (!locale || /[<>]/.test(line)) throw new Error('Unsupported Markdown line');
  if (locale === 'Evidence') {
    const match = /^- (E\d+): (https:\/\/github\.com\/hslcrb\/resejongnewpac-himedia\/(?:blob|commit)\/[a-f0-9]{40}(?:\/[A-Za-z0-9._/-]+)?) — (.+)$/.exec(line);
    if (!match || evidence.some(item => item.id === match[1]) || match[2].includes('/../')) throw new Error('Invalid evidence record');
    evidence.push({ id: match[1], url: match[2], label: match[3] });
    sections[locale].push(match[1]);
  } else {
    if (/^#/.test(line) && !/^### \S/.test(line)) throw new Error('Unsupported Markdown heading');
    sections[locale].push([line.startsWith('### ') ? 'h3' : 'p', line.replace(/^### /, '')]);
  }
}
for (const key of keys) if (!sections[key]?.length) throw new Error('Missing section: ' + key);
const signature = key => sections[key].map(([kind, value]) => {
  const ids = [...value.matchAll(/\[(E\d+)\]/g)].map(match => match[1]);
  if (ids.some(id => !evidence.some(item => item.id === id))) throw new Error('Unknown evidence ID');
  return [kind, ids];
});
const expected = JSON.stringify(signature('KO'));
for (const key of ['EN', 'JA']) if (JSON.stringify(signature(key)) !== expected) throw new Error('Locale structure or evidence mismatch: ' + key);
const serialize = data => JSON.stringify(data).replace(/</g, '\\u003c');
const data = Object.fromEntries(keys.slice(0, 3).map(key => [key, sections[key]]));
const tsx = `// Generated from docs/integrated-history.md; do not edit.
import { SystemText } from '../../components/SystemText';
import { SystemSurface } from '../../components/SystemSurface';
import { SystemLink } from '../../components/SystemPrimitives';
const sections = ${serialize(data)} as const;
const evidence = ${serialize(evidence)} as const;
const locales = [{key:'KO',lang:'ko',label:'한국어'},{key:'EN',lang:'en',label:'English'},{key:'JA',lang:'ja',label:'日本語'}] as const;
export default function IntegratedHistory() {
  return <article className="container page-content" aria-labelledby="history-title" style={{display:'grid',gap:'var(--space-6)',overflowWrap:'anywhere'}}>
    <SystemText as="h1" variant="title" id="history-title">통합 개발기</SystemText>
    <nav aria-label="개발기 언어 및 근거" style={{display:'flex',flexWrap:'wrap',gap:'var(--space-4)'}}>
      {locales.map(({key,lang,label}) => <SystemLink key={key} variant="quiet" href={'#history-'+lang} lang={lang}>{label}</SystemLink>)}
      <SystemLink variant="quiet" href="#history-evidence">근거 / Evidence</SystemLink>
    </nav>
    {locales.map(({key,lang,label}) => <SystemSurface key={key} as="section" id={'history-'+lang} lang={lang} aria-labelledby={'title-'+lang} tabIndex={-1} padding="lg">
      <SystemText as="h2" variant="heading" id={'title-'+lang}>{label}</SystemText>
      {sections[key].map(([kind,value],i) => kind === 'h3' ? <SystemText as="h3" variant="subheading" key={i}>{value}</SystemText> : <SystemText as="p" variant="body" key={i}>{value}</SystemText>)}
    </SystemSurface>)}
    <SystemSurface as="section" id="history-evidence" lang="en" aria-labelledby="evidence-title" tabIndex={-1} padding="lg">
      <SystemText as="h2" variant="heading" id="evidence-title">Evidence</SystemText>
      <ul>{evidence.map(item => <li key={item.id}><SystemLink variant="quiet" href={item.url}>{item.id}: {item.label}</SystemLink></li>)}</ul>
    </SystemSurface>
  </article>;
}
`;
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== tsx) throw new Error('Generated TSX is stale');
} else {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, tsx);
}
