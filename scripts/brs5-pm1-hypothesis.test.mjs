import fs from 'node:fs';
import path from 'node:path';
import Module from 'node:module';
import {execFileSync} from 'node:child_process';
import test from 'node:test';
import assert from 'node:assert/strict';
import matter from 'gray-matter';
import ts from 'typescript';
import React from 'react';
import {findingAssociations} from '../src/lib/pmAssociationPilot.mjs';
import {renderToStaticMarkup} from 'react-dom/server';
import {load} from 'cheerio';
import {createProcessorUncached} from '@docusaurus/mdx-loader/lib/processor.js';
import layout from '../src/plugin/pm-lever-layout/index.cjs';
import {renderScientificHypotheses,validateScientificHypotheses} from './lib/scientific-hypotheses.mjs';
import {validateDietaryConfidence,dietaryConfidenceFor} from '../src/lib/dietaryConfidence.mjs';
import {buildCrossBrsMechanismGraph} from './lib/cross-brs-mechanism-graph.mjs';
import {buildEntityIndex,collectFromText} from './lib/connected-mechanisms-populate.mjs';
import {buildInputSubstanceFood} from './lib/input-substance-food.mjs';
const root=process.cwd(),file='docs/biological-targets/brs5/fm1/brs5-fm1-pm1-gut-barrier-tight-junction-integrity.mdx';
const p=matter(fs.readFileSync(file,'utf8')),h=p.data.scientific_hypotheses.find(h=>h.id==='PM1-H1');
const withoutHypothesisData=structuredClone(p.data);delete withoutHypothesisData.scientific_hypotheses;delete withoutHypothesisData.hypothesis_exec2;
const withoutHypothesisContent=p.content.replace(renderScientificHypotheses(p.data)+'\n\n','').replace('<ScientificHypothesis leverFor="PM1-H1" />\n\n','');
const withoutHypothesisText=matter.stringify(withoutHypothesisContent,withoutHypothesisData);
const prepared=JSON.parse(fs.readFileSync('review/dietary-confidence-pilot-2026-10-24/proposed-pm1-h1.json'));

test('canonical hypothesis uses existing schema, correct direction and contextual placement',()=>{
 assert.equal(p.data.scientific_hypotheses.length,1);assert.equal(h.title,'Resistant Starch–Derived Butyrate and Tight-Junction Regulation');assert.equal(h.status,'Unestablished');assert.equal(h.proposed_direction,'BRS5-FM2-PM5 → BRS5-FM1-PM1');assert.deepEqual(validateScientificHypotheses(p.data,[],{content:p.content}),[]);assert.equal(p.content.match(/^- Resistant starch$/gm)?.length,1);assert.match(p.content,/<ScientificHypothesis leverFor="PM1-H1" sharedLever/);assert.equal(p.data.hypothesis_exec2.input_atom_id,"PM1-KC1-UPSTREAM-3");
});
test('reviewed evidence and five links survive without conflating different endpoints',()=>{
 assert.deepEqual(h.evidence_sources.map(({assessment,...source})=>source),prepared.evidence_sources);assert.deepEqual(h.finding_links,prepared.finding_links);assert.match(h.limitations[0],/within-run clustering/);assert.deepEqual(h.limitations.slice(1,-1).map(text=>text.split(" — ").slice(1).join(" — ")),prepared.limitations);assert.match(h.limitations.at(-1),/Dietary pattern and preparation/);assert.deepEqual(h.required_evidence,prepared.required_evidence);
 for(const n of [1,2,3,4,5])assert.ok(h.rationale.includes(`(${n})`));
 const source=id=>h.evidence_sources.find(s=>s.study_id===id);
 assert.match(source('moreau-2004-dss').proposition,/followed healing/);assert.match(source('moreau-2004-dss').limitations,/not tracing starch carbon/);assert.match(source('peng-2009-caco2').proposition,/AMPK.*Caco-2/);assert.equal(source('human-colonic-biopsy-2020').role,'contradictory_or_null');assert.match(source('scharf-2025-colonoscopy').proposition,/transcellular/);assert.match(source('scharf-2025-colonoscopy').limitations,/not demonstrated paracellular/);
});
test('all previous PM1 scientific fields and original body are preserved exactly',()=>{
 const baseline=matter(execFileSync('git',['show','2b59649438b72064c5884f44f39266ca4b88314e:'+file],{encoding:'utf8'}));
 const baselineData=structuredClone(baseline.data);delete baselineData.scientific_hypotheses;
 const unchanged = structuredClone(withoutHypothesisData);
 const upstream = unchanged.scientific_findings.pop();
 assert.equal(upstream.id,'PM1-F13');
 assert.equal(p.data.hypothesis_exec2.upstream_sec_finding_id,upstream.id);
 for(const key of ['dietary_input_traceability','dietary_lever_atoms']) {
  const current=unchanged[key].find(row=>row.atom_id==='PM1-KC1-UPSTREAM-3');
  const prior=baselineData[key].find(row=>row.atom_id===current.atom_id);
  for(const field of ['biological_role','evidence_source','evidence_limitation','permitted_wording']) {
   if(Object.hasOwn(prior,field))current[field]=prior[field];
  }
 }
 const old=p.data.pm_kc_relationships.flatMap(row=>row.constituent_relationships||[]).find(row=>row.pm_atom_id==='PM1-KC1-UPSTREAM-3');
 const prior=baselineData.pm_kc_relationships.flatMap(row=>row.constituent_relationships||[]).find(row=>row.pm_atom_id===old.pm_atom_id);
 assert.equal(old.disposition,'established');
 unchanged.pm_kc_relationships.flatMap(row=>row.constituent_relationships||[]).find(row=>row.pm_atom_id===old.pm_atom_id).reader_description=prior.reader_description;
 const additionalReferences=unchanged.references.splice(baselineData.references.length);
 assert.ok(additionalReferences.length>0);
 for(const reference of additionalReferences) {
  const match=reference.match(/^\[(\d+)\] (.*)$/);
  assert.ok(match);
  assert.ok(p.content.includes(`<span id="pm-ref-${match[1]}">[${match[1]}]</span> ${match[2]}`));
 }
 assert.deepEqual(unchanged,baselineData);
 const stripHypothesis=(content,data)=>content.replace(/\{\/\* deferred-stage2ab-2026-10-23 \*\/\}[\s\S]*?\{\/\* \/deferred-stage2ab-2026-10-23 \*\/\}/,'').replace(/^.*id="pm-ref-(?:2[4-9]|3[0-9])".*\n/gm,'').replace(/Zhou et al\. \(2019\) \[\[16\]\]\(#pm-ref-16\)/,'[Assessment source](https://pubmed.ncbi.nlm.nih.gov/30108163/)').replace(/\{\/\* scientific-hypotheses:start \*\/\}[\s\S]*?\{\/\* scientific-hypotheses:end \*\/\}/,'').replace('<ScientificHypothesis leverFor="PM1-H1" />','').replace(/\{\/\* pm1-h1-lever:start \*\/\}[\s\S]*?\{\/\* pm1-h1-lever:end \*\/\}/,'').replace(/^<ScientificFinding finding=\{\{"id":"PM1-F13".*\n/gm,'').replace(/\{\/\* scientific-lesson:PM1-F7:start \*\/\}[\s\S]*?\{\/\* scientific-lesson:PM1-F7:end \*\/\}/,'').replace(/\n{3,}/g,'\n\n');
 assert.equal(stripHypothesis(p.content,p.data),stripHypothesis(baseline.content,baseline.data));
 assert.deepEqual(validateDietaryConfidence(p.data),[]);assert.equal(dietaryConfidenceFor(p.data,h.id),null);assert.ok(!p.data.dietary_confidence_assessments);assert.ok(!Object.keys(h).some(k=>/confidence|score|^sec$|^cc$/.test(k)));
});
test('EXEC 2 renders visible designation, status, limitations and SEC traceability',()=>{
 const name=path.resolve('src/components/ScientificHypothesis.tsx');
 const result=ts.transpileModule(fs.readFileSync(name,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.React,module:ts.ModuleKind.CommonJS,esModuleInterop:true},reportDiagnostics:true});
 assert.deepEqual(result.diagnostics,[]);
 const mod=new Module(name);mod.paths=Module._nodeModulePaths(root);
 const requireModule=mod.require.bind(mod);
 mod.require=id=>id==='react'?requireModule(id):id==='@docusaurus/useBrokenLinks'?()=>({collectAnchor(){}}):id==='@docusaurus/plugin-content-docs/client'?{useDoc:()=>({frontMatter:p.data})}:id==='../lib/pmAssociationPilot.mjs'?{findingAssociations}:id==='./ScientificFinding'?{HubDisclosure:({id,label,children})=>React.createElement('section',{id},React.createElement('button',null,label),children),StudyAssessment:({assessment})=>React.createElement('dl',null,Object.values(assessment))}:id==='./PmStudyCitation'?({label})=>React.createElement('span',null,label):id==='./EvidenceConfidenceIndicator'?({score})=>React.createElement('span',null,score+'/8'):{};
 mod._compile(result.outputText,name);
 const assessment=p.data.hypothesis_exec2.assessment;
 const rendered=renderToStaticMarkup(React.createElement(mod.exports.default,{hypothesis:h}));
 const $=load(rendered);
 assert.match($('#pm1-h1 > summary').text(),/Hypothesis-1.*Unestablished/);
 assert.match($('#pm1-h1').text(),/within-run clustering/);
 assert.equal($('.brs-dietary-lever-detail-inner').length,0);
 assert.match($('#pm1-h1').text(),/Rationale:.*Explore the Scoring.*Explore the Evidence/s);
 const rationale=$('#pm1-h1 > section').first();
 assert.equal(rationale.children('button').text(),'Rationale');
 assert.match(rationale.text(),/Scientific hypothesis.*Proposition:.*Proposed direction:.*Rationale:/s);
 assert.equal($('#pm1-h1 [id="'+assessment.id+'"]').length,1);
 assert.match($('#pm1-h1 > summary').text(),/3\/8/);
 assert.match($('#pm1-h1 > p.brain-sf-confidence-compact').text(),/Evidence confidence:.*3\/8/);
 assert.equal($('#pm1-h1 [id="'+assessment.id+'"] details').length,0);
 assert.match($('[id="'+assessment.id+'"]').text(),/D1 \/ B1 \/ P1 \/ R0.*3\/8 raw.*3\/8 adjusted/);
});
test('complete PM1 MDX compiles through the existing Docusaurus layout pipeline',async()=>{
 const options={siteDir:root,staticDirs:[path.resolve('static')],markdownConfig:{anchors:{maintainCase:false},format:'mdx',mermaid:false,mdx1Compat:{comments:true,admonitions:true,headingIds:true}},beforeDefaultRemarkPlugins:[layout],remarkPlugins:[],rehypePlugins:[],admonitions:true};
 const compiler=await createProcessorUncached({options,format:'mdx'});const compiled=await compiler.process({content:p.content,filePath:path.resolve(file),frontMatter:p.data,compilerName:'server'});assert.ok(String(compiled.content).includes('ScientificHypothesis'));assert.ok(String(compiled.content).includes('41-scientific-findings'));
});
test('hypothesis leaves causal extraction, food targets and manuscript decisions identical',()=>{
 const afterGraph=buildCrossBrsMechanismGraph(root),index=buildEntityIndex(root),opts={hostKey:'brs5',selfHref:'/docs/biological-targets/brs5/fm1/brs5-fm1-pm1-gut-barrier-tight-junction-integrity',crossBrsOnly:false};
 assert.deepEqual(collectFromText(p.content,opts,index),collectFromText(withoutHypothesisContent,opts,index));
 const after=buildInputSubstanceFood(root,{brs:'BRS5'});let beforeGraph,before;
 const original=fs.readFileSync;
 try{fs.readFileSync=function(name,options){if(typeof name==='string'&&path.resolve(name)===path.resolve(file))return typeof options==='string'||options?.encoding?withoutHypothesisText:Buffer.from(withoutHypothesisText);return original.call(fs,name,options);};beforeGraph=buildCrossBrsMechanismGraph(root);before=buildInputSubstanceFood(root,{brs:'BRS5'});}finally{fs.readFileSync=original;}
 assert.deepEqual(afterGraph,beforeGraph);assert.deepEqual(after.manuscript_rows,before.manuscript_rows);assert.deepEqual(after.cursor_queue,before.cursor_queue);assert.deepEqual(after.relationships,before.relationships);assert.ok(!after.relationships.some(r=>r.id.endsWith('::PM1-H1')));assert.ok(!JSON.stringify(after.manuscript_rows).includes('PM1-H1'));

});
