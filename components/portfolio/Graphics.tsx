import { projects } from '@/lib/portfolio';

const diagrams:Record<string,{eyebrow:string;nodes:string[];note:string;accent:number}>={
  forensiq:{eyebrow:'EVIDENCE REVIEW / SIH 2025',nodes:['INTAKE','INTEGRITY','ANALYSIS','REPORT'],note:'DVR / NVR · MULTI-VENDOR',accent:1},
  api_downtime_anlyzes:{eyebrow:'OBSERVABILITY / MODEL FLOW',nodes:['PROBE','FEATURES','ANOMALY','ALERT'],note:'TIME-SERIES · LSTM / AUTOENCODER',accent:2},
  rice_shop_amount_notebook:{eyebrow:'FIELD OPERATIONS / MOBILE',nodes:['ORDER','COLLECT','RECONCILE','REPORT'],note:'EXPO · JWT · DAILY TOTALS',accent:3},
  'sign-language-translator':{eyebrow:'LIVE INFERENCE / PROTOTYPE',nodes:['CAPTURE','VISION','INFERENCE','FEEDBACK'],note:'OPENCV · TENSORFLOW · DJANGO',accent:2},
};

export function ProjectDiagram({id}:{id:string}){
  const project=projects.find(p=>p.id===id);
  const diagram=diagrams[id]??diagrams.forensiq;
  return <svg className="project-diagram" viewBox="0 0 760 440" role="img" aria-label={`Original architecture illustration for ${project?.title??'project'}: ${diagram.nodes.join(' to ')}`}>
    <defs><pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth=".6"/></pattern><marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#ef5136"/></marker></defs>
    <path d="M18 18H742V422H18z" fill={`url(#grid-${id})`}/>
    <text x="42" y="55" className="diagram-label">{diagram.eyebrow}</text>
    <text x="718" y="55" className="diagram-label" textAnchor="end">PR / 0{diagram.accent}</text>
    <path d="M66 207H694" className="diagram-path" markerEnd={`url(#arrow-${id})`}/>
    {diagram.nodes.map((node,index)=>{
      const x=82+index*198;
      const active=index===diagram.accent%diagram.nodes.length;
      return <g key={node} className={active?'diagram-node diagram-node-active':'diagram-node'} transform={`translate(${x} 207)`}>
        <circle r="43"/><circle r="31" className="diagram-node-inner"/><path d="M-10 0h20M0-10v20" className="diagram-plus"/>
        <text x="0" y="77" textAnchor="middle" className="diagram-step">0{index+1} / {node}</text>
      </g>;
    })}
    <path d="M42 352H718M42 361H180M584 361H718" className="diagram-rule"/>
    <text x="42" y="397" className="diagram-label">{diagram.note}</text>
    <text x="718" y="397" textAnchor="end" className="diagram-label">A SYSTEMS VIEW</text>
  </svg>;
}

export function ResearchDiagram(){
  return <svg className="research-diagram" viewBox="0 0 620 360" role="img" aria-labelledby="research-flow-title research-flow-description">
    <title id="research-flow-title">Package risk study evaluation flow</title>
    <desc id="research-flow-description">Release comparisons are described by 60 features, assembled into 240 package inputs, and scored with a fixed random forest and boosted-tree ensemble. Package-grouped and dated holdout protocols evaluate generalization.</desc>
    <defs><marker id="research-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#ef5136"/></marker></defs>
    <path d="M72 95H548M72 173H548M72 251H548" stroke="currentColor" strokeOpacity=".1"/>
    <text x="28" y="54" className="research-number">01</text><text x="28" y="132" className="research-number">02</text><text x="28" y="210" className="research-number">03</text><text x="28" y="288" className="research-number">04</text>
    <g className="research-step"><rect x="72" y="34" width="145" height="42"/><text x="144" y="60" textAnchor="middle">RELEASE PAIRS</text><path d="M217 55H273" markerEnd="url(#research-arrow)"/></g>
    <g className="research-step"><rect x="274" y="34" width="145" height="42"/><text x="346" y="60" textAnchor="middle">60 FEATURES</text><path d="M419 55H475" markerEnd="url(#research-arrow)"/></g>
    <g className="research-step"><rect x="476" y="34" width="103" height="42"/><text x="527" y="60" textAnchor="middle">240 INPUTS</text></g>
    <g className="research-step"><rect x="72" y="112" width="212" height="42"/><text x="178" y="138" textAnchor="middle">PACKAGE GROUPING</text><path d="M284 133H344" markerEnd="url(#research-arrow)"/></g>
    <g className="research-step"><rect x="346" y="112" width="233" height="42"/><text x="462" y="138" textAnchor="middle">SHARED-VECTOR GROUPING</text></g>
    <g className="research-step"><rect x="72" y="190" width="212" height="42"/><text x="178" y="216" textAnchor="middle">DATED HOLDOUT</text><path d="M284 211H344" markerEnd="url(#research-arrow)"/></g>
    <g className="research-step"><rect x="346" y="190" width="233" height="42"/><text x="462" y="216" textAnchor="middle">WITHIN-PACKAGE RANKING</text></g>
    <g className="research-model"><rect x="72" y="268" width="507" height="56"/><path d="M180 268v56M452 268v56"/><text x="126" y="302" textAnchor="middle">FIXED FEATURES</text><text x="316" y="293" textAnchor="middle">RANDOM FOREST</text><text x="316" y="311" textAnchor="middle">+ BOOSTED TREES</text><text x="514" y="302" textAnchor="middle">PROTOCOL-SPECIFIC SCORES</text></g>
  </svg>;
}
