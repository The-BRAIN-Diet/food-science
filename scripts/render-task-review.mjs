import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';

const root = fileURLToPath(new URL('../', import.meta.url));
const preview = process.argv[2];
if (!preview) throw new Error('Pass the existing localhost preview output directory.');

const pages = new Map([
  ['PROJECT-CONTEXT.md', 'project-context'],
  ['project-knowledge/MASTER-TASK-REGISTER.md', 'master-task-register'],
  ['system/pm-review-execution-priorities.md', 'pm-review-execution-priorities'],
  ['system/pm-emergency-repair-exec.md', 'pm-emergency-repair-exec'],
]);
const titles = ['Project context', 'Master Task Register', 'Complete PM priorities', 'Emergency Repair EXEC'];
const nav = [...pages.values()].map((slug, i) => `<a href="/${slug}/">${titles[i]}</a>`).join(' · ');
const output = resolve(preview);

for (const [source, slug] of pages) {
  const markdown = await readFile(resolve(root, source), 'utf8');
  const linked = markdown.replace(/\]\(([^)]+)\)/g, (match, href) => {
    if (/^(?:[a-z]+:|#|\/)/i.test(href)) return match;
    const [file, fragment] = href.split('#');
    const path = resolve(root, dirname(source), file).slice(root.length);
    const anchor = fragment ? `#${fragment}` : '';
    if (path === 'system/database-reference-provenance.bib') return '](/pm-emergency-repair-exec/database-reference-provenance.bib)';
    if (pages.has(path)) return `](/${pages.get(path)}/${anchor})`;
    if (/^docs\/.+\.mdx?$/.test(path)) return `](/${path.replace(/\.mdx?$/, '')}/${anchor})`;
    return `](https://github.com/The-BRAIN-Diet/food-science/blob/main/${path}${anchor})`;
  });
  const directory = resolve(output, slug);
  await mkdir(directory, {recursive: true});
  const title = markdown.split('\n', 1)[0].replace(/^# /, '');
  const html = marked.parse(linked).replace(/<h([1-6])>(.*?)<\/h\1>/g, (_, depth, text) => {
    const id = text.replace(/<[^>]*>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  });
  await writeFile(resolve(directory, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<style>html{color-scheme:light dark}body{font:1rem/1.6 system-ui,sans-serif;max-width:70rem;margin:2rem auto;padding:0 1rem}main{overflow-wrap:anywhere}table{border-collapse:collapse}th,td{padding:.5rem .7rem;text-align:left;vertical-align:top;border:1px solid GrayText}h1,h2{line-height:1.2}nav{margin-bottom:1.4rem}</style>
<nav aria-label="Project review">${nav}</nav><main>${html}</main></html>\n`);
}

await writeFile(resolve(output, 'pm-emergency-repair-exec/database-reference-provenance.bib'),
  await readFile(resolve(root, 'system/database-reference-provenance.bib')));
