// Rebuilds the FAQPage JSON-LD in index.html from the visible FAQ, so the schema never drifts from the page.
// Run from the site folder after editing the FAQ: node tools/update-faq-schema.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const text = s => s.replace(/<(li|p)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const start = html.indexOf('id="faq"');
if (start < 0) throw new Error('FAQ section not found');
const section = html.slice(start, html.indexOf('</section>', start));
const faq = [...section.matchAll(/<details><summary>(.*?)<\/summary>(.*?)<\/details>/gs)].map(m => ({
  '@type': 'Question', name: text(m[1]), acceptedAnswer: { '@type': 'Answer', text: text(m[2]) },
}));
if (!faq.length) throw new Error('no FAQ items found');

const ldMatch = html.match(/(<script type="application\/ld\+json">\n)([\s\S]*?)(\n  <\/script>)/);
if (!ldMatch) throw new Error('JSON-LD block not found');
const ld = JSON.parse(ldMatch[2]);
const page = ld['@graph'].find(n => n['@type'] === 'FAQPage');
if (!page) throw new Error('FAQPage node not found');
page.mainEntity = faq;

const json = JSON.stringify(ld, null, 2).replace(/</g, '\\u003c');
writeFileSync(file, html.replace(ldMatch[0], ldMatch[1] + json + ldMatch[3]));
console.log(`FAQPage updated: ${faq.length} questions`);
