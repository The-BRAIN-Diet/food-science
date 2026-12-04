from pathlib import Path
from html import escape as h
import json, shutil
ROOT=Path(__file__).resolve().parents[2]
site='https://thebraindiet.org'
base=site+'/docs/biological-targets/'
paths={
 'BRS2–FM1–PM1':'brs2/fm1/brs2-fm1-pm1-folate-b12-dependent-homocysteine-remethylation',
 'BRS3–FM3–PM7':'brs3/fm3/brs3-fm3-pm7-cytokine-network-modulation',
 'BRS5–FM2–PM4':'brs5/fm2/brs5-fm2-pm4-microbial-ecological-turnover-and-competitive-selection',
 'BRS6–FM1–PM3':'brs6/fm1/brs6-fm1-pm3-insulin-sensitivity-and-glucose-disposal',
 'BRS3–FM2–PM4':'brs3/fm2/brs3-fm2-pm4-ros-generation-vs-clearance-balance',
}
sources=[
('USDA FoodData Central · Cabbage, kimchi', 'https://fdc.nal.usda.gov/food-details/170392/nutrients'),
('Wastyk et al. (2021) · Mixed fermented-food diet', 'https://doi.org/10.1016/j.cell.2021.06.019'),
('Lee et al. (2025) · Single-cell immune substudy', 'https://www.nature.com/articles/s41538-025-00593-7'),
('Han et al. (2015) · Fresh versus fermented kimchi', 'https://doi.org/10.1002/mnfr.201400780'),
('Lee et al. (2024) · Parent powder trial', 'https://doi.org/10.1016/j.jff.2024.106401'),
('Choi et al. (2013) · Seven-day whole-food dose contrast', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3598433/'),
('Kim et al. (2011) · Fresh versus fermented crossover', 'https://pubmed.ncbi.nlm.nih.gov/21745625/'),
('An et al. (2013) · Prediabetes crossover', 'https://pubmed.ncbi.nlm.nih.gov/23969321/'),
('Kimchi systematic review (2025 issue) · Cardiometabolic endpoints', 'https://pubmed.ncbi.nlm.nih.gov/39545368/'),
('Jung et al. (2011) · Food fermentation and measured metabolites', 'https://pubmed.ncbi.nlm.nih.gov/21317261/'),
('Kimchi biogenic-amines assay (2024) · Three varieties', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11319551/'),
('WHO · Sodium reduction', 'https://www.who.int/news-room/fact-sheets/detail/sodium-reduction'),
('Public Health Agency of Canada · 2022 outbreak investigation', 'https://www.canada.ca/en/public-health/services/public-health-notices/2022/outbreak-e-coli-infections-linked-handkook-brand-original-kimchi.html'),
('Kimchi formulations in IBS (2022) · Active-comparator study', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9180131/'),
('Immunomodulatory effects in college students (2014) · Whole-food trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4135247/'),
('BCCDC · Kimchi food safety guidance', 'https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.3%20Kimchi.pdf'),
]
registry={x['record']['id']:x['record'] for x in json.loads((ROOT/'system/sec-assessments/registry.json').read_text())['assessments'] if x['record']['recordVersion']==1}
def link(url,label): return f'<a href="{h(url)}">{h(label)}</a>'
def numbered(nums): return ' '.join(link(f'#ref-{n}',f'[{n}]') for n in nums)
def pm_url(pm,anchor=''): return base+paths[pm]+'/'+anchor
def canonical(pm,anchor,label): return link(pm_url(pm,anchor),label)
def mixed_audit(id,pm,anchor):
 s=registry[id]
 return f'{s["adjustedScore"]}/8 · {s["assessmentStatus"].replace("codex-provisional","Provisionally assessed")} · v{s["recordVersion"]}', canonical(pm,anchor,'Pinned SEC and rationale')
def row(id,pm,title,summary,provision,status,refs,body,kind='sop',links='',alignment=''):
 return dict(id=id,pm=pm,brs=pm[3],title=title,summary=summary,provision=provision,status=status,refs=refs,body=body,kind=kind,links=links,alignment=alignment)
def atoms(exposure,typ,moa,effect,relevance,refs,limits,admit='Unset — experimental candidate; no admission'):
 return [('Intervention',h(exposure)),('Intervention type',h(typ)),('Biological Relationship',f'<strong>Mechanism of Action</strong> {h(moa)}<br><strong>Measured Effect</strong> {h(effect)}<br><strong>PM Relevance</strong> {h(relevance)}'),('Evidence source',numbered(refs)),('Limitations','<ul>'+''.join(f'<li>{h(l)}</li>' for l in limits)+'</ul>'),('Intervention admitted',h(admit))]
i='BRS3–FM3–PM7'; g='BRS5–FM2–PM4'; e='BRS6–FM1–PM3'; f='BRS2–FM1–PM1'; redox='BRS3–FM2–PM4'
isec,ilink=mixed_audit('brs3-fm3-pm7-pm7-sop-fermented-food-1-assessment',i,'#sec-brs3-fm3-pm7-pm7-sop-fermented-food-1-assessment-v1')
gsec,glink=mixed_audit('brs5-pm4-f2-assessment',g,'?review=1#sec-brs5-pm4-f2-assessment-v1')
powder='Spontaneously fermented or Leuconostoc mesenteroides KCKM0828 starter-fermented cabbage kimchi powder, 3 g/day for 12 weeks versus matched lactose placebo. Parent trial enrolled 90 adults with BMI 23–30 kg/m².'
rows=[
row('folate',f,'Cabbage kimchi','The USDA panel lists 52 µg total folate/100 g. Folate is a methylation resource; its specific forms in this kimchi are unresolved.','30 g provides about 16 µg total folate in the reference panel.','SEC not applicable · Composition only',[1],[('Composition record',link(site+'/docs/foods/kimchi/','Canonical kimchi food page')+' · '+numbered([1])),('Biological context','The receiving PM concerns folate/B12-dependent remethylation. Total folate gives no quantitative 5-MTHF exposure or flux evidence. Kimchi is a food-source observation rather than a new Dietary Requirement.')],kind='composition',alignment='Resource context'),
row('immune-powder',i,'Fermented kimchi powder','Exploratory immune-cell analysis detected transcript changes in antigen-presenting cells and CD4⁺ T cells. Broad immune-cell composition was largely unchanged.','Tested at 3 g powder/day for 12 weeks.','SEC pending · Research candidate',[3,5],atoms(powder+' Paired immune substudy: 13 adults.','Supplementation','Unresolved. Expression changes concern antigen presentation and T-cell programmes; mediation by viable organisms or metabolites was untested.','Exploratory single-cell shifts with no substantial overall change in circulating immune-cell composition. No clinical inflammatory benefit was measured.','Peripheral immune regulation is relevant to PM7. Transcriptomic readouts alone do not quantify serum cytokine effects.',[3,5],['Bias and Precision: independent donor count is 13, not the number of cells; assess donor-level analysis, substudy selection, multiple endpoints and between-arm estimates before fixing a total.','Directness: measures expression in blood cells, with an indirect bridge to cytokine network outcomes. Replication: one parent cohort; the 2024 paper is not independent replication.'])),
row('immune-mixed',i,'Mixed fermented-food diet','Selected serum proteins decreased in the fermented-food arm. The prespecified cytokine-response score was null.','About 6.3 mixed servings/day at maintenance. Kimchi dose unresolved.',isec+' · Admitted mixed-diet SOP',[2],[('Canonical SOP',canonical(i,'#pm7-sop-fermented-food-1','Open the existing six-atom SOP')+' · '+ilink),('Attribution','The exact assessed outcome is an exploratory within-arm decrease in 19 of 93 proteins. The high-fibre comparator, null primary endpoint and no usual-diet arm limit interpretation. Kimchi is one possible component of this regimen.')],kind='canonical',links=canonical(i,'#pm7-sop-fermented-food-1','Canonical SOP')+' · '+ilink),
row('redox-context',redox,'Fermented kimchi','A seven-day trial measured serum total antioxidant status. Both doses increased the marker from baseline, with no established between-dose advantage.','15 vs 210 g/day for seven days.','Contextual null · No PM admission',[6],[('Evidence considered','Choi et al. measured aggregate serum antioxidant capacity. The dose contrast does not establish a differential redox effect, and this assay cannot establish tissue ROS generation, clearance or mitochondrial protection. '+numbered([6]))],kind='finding',alignment='Redox context'),
row('whole-ecology',g,'Fermented kimchi','Fresh and fermented cabbage kimchi produced different stool and blood molecular profiles in a small human trial. A microbial taxon shift has no intrinsic direction of benefit.','Tested at 180 g/day for eight weeks.','SEC pending · Research candidate',[4],atoms('180 g/day fresh or fermented kimchi for eight weeks; 24 Korean women with obesity, randomised parallel arms.','Food preparation comparison','Unresolved. Maturation changes the food matrix, organisms and metabolites together.','Faecal taxonomic profiles and correlations with blood gene-expression and clinical measures differed. The accessible primary abstract does not report usable between-arm effect sizes or intervals.','The direct stool profile is relevant to ecological response. Engraftment, niche competition and host benefit remain unmeasured.',[4],['Bias and Precision: verify allocation, masking, attrition, resolved between-arm taxon estimates and correction for multiple taxa. Dose cross-checked from the review, with the primary full methods and supplement still needed for a formal score.','No independent repeat of this exact exposure and endpoint confirmed. Other powders or formulations are complementary evidence.'])),
row('gut-powder',g,'Fermented kimchi powder','A powder trial reported relative-abundance shifts including Akkermansia and Proteobacteria. The result does not tell us whether microbes engrafted or produced more SCFAs.','Tested at 3 g powder/day for 12 weeks.','SEC pending · Research candidate',[5],atoms(powder,'Supplementation','Unresolved. Food-matrix, microbial and metabolite effects were not isolated.','The abstract reports relative-abundance changes, including more Akkermansia and less Proteobacteria. Arm-specific effects and uncertainty require extraction.','Human stool ecology fits PM4 as a measured profile. Metabolite production and host response require separate endpoints.',[5],['Relative abundances are compositional. Confirm sequenced denominators, analysis, comparator contrasts and multiplicity.','The same 90-person trial supplies body-fat and immune-substudy evidence; neither provides independent replication for microbiota outcomes.'])),
row('gut-mixed',g,'Mixed fermented-food diet','The fermented-food arm gained faecal diversity. The same trial contrasted this with glycan-processing potential on a high-fibre diet.','About 6.3 mixed servings/day at maintenance.','Contextual Finding · Pinned 4/8 for its own proposition',[2],[('Canonical Finding',canonical(g,'#pm4-f2','SF2 · Dietary responses and processing potential')+' · '+glink),('Attribution','Reuse only the exact pinned SF2 scope. This is the same Wastyk cohort as the BRS3 row. No kimchi-specific diversity, SCFA flux, gut barrier or neurological benefit was established.')],kind='canonical',links=canonical(g,'#pm4-f2','SF2')+' · '+glink),
row('fasting-dose',e,'Fermented kimchi','At day seven, the high-intake group had a larger fasting-glucose decrease than the low-intake group. The study did not measure glucose disposal.','210 vs 15 g/day for seven days. No optimal dose established.','4/8 provisional · Candidate for endpoint appraisal; PM context only',[6,7,8,9],atoms('Randomised controlled feeding comparison in 100 healthy young adults, 50 per group. 210 versus 15 g/day for seven days with common menus.','Dietary protocol','Unresolved. The study did not isolate fermentation, insulin-sensitive disposal or hepatic glucose production.','Fasting glucose change: −5.3 ± 6.2 vs −2.0 ± 4.7 mg/dL (mean ± SD), between-group p = 0.003. Both groups ate kimchi.','Fasting glycaemia is a BRS6 outcome. PM3 is context only; clamp or tracer glucose disposal was not measured.',[6],['Single short trial in healthy young adults; no no-kimchi arm or verified durable dose response.','The fasting endpoint is distinct from glycaemic variability, glucose appearance and insulin-sensitive disposal.','Trials using fresh versus fermented products and different populations do not replicate this exact dose comparison.'])+[('SEC · experimental v1', 'D2 for fasting glucose only; B1 for randomisation, common menus and objective assays with an obvious serving-size contrast; P1 for usable group dispersion and a between-group result with limited duration and population; R0 for one exact protocol. Raw/adjusted 4/8, no ceiling applied. No external specialist review. No score for disposal.')],alignment='PM3 outcome context'),
]
groups={
 '1':('Neurotransmission','No meaningful kimchi-specific human evidence for neurotransmitter synthesis, transport or synaptic regulation. Generated nutrient occurrences and mixed-diet cognition observations do not qualify a relationship.'),
 '2':('Methylation and cellular resources','Composition supports an inventory of resources. Methyl-group transfer and homocysteine outcomes were unmeasured. Vitamin K2 remains an unresolved canonical composition record.'),
 '3':('Inflammatory and oxidative regulation','The strongest established framework relationship is the mixed-food SOP. Kimchi powder supplies an emerging peripheral transcription signal. Direct anti-inflammatory efficacy and oxidative protection remain unresolved.'),
 '4':('Mitochondrial function','No meaningful human evidence for a kimchi effect on respiratory flux, ATP generation or mitochondrial adaptation. Trace cofactors in the food do not justify mapping an effect.'),
 '5':('Gut–brain regulation','The strongest kimchi-specific mechanistic lead is faecal community response. Food fermentation chemistry is measured separately. Engraftment, fermentation flux in the host, tight-junction regulation and gut–brain signalling remain open.'),
 '6':('Metabolic and neuroendocrine regulation','Short human interventions show a modest fasting-glucose signal. No demonstrated glucose-disposal or counter-regulatory mechanism follows. The powder body-fat result is a separate outcome.'),
}
def detail(r):
 out='<dl>'+''.join('<dt>'+h(k)+'</dt><dd>'+v+'</dd>' for k,v in r['body'])+'</dl>'
 return out
def render(r):
 alignment='<small>'+h(r['alignment'])+'</small>' if r['alignment'] else ''
 return f'''<article role="row" data-brs="{r['brs']}" id="{r['id']}" class="proposition">
<div class="mechanism" role="cell">{canonical(r['pm'],'',r['pm'])}{alignment}</div>
<div class="contribution" role="cell"><button type="button" class="brs-dietary-lever-trigger" aria-expanded="false" aria-controls="{r['id']}-atoms"><span aria-hidden="true" class="chevron"></span>{h(r['title'])}</button><p>{h(r['summary'])}</p></div>
<div class="provision" role="cell"><span class="mobile-label">Provision</span>{h(r['provision'])}</div>
<div class="status" role="cell"><span class="mobile-label">SEC / Status</span>{h(r['status'])}</div>
<div class="evidence" role="cell"><span class="mobile-label">Evidence</span>{numbered(r['refs'])}{'<br>'+r['links'] if r['links'] else ''}</div>
<div id="{r['id']}-atoms" class="atoms brs-dietary-lever-detail-inner" role="cell" hidden>{detail(r)}</div>
</article>'''
def group(n,title,gap):
 contained=''.join(render(r) for r in rows if r['brs']==n)
 return f'<section class="group" role="rowgroup" data-brs="{n}"><div role="row" class="group-intro"><div role="cell"><h3>BRS{n} · {h(title)}</h3><p>{h(gap)}</p></div></div>{contained}</section>'
source_list=''.join(f'<li id="ref-{n}">{link(url,label)}</li>' for n,(label,url) in enumerate(sources,1))
Path('index.html').write_text(f'''<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kimchi · Food-to-BRS pilot</title><link rel="stylesheet" href="brs-accent.css"><link rel="stylesheet" href="preview.css"><script defer src="preview.js"></script></head>
<body><main>
<header class="hero"><div><p class="eyebrow">BRAIN · Experimental food profile</p><h1>Kimchi</h1><p class="lead">What changes when cabbage ferments?</p><p>Kimchi adds another way to eat vegetables. Fermentation changes its flavour, acidity and microbial composition. A small side serving of about 30 g is a practical starting example if tolerated. Compare sodium on labels. The studies do not establish an effective serving or frequency.</p><nav aria-label="Explore the profile">{link('#nutrition','How to interpret the evidence')} · {link('#matrix','Explore the science')} · {link('review.md','Full research register')}</nav></div><img src="kimchi.webp" alt="Prepared cabbage kimchi"></header>
<section id="nutrition"><h2>One food, several biological questions</h2><p>What is measured in the jar, what changes in the stool, and what happens elsewhere in the body are different questions. Kimchi contains fermentation products. Some human trials measured stool composition or immune-cell gene expression. Neither establishes that the microbes colonise the gut or that kimchi reduces inflammation throughout the body.</p><p>Whole kimchi, capsule powder and mixed fermented-food diets are separate exposures. The tested mixed diet has an admitted BRAIN SOP for exploratory immune markers. The kimchi-specific claims below remain experimental. </p></section>
<section id="matrix"><h2>Scientific exploration</h2><p>Select an underlined exposure to see its study and limitations. The colour identifies the biological context of that row.</p>
<div role="table" aria-label="Kimchi food-to-BRS proposition matrix"><div role="row" class="matrix-header"><div role="columnheader">BRS / PM</div><div role="columnheader">Biological contribution</div><div role="columnheader">Research-informed provision</div><div role="columnheader">SEC / Status</div><div role="columnheader">Evidence</div></div>
{''.join(group(n,*v) for n,v in groups.items())}</div></section>
<section id="compatibility"><h2>Preparation and compatibility</h2><p>At the USDA reference value, 30 g contributes about 149 mg sodium and 0.48 g fibre. At 180, 210 and 300 g, the same composition would imply about 896, 1,046 and 1,494 mg sodium, respectively. These are illustrations, since the trials used different products. WHO advises adults to keep total sodium below 2,000 mg/day. {numbered([1,12])}</p><p>Follow the product’s refrigeration and use instructions. Heating or pasteurisation can change microbial viability, and an unheated product cannot be assumed to provide a standard live dose. Biogenic amines vary by product and fermentation. The reported Canadian outbreak concerns a specific contaminated batch. {numbered([10,11,13,16])}</p></section>
<section id="references"><h2>References</h2><ol>{source_list}</ol></section>
</main></body></html>''')
Path('brs-accent.css').write_bytes((ROOT/'src/css/brs-accent.css').read_bytes())
css=(ROOT/'src/css/custom.css').read_text()
start=css.index('.brs-dietary-lever-trigger {')
end=css.index('.brs-dietary-lever-foods',start)
Path('trigger.css').write_text(css[start:end])
shutil.copyfile(ROOT/'static/img/foods/kimchi/kimchi_medium.webp','kimchi.webp')
Path('propositions.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
