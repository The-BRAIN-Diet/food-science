import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createServer} from 'node:http';
import {inspectBuild} from './lib/food-release-inventory.mjs';

import {digest, validContract, viewports} from './lib/food-page-approval.mjs';

const [target, contractFile, output] = process.argv.slice(2);
if (!target || !contractFile || !output) throw Error('Usage: probe-food-page-acceptance.mjs BASE_URL CONTRACT_JSON OUTPUT_DIR');
const {candidateTree, contracts, buildDigest} = JSON.parse(await fs.readFile(contractFile, 'utf8'));
if (!/^[a-f0-9]{40,64}$/.test(candidateTree) || !contracts ||
    !Object.keys(contracts).length || Object.entries(contracts).some(([slug,contract]) =>
      !/^[a-z0-9-]+$/.test(slug) || !validContract(contract))) throw Error('FP-12: invalid or empty browser contract');
let server;
let base = target;
const mode = target.startsWith('artifact:') ? 'inspected-artifact' : 'diagnostic-url';
if (target.startsWith('artifact:')) {
  const directory = path.resolve(target.slice('artifact:'.length));
  assert.equal(inspectBuild(directory,candidateTree).digest,buildDigest,'Browser artifact hash differs from the reviewed build');
  server = createServer(async (req,res)=>{
    try {
      const route = decodeURIComponent(new URL(req.url,'http://fixture').pathname);
      assert(!route.split('/').includes('..'));
      const file = route.endsWith('/') ? route + 'index.html' : route;
      let resolved=file;
      let bytes;
      try { bytes=await fs.readFile(path.join(directory,resolved)); }
      catch (error) {
        if (error.code !== 'ENOENT' && error.code !== 'EISDIR') throw error;
        resolved=route.replace(/\/$/,'')+'.html';
        bytes=await fs.readFile(path.join(directory,resolved));
      }
      const type = {'.html':'text/html','.json':'application/json','.css':'text/css',
        '.js':'text/javascript','.mjs':'text/javascript','.svg':'image/svg+xml','.png':'image/png',
        '.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'}[path.extname(resolved)] ?? 'application/octet-stream';
      res.writeHead(200,{'content-type':type});
      res.end(bytes);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base='http://127.0.0.1:'+server.address().port;
}
const {chromium} = await import(process.env.FOOD_ACCEPTANCE_PLAYWRIGHT ?? 'playwright');
await fs.mkdir(output, {recursive: true});
const browser = await chromium.launch(process.env.FOOD_ACCEPTANCE_CHROME_CHANNEL
  ? {channel:process.env.FOOD_ACCEPTANCE_CHROME_CHANNEL} : {});
const report = {};
try {
  const request = await browser.newContext();
  try {
    const marker = await request.request.get(new URL('/food-page-acceptance-build.json',base).href);
    assert.equal(marker.status(),200,'The candidate origin has no build identity');
    assert.equal((await marker.json()).candidateTree,candidateTree,'The browser origin is serving a different candidate');
  } finally {
    await request.close();
  }
  for (const [slug, contract] of Object.entries(contracts)) {
    report[slug] = {};
    for (const [name, viewport] of Object.entries(viewports)) {
      const page = await browser.newPage({viewport});
      page.setDefaultTimeout(5000);
      page.setDefaultNavigationTimeout(20000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const result = {passed: false, viewport, heroLinks: [], evidenceLinks: [], sections: [], visibleText: [], errors};
      try {
        const response = await page.goto(new URL('/docs/foods/' + slug + '/', base).href,{waitUntil:'domcontentloaded'});
        assert.equal(response?.status(), 200);
        assert.equal(new URL(page.url()).pathname.replace(/\/$/,''),'/docs/foods/'+slug,'Unexpected food route');
        const hero = page.locator('.food-layout-food-hero');
        await hero.locator('h1').waitFor();
        const nav = hero.locator('nav a[href^="#"]').filter({visible:true});
        if (await nav.count() === 0) await hero.locator('nav a').first().waitFor({timeout:3000}).catch(() => {});
        assert.deepEqual(await nav.evaluateAll(links => links.map(link => link.getAttribute('href'))),contract.heroLinks,'Required hero links differ');
        for (const link of await nav.all()) {
          const href = await link.getAttribute('href');
          const target = page.locator('[id=' + JSON.stringify(href.slice(1)) + ']');
          await link.click();
          await target.waitFor({state:'visible'});
          assert.equal(new URL(page.url()).hash,href,'Hero interaction did not reach its target');
          result.heroLinks.push(href);
          if (href === '#biological-exploration') {
            assert.equal(await target.evaluate(node => node.hasAttribute('open')), true);
          }
        }
        result.observedEvidence = Boolean(await page.locator('#biological-exploration').count());
        result.observedPatterns = Boolean(await page.locator('#dietary-pattern-contributions').count());
        for (const id of contract.sections) {
          assert.equal(await page.locator('[id=' + JSON.stringify(id) + ']').count(),1,'Expected landmark is absent: '+id);
        }
        result.sections = await page.locator('main [id]').evaluateAll((nodes, ids) =>
          nodes.filter(node => ids.includes(node.id)).map(node => node.id),contract.sections);
        assert.deepEqual(result.sections,contract.sections,'Landmarks are out of order');
        assert.equal(result.observedEvidence,contract.sections.includes('biological-exploration'),'Evidence landmark differs from contract');
        assert.equal(result.observedPatterns,contract.sections.includes('dietary-pattern-contributions'),'Pattern landmark differs from contract');
        const evidence = page.locator('#biological-exploration');
        if (await evidence.count()) {
          const summary = evidence.locator(':scope > summary');
          if (!(await evidence.evaluate(node => node.hasAttribute('open')))) await summary.click();
          for (const summary of await evidence.locator('details > summary').all()) {
            if (await summary.isVisible() && !(await summary.evaluate(node => node.parentElement.open))) {
              await summary.click();
              assert.equal(await summary.evaluate(node => node.parentElement.open), true);
            }
          }
          const observed = await evidence.locator('a[href]').filter({visible:true})
            .evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')))]);
          assert.deepEqual(observed.sort(),[...new Set(contract.evidenceLinks)].sort(),'Visible evidence destinations differ');
          for (const href of observed) {
            assert(observed.includes(href),'Required evidence link is missing: ' + href);
            const link = evidence.locator('a[href=' + JSON.stringify(href) + ']').filter({visible:true}).first();
            if (href.startsWith('#')) {
              await link.click();
              await page.locator('[id=' + JSON.stringify(href.slice(1)) + ']').waitFor({state:'attached'});
              assert.equal(new URL(page.url()).hash,href);
            } else {
              assert(await link.isVisible(), 'Evidence destination is not exposed: ' + href);
              const destination = await browser.newPage({viewport});
              try {
                const url = new URL(href, base);
                assert.equal((await destination.goto(url.href,{waitUntil:'domcontentloaded'}))?.status(),200);
                const final = new URL(destination.url());
                assert.equal(final.origin + final.pathname.replace(/\/$/,'') + final.hash,
                  url.origin + url.pathname.replace(/\/$/,'') + url.hash,'Evidence link resolved to the wrong route or anchor');
                if (url.hash) await destination.locator('[id=' + JSON.stringify(decodeURIComponent(url.hash.slice(1))) + ']')
                  .waitFor({state:'visible',timeout:5000});
                else await destination.locator('main h1').waitFor({timeout:5000});
              } finally {
                await destination.close();
              }
            }
            result.evidenceLinks.push(href);
          }
        }
        assert.deepEqual(result.evidenceLinks,[...new Set(contract.evidenceLinks)].sort());
        const citations = contract.citations ?? [];
        const resolvedCitations = await page.evaluate(interactions=>interactions.map(interaction=>{
          const origin=document.getElementById(interaction.from);
          const href='#'+interaction.to;
          const matches=origin?.matches('a') ? (origin.getAttribute('href')===href ? [origin] : []) :
            [...(origin?.querySelectorAll('a[href]') ?? [])].filter(link=>link.getAttribute('href')===href);
          const link=matches[interaction.index ?? 0];
          if (!link) return null;
          const block=interaction.blockId ? document.getElementById(interaction.blockId) :
            interaction.blockText ? link.closest('p,li,td,dd') : origin;
          if (!block?.contains(link) ||
              (interaction.blockText && block.textContent.replace(/\s+/g,' ').trim()!==interaction.blockText)) return null;
          const occurrences=[...block.querySelectorAll('a[href]')].filter(item=>item.getAttribute('href')===href);
          if (interaction.occurrence !== undefined && occurrences[interaction.occurrence]!==link) return null;
          return [...document.querySelectorAll('a[href]')].indexOf(link);
        }),citations);
        assert(!resolvedCitations.includes(null) && new Set(resolvedCitations).size===resolvedCitations.length,
          'Numbered citation occurrences must resolve to distinct links in their authored blocks');
        for (const [index,interaction] of citations.entries()) {
          const citation=page.locator('a[href]').nth(resolvedCitations[index]);
          await citation.click();
          assert.equal(new URL(page.url()).hash,'#'+interaction.to,'Citation interaction did not reach its target');
          await page.locator('[id=' + JSON.stringify(interaction.to) + ']').waitFor({state:'attached'});
        }
        result.citations=contract.citations ?? [];
        const checkSelectors=(contract.visibleText ?? []).map(check=>check.selector ??
          '[id=' + JSON.stringify(check.rowId ?? check.section) + ']');
        const checkedBindings=await page.evaluate(selectors=>{
          const records=selectors.map(selector=>{
            const nodes=document.querySelectorAll(selector);
            const node=nodes.length===1 ? nodes[0] : null;
            return node?.closest('tr, .food-layout-matrix-row, .food-benefit-pattern-block li') ?? node;
          });
          return {missing: selectors.filter((_,index)=>!records[index]), distinct: new Set(records).size===records.length};
        },checkSelectors);
        assert(!checkedBindings.missing.length,'Missing or ambiguous reviewed bindings: '+checkedBindings.missing.join(', '));
        assert(checkedBindings.distinct,'Reviewed bindings do not resolve to distinct rendered records');
        for (const check of contract.visibleText ?? []) {
          const section = page.locator('[id=' + JSON.stringify(check.section) + ']');
          const summary = section.locator(':scope > summary');
          if (await summary.count() && !await section.evaluate(node => node.open)) await summary.click();
          const scope = check.selector ? page.locator(check.selector) :
            check.rowId ? page.locator('[id=' + JSON.stringify(check.rowId) + ']') : section;
          if (check.rowId || check.selector) {
            assert(await scope.evaluate((node, location) => {
              const anchor=document.getElementById(location.section);
              const next=location.next && document.getElementById(location.next);
              return anchor && (anchor.contains(node) ||
                Boolean(anchor.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING)) &&
                (!next || Boolean(node.compareDocumentPosition(next)&Node.DOCUMENT_POSITION_FOLLOWING));
            },{section:check.section,next:contract.sections[contract.sections.indexOf(check.section)+1]}),
            'Rendered row is outside its reviewed section');
          }
          assert.equal(await scope.count(),1,'Expected quantitative row missing or duplicated: ' + check.rowId);
          await scope.waitFor({state:'visible'});
          const visible = await scope.innerText();
          for (const href of check.hrefs ?? []) {
            const link=scope.locator('a[href=' + JSON.stringify(href) + ']').filter({visible:true});
            assert(await link.count(),'Expected visible destination is missing from its reviewed row: '+href);
          }
          if (check.quantity) {
            const {cell,value,unit,decimals,suffix=''}=check.quantity;
            const target=scope.locator(cell);
            assert.equal(await target.count(),1,'Expected one quantity cell');
            await target.waitFor({state:'visible'});
            const actual=(await target.innerText()).replace(/\s+/g,' ').trim();
            const match=/^([+-]?\d+(?:\.\d+)?)\s+(.+)$/.exec(actual);
            assert(Number.isFinite(value) && Number.isInteger(decimals) && decimals>=0 && decimals<=8 &&
              match && match[1]===value.toFixed(decimals) &&
              match[2]===([unit,suffix].filter(Boolean).join(' ')),
              'Exact quantity mismatch in '+check.rowId+': '+actual);
          }
          assert((check.quantity || visible.includes(check.text)) && (!check.label || visible.includes(check.label)),
            'Missing visible preparation or amount: ' + check.text);
          result.visibleText.push(check);
        }
        result.populatedSections = [];
        for (const id of contract.populatedSections ?? []) {
          const section=page.locator('[id=' + JSON.stringify(id) + ']');
          const body=await section.evaluate((node, ids)=>{
            const next=ids.map(value=>document.getElementById(value)).filter(Boolean)
              .find(other=>Boolean(node.compareDocumentPosition(other)&Node.DOCUMENT_POSITION_FOLLOWING));
            const range=document.createRange();
            if (/^H[1-6]$/.test(node.tagName) || node.tagName==='SPAN') range.setStartAfter(node);
            else range.setStart(node,0);
            if (next) range.setEndBefore(next);
            else if (/^H[1-6]$/.test(node.tagName) || node.tagName==='SPAN')
              range.setEndAfter(node.closest('article') ?? node.parentElement);
            else range.setEnd(node,node.childNodes.length);
            const slice=range.cloneContents();
            slice.querySelectorAll('h1,h2,h3,h4,h5,h6,summary,script,style,[hidden]').forEach(item=>item.remove());
            return slice.textContent.trim();
          }, contract.sections);
          assert(body,'Reviewed section contains no substantive content: ' + id);
          result.populatedSections.push(id);
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true,'Page overflows horizontally.');
        assert.deepEqual(errors,[]);
        result.passed = true;
      } catch(error) {
        result.failure = error.message;
      } finally {
        const capture = slug + '-' + name + '.png';
        await page.screenshot({path:path.join(output,capture),fullPage:true});
        result.capture = capture;
        report[slug][name] = result;
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  if (server) await new Promise(resolve=>server.close(resolve));
}
await fs.writeFile(path.join(output,'render-probes.json'),JSON.stringify({mode,candidateTree,buildDigest,contractDigest:digest(JSON.stringify(contracts)),pages:report},null,2)+'\n');
process.exitCode = Number(Object.values(report).some(row => Object.values(row).some(view => !view.passed)));
