import React, {useEffect, useId, useRef, useState} from 'react';
import {wheelRibbon} from '@site/static/explore/food-wheel/ribbon-presentation.mjs';
import {groupFoodSubstances,pmInputDestination,systemFor,systemLabels} from './substanceModel.mjs';
import pmContext from '@site/src/data/pm-context.generated.json';
import './substance-pilot.css';

const copy = {
  'vitamin-b6': {name:'Vitamin B6', roles:{
    1:'Supports enzymes involved in dopamine, noradrenaline, serotonin and GABA synthesis.',
    2:'Supports homocysteine metabolism and its conversion towards cysteine.'}},
  iron:{name:'Iron',roles:{
    1:'Supports enzymes used to make dopamine, noradrenaline and serotonin.',
    3:'Supplies iron for catalase, an enzyme that clears hydrogen peroxide.',
    4:'Supports electron transfer and enzymes involved in making coenzyme Q.'}},
  'vitamin-b12':{name:'Vitamin B12',roles:{2:'Provides a precursor to the active cofactor that helps recycle homocysteine into methionine.'}},
  selenium:{name:'Selenium',roles:{3:'Supplies selenium for enzymes that clear peroxides and help regenerate cellular antioxidants.'}},
  zinc:{name:'Zinc',roles:{
    2:'Supports a zinc-dependent enzyme that recycles homocysteine into methionine.',
    3:'Helps maintain the structure of an antioxidant enzyme.',
    5:'Supports proteins that help maintain the intestinal barrier.',
    ecs:'Supports an enzyme involved in making lipid signals.',
    hormones:'Supports the structure of an androgen receptor domain that binds DNA.'}},
  creatine:{name:'Creatine',separateBasis:'Measured in a separate raw beef muscle sample.',roles:{4:'Cells use creatine to form phosphocreatine, a short-term energy reserve.'}},
  'indispensable-amino-acids':{name:'Indispensable amino acids',separateBasis:'Whole protein supplies amino acids the body must obtain from food.',roles:{1:'Indispensable amino acids contribute to the pool that supplies neurotransmitter precursors.'}},
  phosphorus:{name:'Phosphorus',roles:{4:'Absorbed phosphate contributes to the supply that cells use to make ATP for cellular work.'}},
  choline:{name:'Choline',roles:{1:'Supplies a building block for acetylcholine and for the phospholipids in cell membranes.'}},
};

const anchor = (id: string) => 'food-supply-' + id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
type Groups = ReturnType<typeof groupFoodSubstances>;
type Relationship = Groups[number]['rows'][number];

type MatrixSubstance = Groups[number] & {
  summaries?: Readonly<Record<string, React.ReactNode>>;
  provision?: React.ReactNode;
  supportingStudies?: readonly {id: string; title: string}[];
};

export function FoodSubstanceMatrix({groups, expandableGroups = [], order, studyRows, prospects = []}: {
  groups: readonly MatrixSubstance[];
  expandableGroups?: readonly MatrixSubstance[];
  order?: readonly string[];
  studyRows?: React.ReactNode;
  prospects?: readonly {substance: string; href: string; contribution: string}[];
}) {
  const [expanded, setExpanded] = useState(false);
  const overflowId = useId();
  const renderRows = (items: readonly MatrixSubstance[]) =>
    items.filter(group=>group.principal).sort((a,b)=>order ? order.indexOf(a.id)-order.indexOf(b.id) : 0).map(group=>{
      const systems = [...new Set<string>(group.rows.map(systemFor))];
      return <tr key={group.id} data-substance={group.id}>
        <td><strong>{group.label}</strong>{group.rows.map(row=><span id={anchor(row.id)} key={row.id} />)}</td>
        <td>{systems.map(system=>{
          const links = group.rows.filter(row=>systemFor(row)===system);
          const summary = group.summaries?.[system] ?? group.copy?.roles?.[system];
          return <p key={system} data-brs={system}><strong className="beef-system-label">{systemLabels[system]}</strong>
            {summary && <> {'—'} {summary}</>}{' ('}{links.map((row,index)=><React.Fragment key={row.id}>
              {index>0 && ', '}<a href={pmInputDestination(row)} aria-label={pmLabel(row)+' — '+group.label}>{group.rows.indexOf(row)+1}</a>
            </React.Fragment>)}{')'}</p>;
        })}
        {group.supportingStudies?.map(study => <p key={study.id}>
          <a href={'#'+study.id}>{study.title}</a>
        </p>)}
        {group.id==='zinc' && group.copy && <p>Comparison uses the highest adult reference, which varies with dietary phytate.</p>}
        </td>
        <td>{group.provision ?? (group.percent!==null ? <><strong>{group.percent}%</strong> <small>{group.basis}</small></> :
          <small>{group.copy?.servingLabel ?? (group.id==='creatine'?'Separate muscle sample':group.scaled.status==='numeric' ? Number(group.scaled.value.toPrecision(3))+' g total protein' : 'No adult reference')}</small>)}</td>
      </tr>;
    });
  return <>
    <table className="food-benefit-underlay scientific-matrix beef-substance-matrix">
    <thead><tr><th scope="col">Substance</th><th scope="col">Biological contribution</th><th scope="col">Per serving</th></tr></thead>
      <tbody>{renderRows(groups)}{studyRows}</tbody>
      {expandableGroups.length > 0 && <tbody id={overflowId} hidden={!expanded}>
        {expanded && renderRows(expandableGroups)}
      </tbody>}
      {prospects.length > 0 && <tbody>{prospects.map(prospect => <tr key={prospect.href} className="food-benefit-prospect">
        <td><strong><a href={prospect.href}>{prospect.substance}</a></strong></td>
        <td>{prospect.contribution}</td>
        <td>Prospect</td>
      </tr>)}</tbody>}
    </table>
    {expandableGroups.length > 0 && <button type="button" className="food-benefit-more"
      aria-expanded={expanded} aria-controls={overflowId} onClick={() => setExpanded(!expanded)}>
      {expanded ? 'Show fewer contributions' : `Show ${expandableGroups.length} more nutritional contributions`}
    </button>}
  </>;
}

export const beefSubstanceOrder = Object.keys(copy);

export function beefSubstanceGroups(relationships, serving) {
  return groupFoodSubstances(relationships, serving, copy);
}

export function algalOilSubstanceGroups(relationships: Parameters<typeof groupFoodSubstances>[0]) {
  return groupFoodSubstances(relationships, undefined, {
    'dha-docosahexaenoic-acid': {
      name: 'DHA', separateBasis: 'Use only formulations with documented DHA.', servingLabel: 'Check product label',
      roles: {
        1: 'Supplies a component of neuronal membranes. Evidence for changes in dendritic spines comes from animal supplementation.',
        3: 'Provides a precursor for specialised pro-resolving lipid mediators.',
        6: 'A high-dose DHA study found a change in circulating adiponectin. The response to customary servings is unknown.',
        ecs: 'Supplies the fatty acid used to make the lipid signal synaptamide.',
      },
    },
    'epa-eicosapentaenoic-acid': {
      name: 'EPA', separateBasis: 'Use only formulations with documented EPA.', servingLabel: 'EPA-containing products only',
      roles: {
        3: 'Provides a precursor for specialised pro-resolving lipid mediators.',
        ecs: 'Supplies the fatty acid used to make the lipid signal EPEA.',
      },
    },
  });
}

const views = [['major','Major contributions (10%+)'],['extended','Extended contributions (5%+)'],['all','All verified relationships']] as const;
const systemOrder = ['1','2','3','4','5','6','circadian','ecs','hormones'];
const sectorFor = (system:string) => systemOrder.indexOf(system) < 6 ? system : 'x';
const point = (r:number,a:number) => [r*Math.cos(a),r*Math.sin(a)];
const radialTransform = (r:number,a:number) => {
  const [x,y] = point(r,a);
  const flip = Math.cos(a) < 0;
  return {transform:`translate(${x} ${y}) rotate(${a*180/Math.PI+(flip?180:0)})`, flip};
};
const arc = (radius:number,start:number,end:number) => {
  const [x,y] = point(radius,start);
  const [endX,endY] = point(radius,end);
  return `M ${x} ${y} A ${radius} ${radius} 0 ${end-start>Math.PI?1:0} 1 ${endX} ${endY}`;
};
const shortPmLabels: Record<string,string> = {
  'BRS1-FM1-PM1':'Amino acids', 'BRS1-FM1-PM3':'Dopamine', 'BRS1-FM1-PM4':'Noradrenaline',
  'BRS1-FM1-PM5':'Serotonin', 'BRS1-FM2-PM6':'Acetylcholine', 'BRS1-FM4-PM9':'GABA synthesis',
  'BRS1-FM5-PM12':'Synaptic plasticity', 'BRS2-FM1-PM1':'Folate remethylation',
  'BRS2-FM1-PM2':'BHMT remethylation', 'BRS2-FM1-PM4':'Methionine cycle', 'BRS2-FM2-PM5':'Transsulfuration',
  'BRS2-FM2-PM6':'Glutathione synthesis', 'BRS3-FM2-PM4':'ROS clearance',
  'BRS3-FM2-PM5':'Lipid peroxidation', 'BRS3-FM2-PM6':'Antioxidant recycling',
  'BRS4-FM1-PM1':'Electron transport', 'BRS4-FM1-PM10':'Coenzyme Q', 'BRS4-FM1-PM3':'Creatine buffer',
  'BRS4-FM3-PM6':'Carnitine transport', 'BRS5-FM1-PM1':'Gut barrier',
  'BRS-X(ECS-PM1)':'Endocannabinoid synthesis', 'BRS-X(Hormones-PM5)':'Testosterone signalling',
  'BRS1-FM3-PM7':'Membrane DHA', 'BRS3-FM3-PM8':'Eicosanoid balance',
  'BRS6-FM4-PM8':'Adipose signalling', 'BRS-X(ECS-PM2)':'Omega-3 signalling',
  'BRS1-FM4-PM10':'Glutamate clearance', 'BRS1-FM4-PM11':'Excitotoxicity modulation',
  'BRS2-FM1-PM3':'SAM synthesis', 'BRS2-FM3-PM7':'Phospholipid synthesis',
  'BRS4-FM2-PM5':'Mitochondrial protection', 'BRS5-FM2-PM4':'Microbial turnover',
  'BRS5-FM2-PM5':'SCFA production', 'BRS5-FM3-PM7':'Vagal signalling',
  'BRS6-FM1-PM3':'Glucose disposal',
};
const pmLabel = (row:Relationship) => {
  const slug = row.pm_page.split('/').filter(Boolean).at(-1);
  const name = slug.replace(/^.*?-pm\d+-/,'').replace(/-/g,' ');
  return name[0].toUpperCase()+name.slice(1);
};
const opacity = {major:1,approved:1,extended:.46,below:.24,unquantified:.28};

function WheelMechanismLabel({label, transform, flip}: {label:string; transform:string; flip:boolean}) {
  const text = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const measure = () => setWidth(text.current?.getComputedTextLength() ?? 0);
    measure();
    document.fonts?.addEventListener('loadingdone', measure);
    return () => document.fonts?.removeEventListener('loadingdone', measure);
  }, [label]);
  return <g transform={transform}>
    {width > 0 && <line className="beef-wheel-pm-underline" aria-hidden="true"
      x1={flip ? -width : 0} x2={flip ? 0 : width} y1={10} y2={10} />}
    <text ref={text} textAnchor={flip?'end':'start'} dominantBaseline="middle">{label}</text>
  </g>;
}

function WheelInputAtoms({row}: {row: Relationship}) {
  const [result,setResult]=useState<{html:string}|{error:true}|null>(null);
  useEffect(()=>{
    const request=new AbortController();
    const url=new URL(row.pm_page.replace(/\/$/,'')+'/',window.location.origin);
    fetch(url,{signal:request.signal}).then(response=>{
      if (!response.ok) throw new Error('PM page unavailable');
      return response.text();
    }).then(page=>{
      const parser=new DOMParser();
      const pm=parser.parseFromString(page,'text/html');
      const record=pm.querySelector('script[data-pm-six-atoms]');
      const atomId=row.id.split('::')[1];
      const html=record && JSON.parse(record.textContent || '{}')[atomId];
      if (typeof html!=='string') throw new Error('PM input unavailable');
      const content=parser.parseFromString(html,'text/html').body;
      for (const link of content.querySelectorAll<HTMLAnchorElement>('a[href]')) {
        link.href=new URL(link.getAttribute('href')!,url).href;
      }
      if (!request.signal.aborted) setResult({html:content.innerHTML});
    }).catch(()=>{
      if (!request.signal.aborted) setResult({error:true});
    });
    return ()=>request.abort();
  },[row.id,row.pm_page]);
  if (!result) return <p role="status">Loading dietary input…</p>;
  if ('error' in result) return <p role="status">This dietary input could not be loaded. <a href={pmInputDestination(row)}>Open the canonical input</a>.</p>;
  return <div className="brs-dietary-lever-detail-inner" data-wheel-six-atoms={row.id}
    dangerouslySetInnerHTML={{__html:result.html}} />;
}

export function FoodBiologicalWheel({groups, foodName, servingViews = true, formulationNote, preserveOverflowAnchor = false}: {
  groups: Groups;
  foodName: string;
  servingViews?: boolean;
  formulationNote?: string;
  preserveOverflowAnchor?: boolean;
}) {
  const [view,setView]=useState<typeof views[number][0]>(servingViews ? 'major' : 'all');
  const [substance,setSubstance]=useState('');
  const [system,setSystem]=useState('');
  const [mechanism,setMechanism]=useState('');
  const [showDetails,setShowDetails]=useState(false);
  const [inputId,setInputId]=useState('');
  const inputTrigger=useRef<HTMLButtonElement>(null);
  const panelClose=useRef<HTMLButtonElement>(null);
  const dialogTitleId=useId();
  const dialog=useRef<HTMLDialogElement>(null);
  const shown=groups.filter(g=>view==='all'||g.band==='major'||g.band==='approved'||(view==='extended'&&g.band==='extended'));
  const all=shown.flatMap(group=>group.rows.map(row=>({group,row})));
  const shownSystems=systemOrder.filter(id=>all.some(({row})=>systemFor(row)===id));
  const pmRows=[...new Map(all.map(({row})=>[row.pm_page,row])).values()];
  const selected=all.filter(({group,row})=>(!substance||substance===group.id)&&(!system||system===systemFor(row))&&(!mechanism||mechanism===row.pm_page));
  const activeInput=selected.find(({row})=>row.id===inputId);
  const activeMechanism=pmRows.find(row=>row.pm_page===mechanism);
  const context=activeMechanism && pmContext.mechanisms[activeMechanism.id.split('::')[0]];
  useEffect(()=>{
    const panel=dialog.current;
    if (showDetails && context && !panel?.open) panel?.showModal();
    if ((!showDetails || !context) && panel?.open) panel.close();
  },[context,showDetails]);
  useEffect(()=>{
    if (activeInput) panelClose.current?.focus();
    else if (showDetails && inputTrigger.current) inputTrigger.current.focus();
  },[activeInput?.row.id,showDetails]);
  const closeDetails=()=>{
    if (activeInput && selected.length>1) setInputId('');
    else dialog.current?.close();
  };
  const activePms=new Set(selected.map(({row})=>row.pm_page));
  const activeGroups=new Set(selected.map(({group})=>group.id));
  const sectors=['1','2','3','4','5','6','x'].map(id=>{
    const inner=shown.filter(group=>sectorFor(systemFor(group.rows[0]))===id);
    const outer=pmRows.filter(row=>sectorFor(systemFor(row))===id)
      .sort((a,b)=>systemOrder.indexOf(systemFor(a))-systemOrder.indexOf(systemFor(b)));
    return {id,inner,outer,weight:Math.max(inner.length,outer.length)};
  }).filter(sector=>sector.weight);
  const total=sectors.reduce((sum,sector)=>sum+sector.weight,0);
  const innerAngles=new Map<string,number>(), outerAngles=new Map<string,number>();
  let cursor=-Math.PI/2;
  for (const sector of sectors) {
    const sweep=2*Math.PI*sector.weight/total;
    sector.inner.forEach((group,i)=>innerAngles.set(group.id,cursor+sweep*(i+.5)/sector.inner.length));
    sector.outer.forEach((row,i)=>outerAngles.set(row.pm_page,cursor+sweep*(i+.5)/sector.outer.length));
    cursor+=sweep;
  }
  const innerRadius=160, outerRadius=262;
  const selectSubstance=(id:string)=>{setSubstance(id);setSystem('');setMechanism('');};
  const selectMechanism=(page:string)=>{setMechanism(page);setSubstance('');setSystem('');setInputId('');setShowDetails(true);};
  const reset=()=>{setView('all');selectSubstance('');};
  return <section className="beef-biological-chord" id="biological-chord" aria-labelledby="biological-exploration">
    <h3 id="biological-exploration">Explore the Evidence</h3>
    {preserveOverflowAnchor && <span id="additional-nutritional-contributions" />}
    <p>Select a substance or a mechanism to isolate its connections and see its verified inputs. The inner rim places each substance with its first verified system. The outer rim groups physiological mechanisms by system.  {servingViews && 'Line opacity reflects serving provision.'}</p>
    {formulationNote && <p>{formulationNote}</p>}
    <div className="beef-chord-controls">
      {servingViews && <label>View <select value={view} onChange={event=>{setView(event.target.value as typeof view);selectSubstance('');}}>
        {views.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>}
      <label>Substance <select value={substance} onChange={event=>selectSubstance(event.target.value)}><option value="">All substances</option>
        {shown.map(group=><option key={group.id} value={group.id}>{group.label}</option>)}</select></label>
      <label>Biological system <select value={system} onChange={event=>{setSystem(event.target.value);setMechanism('');}}><option value="">All systems</option>
        {shownSystems.map(id=><option key={id} value={id}>{systemLabels[id]}</option>)}</select></label>
      <button className="beef-wheel-reset" type="button" onClick={reset}>Show All</button>
    </div>
    <p aria-live="polite">{selected.length} of {all.length} verified connections in this view.</p>
    <div className="beef-wheel-scroll" role="region" aria-label={`Two-ring ${foodName} wheel`} tabIndex={0}>
    <svg viewBox="-425 -425 850 850" aria-label="Substances on the inner rim, physiological mechanisms on the outer rim">
      <circle r={innerRadius} className="beef-wheel-rim"/><circle r={outerRadius} className="beef-wheel-rim"/>
      {selected.map(({group,row})=><path key={row.id} data-pm-edge={row.id} data-brs={systemFor(row)}
        d={wheelRibbon(outerAngles.get(row.pm_page),innerAngles.get(group.id),outerRadius,innerRadius)}
        fill="none" stroke="var(--brs-accent-identity)" strokeWidth={2} opacity={servingViews ? opacity[group.band] : 1}/>)}
      {pmRows.map(row=>{
        const a=outerAngles.get(row.pm_page), step=Math.PI/total*.68;
        const label=radialTransform(outerRadius+13,a);
        const activate=()=>selectMechanism(row.pm_page);
        return <g key={row.pm_page} data-brs={systemFor(row)} data-wheel-pm={row.pm_page}
          className="beef-wheel-mechanism" role="button" tabIndex={0} aria-label={pmLabel(row)}
          aria-pressed={mechanism===row.pm_page} opacity={activePms.has(row.pm_page)?1:.28}
          onClick={activate} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}}}>
          <title>{pmLabel(row)}</title>
          <path d={arc(outerRadius,a-step,a+step)} className="beef-wheel-segment" />
          <path d={arc(outerRadius,a-step,a+step)} className="beef-wheel-mechanism-target" />
          <WheelMechanismLabel {...label} label={shortPmLabels[row.id.split('::')[0]] ?? pmLabel(row)} />
        </g>;
      })}
      {shown.map(group=>{
        const a=innerAngles.get(group.id);
        const label=radialTransform(innerRadius-12,a);
        const endpoint=point(innerRadius,a);
        const lines=group.label==='Indispensable amino acids'?['Indispensable','amino acids']:[group.label];
        const activate=()=>selectSubstance(substance===group.id?'':group.id);
        return <g key={group.id} data-brs={systemFor(group.rows[0])} data-wheel-substance={group.id}
          className="beef-wheel-substance" role="button" tabIndex={0} aria-label={group.label}
          aria-pressed={substance===group.id} opacity={activeGroups.has(group.id)?1:.35}
          onClick={activate} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}}}>
          <circle cx={endpoint[0]} cy={endpoint[1]} r={8} fill="var(--brs-accent-identity)" />
          <g transform={label.transform}>
            <rect x={label.flip?-3:-126} y={-17} width={129} height={34} rx={4} />
            <text textAnchor={label.flip?'start':'end'} dominantBaseline="middle">
              {lines.map((line,i)=><tspan key={line} x={0} y={(i-(lines.length-1)/2)*14}>{line}</tspan>)}
            </text>
          </g>
        </g>;
      })}
      <circle r={servingViews ? 29 : 40} className="beef-chord-node"/><text dominantBaseline="middle" textAnchor="middle">{foodName}</text>
    </svg>
    </div>
    <dialog ref={dialog} className="beef-wheel-context" aria-labelledby={dialogTitleId} onClose={()=>{setShowDetails(false);setInputId('');inputTrigger.current=null;}}
      onCancel={event=>{if(activeInput && selected.length>1){event.preventDefault();closeDetails();}}}>
      {context && activeMechanism && <>
        <header className="beef-wheel-context-header">
          <h4 id={dialogTitleId}>{activeInput?.group.label ?? context.title}</h4>
          <button ref={panelClose} className="beef-wheel-reset" type="button" onClick={closeDetails}>Close</button>
        </header>
        <p data-brs={systemFor(activeMechanism)} className="beef-wheel-context-system">
          {pmContext.systems[context.group]}
        </p>
        {activeInput && <WheelInputAtoms key={activeInput.row.id} row={activeInput.row} />}
        <div hidden={Boolean(activeInput)}>
          <p className="beef-wheel-mission">{context.mission}</p>
          <h5>Substances in {foodName}</h5>
          <ul>{selected.map(({group,row})=><li key={row.id} data-brs={systemFor(row)}>
            <button type="button" className="brs-dietary-lever-trigger" data-wheel-input={row.id}
              onClick={event=>{inputTrigger.current=event.currentTarget;setInputId(row.id);}}>{group.label}</button>
            {formulationNote && <small className="food-wheel-material">{[...new Set<string>(row.foods.map(target=>target.material))].join('; ')}</small>}
          </li>)}</ul>
        </div>
      </>}
    </dialog>
    {!showDetails && <details open={Boolean(substance||system||mechanism)}>
      <summary>Physiological mechanisms and exact inputs</summary>
      <ul>{selected.map(({group,row})=><li key={row.id} data-brs={systemFor(row)}>
        <a href={pmInputDestination(row)}>{pmLabel(row)} — {group.label}</a>
      </li>)}</ul>
    </details>}
  </section>;
}
