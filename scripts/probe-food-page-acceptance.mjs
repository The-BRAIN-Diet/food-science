import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createServer} from 'node:http';
import {inspectBuild} from './lib/food-release-inventory.mjs';

import {digest, validContract, viewports} from './lib/food-page-approval.mjs';

const evidenceTargetSelector = '.food-layout-matrix-row, details';
const contributionSelector = 'tbody tr';
const principalSelector = 'section[aria-labelledby="food-benefit-summary"]';
const advancedSelector = 'section[aria-labelledby="additional-nutritional-contributions"]';

async function verifyEvidenceCounterparts(page, slug, contract, result) {
  const evidence = page.locator('#biological-exploration');
  const route = '/docs/foods/' + slug;
  const counterparts = new Set();

  async function checkRows(scope, expected, reopen) {
    const rows = scope.locator(contributionSelector);
    if (expected?.length) await rows.first().waitFor({state:'visible'});
    const links = await rows.evaluateAll(items => items.map(row =>
      [...row.querySelectorAll('a.food-benefit-link')].map(link => link.getAttribute('href'))));
    assert(links.every(row => row.length === 1), 'Each public contribution needs exactly one evidence link');
    const ids = [];
    for (const [index, [href]] of links.entries()) {
      const url = new URL(href, page.url());
      const id = decodeURIComponent(url.hash.slice(1));
      assert(id && url.origin === new URL(page.url()).origin && url.pathname.replace(/\/$/, '') === route,
        'Public contribution points outside its food evidence panel: ' + href);
      if (expected) assert.equal(id, expected[index], 'Health Benefits evidence counterparts differ');
      if (index && reopen) await reopen();
      const target = evidence.locator(evidenceTargetSelector).and(page.locator('[id=' + JSON.stringify(id) + ']'));
      assert.equal(await target.count(), 1, 'Evidence disclosure missing or ambiguous: ' + id);
      await rows.nth(index).locator('a.food-benefit-link').click();
      await target.waitFor({state:'visible'});
      assert.equal(decodeURIComponent(new URL(page.url()).hash.slice(1)), id, 'Contribution click missed its evidence');
      const trigger = target.locator(':scope > .food-layout-entity button[aria-expanded]');
      if (await trigger.count()) {
        await trigger.and(page.locator('[aria-expanded="true"]')).waitFor({state:'visible'});
      } else if (await target.evaluate(node => node.matches('details'))) {
        await target.and(page.locator('details[open]')).waitFor({state:'visible'});
      }
      counterparts.add(id);
      ids.push(id);
    }
    if (expected) assert.deepEqual(ids, expected, 'Health Benefits evidence counterparts differ');
    return ids;
  }

  const principal = await checkRows(page.locator(principalSelector), contract.evidenceCounterparts);
  if (contract.evidenceCounterparts !== undefined) result.evidenceCounterparts = principal;
  const advanced = page.locator(principalSelector).locator('.food-benefit-more');
  const evidenceAdvanced = evidence.locator('[data-food-evidence-navigation] .food-benefit-more');
  if (await advanced.count()) {
    assert.equal(await advanced.count(), 1, 'Multiple Advanced contribution entrances');
    const advancedUrl = await advanced.getAttribute('href');
    const scope = page.locator(advancedSelector);
    const reopen = async () => {
      await page.goto(new URL(advancedUrl, page.url()).href);
      await scope.locator(contributionSelector).first().waitFor({state:'visible'});
    };
    const count = Number(await advanced.getAttribute('data-food-advanced-count'));
    assert(count > 0, 'Advanced overflow link lacks a positive count');
    assert.equal(await evidenceAdvanced.count(), 1, 'Evidence lacks its Advanced overflow link');
    assert.equal(await evidenceAdvanced.getAttribute('href'), advancedUrl, 'Advanced entrances disagree');
    assert.equal(await evidenceAdvanced.getAttribute('data-food-advanced-count'), String(count));
    await advanced.click();
    await scope.locator(contributionSelector).first().waitFor({state:'visible'});
    assert.equal(await scope.locator(contributionSelector).count(), count, 'Advanced count differs from rendered rows');
    await page.goto(new URL(route + '/#biological-exploration', page.url()).href);
    await evidenceAdvanced.click();
    await scope.locator(contributionSelector).first().waitFor({state:'visible'});
    result.advancedEvidenceCounterparts = await checkRows(scope, undefined, reopen);
  }

  if (!await advanced.count() && !result.advancedEvidenceCounterparts) {
    assert.equal(await evidenceAdvanced.count(), 0, 'Evidence has an empty Advanced entrance');
  }

  const entries = await evidence.locator(evidenceTargetSelector).evaluateAll(nodes => nodes
    .filter(node => node.matches('.food-layout-matrix-row') ||
      !node.parentElement.closest('#biological-exploration .food-layout-matrix-row, #biological-exploration details'))
    .map(node => node.id));
  for (const id of entries) {
    assert(id && entries.indexOf(id) === entries.lastIndexOf(id), 'Missing or duplicate evidence identity: ' + id);
    assert(counterparts.has(id), 'Orphan evidence has no public contribution: ' + id);
  }
  const standalone = await evidence.locator(':scope > .food-layout-disclosure-panel').evaluateAll(panels =>
    panels.flatMap(panel => {
      const walker = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT);
      const fragments = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        const text = node.textContent.trim();
        if (!text || parent.closest('.food-layout-matrix-row, details details, script, style')) continue;
        const navigation = parent.closest('nav[data-food-evidence-navigation]');
        if (navigation?.parentElement === panel && parent.matches('a.food-benefit-more, a.food-verified-inventory-link')) continue;
        if (parent.closest('.food-layout-science-header, .food-layout-matrix-columns')?.closest('.food-layout-science-group')?.querySelector('.food-layout-matrix-row')) continue;
        const section = parent.closest('section[aria-label="Food evidence"]');
        if (section && parent.matches('h3') && parent.parentElement === section &&
            text === 'Selected supporting evidence') continue;
        const paragraph = parent.closest('p');
        if (section && paragraph?.parentElement === section &&
            paragraph.textContent.trim() === 'EFSA adult reference values · AI = adequate intake · PRI = population reference intake') continue;
        fragments.push(text);
      }
      return fragments;
    }));
  assert(!standalone.length, 'Unsupported standalone evidence prose: ' + standalone.join(' ').slice(0, 180));

}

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
        await verifyEvidenceCounterparts(page, slug, contract, result);
        if (contract.substanceLinks) {
          const substanceList = page.locator('#substances + .bok-tag-list');
          const summary = substanceList.locator('details > summary');
          if (await summary.count() && !await summary.evaluate(node => node.parentElement.open)) await summary.click();
          const cards = substanceList.locator('details article');
          const hrefs = await cards.evaluateAll(items => items.map(item =>
            item.querySelector('a[href]')?.getAttribute('href')?.replace(/\/$/,'')).sort());
          assert.deepEqual(hrefs,[...contract.substanceLinks].sort(),'Canonical Substance card destinations differ');
          const labels = await substanceList.locator('details > div > div > strong')
            .evaluateAll(items => items.map(item => item.textContent.trim()).sort());
          assert.deepEqual(labels, [...(contract.substanceDescriptiveLabels ?? [])].sort(),
            'Unexpected unlinked Substance label');
          result.substanceDescriptiveLabels = labels;
          if (hrefs.length) {
            const destination = await browser.newPage({viewport});
            try {
              const foodUrl = new URL('/docs/foods/'+slug+'/',base).href;
              for (const href of hrefs) {
                await destination.goto(foodUrl,{waitUntil:'domcontentloaded'});
                // Wait for React to attach before toggling the controlled details element.
                await destination.locator('html[data-has-hydrated="true"]').waitFor({state:'attached'});
                const disclosure = destination.locator('#substances + .bok-tag-list details');
                await disclosure.locator('summary').waitFor();
                if (!await disclosure.evaluate(node => node.open)) await disclosure.locator('summary').click();
                await disclosure.locator('article a').filter({visible:true})
                  .and(destination.locator('a[href='+JSON.stringify(href)+'],a[href='+JSON.stringify(href+'/')+']')).click();
                await destination.waitForURL(url => url.origin === new URL(base).origin &&
                  url.pathname.replace(/\/$/,'') === href);
                await destination.locator('main h1').waitFor({state:'visible'});
              }
            } finally { await destination.close(); }
          }
          result.substanceLinks = hrefs;
        }
        if (await evidence.count()) {
          const summary = evidence.locator(':scope > summary');
          if (!(await evidence.evaluate(node => node.hasAttribute('open')))) await summary.click();
          for (const button of await evidence.locator('.food-layout-matrix-row button[aria-expanded]').all()) {
            if (await button.getAttribute('aria-expanded') === 'false') await button.click();
          }
          for (const summary of await evidence.locator('details > summary').all()) {
            if (await summary.isVisible() && !(await summary.evaluate(node => node.parentElement.open))) {
              await summary.click();
              assert.equal(await summary.evaluate(node => node.parentElement.open), true);
            }
          }
          const observed = await evidence.locator('a[href]:not(.food-benefit-more, .food-verified-inventory-link)').filter({visible:true})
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
              const url = new URL(href, base);
              // External sources are pinned by the reviewed href roster. Only
              // catalogue destinations have a local page and anchor contract.
              if (url.origin !== new URL(base).origin) {
                assert.equal(url.protocol, 'https:', 'External evidence uses an unsupported protocol');
                result.evidenceLinks.push(href);
                continue;
              }
              const destination = await browser.newPage({viewport});
              try {
                assert.equal((await destination.goto(url.href,{waitUntil:'domcontentloaded'}))?.status(),200);
                const final = new URL(destination.url());
                assert.equal(final.origin + final.pathname.replace(/\/$/,'') + final.hash,
                  url.origin + url.pathname.replace(/\/$/,'') + url.hash,'Evidence link resolved to the wrong route or anchor');
                if (url.hash) {
                  const anchor = destination.locator('[id=' + JSON.stringify(decodeURIComponent(url.hash.slice(1))) + ']');
                  await anchor.waitFor({state:'attached'});
                  // Some PM evidence IDs are zero-size anchors immediately before a heading.
                  if (await anchor.evaluate(node => node.matches('span:empty') && node.nextElementSibling?.matches('h2,h3,h4,h5,h6'))) {
                    await anchor.locator('xpath=following-sibling::*[1]').waitFor({state:'visible'});
                  } else {
                    await anchor.waitFor({state:'visible'});
                  }
                } else await destination.locator('main :is(h1,h2)').filter({visible:true}).first().waitFor({timeout:5000});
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

        const evidenceHero = page.locator('.food-layout-food-hero nav a[href="#biological-exploration"]');
        assert.equal(await evidenceHero.count(), Number(await evidence.count() > 0),
          'Explore the Evidence hero link must match its evidence disclosure');
        if (await evidence.count()) {
          assert((result.evidenceCounterparts?.length ?? 0) > 0 ||
            (result.advancedEvidenceCounterparts?.length ?? 0) > 0 ||
            await page.locator(principalSelector).locator('a.food-benefit-link').count() > 0,
            'Explore the Evidence has no eligible public contribution');
        }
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
