import { projects } from '@/lib/portfolio';

const diagrams: Record<string, { nodes: string[]; accent: number }> = {
  forensiq: { nodes: ['Intake', 'Integrity', 'Analysis', 'Report'], accent: 1 },
  api_downtime_anlyzes: { nodes: ['Probe', 'Features', 'Anomaly', 'Alert'], accent: 2 },
  rice_shop_amount_notebook: { nodes: ['Order', 'Collect', 'Reconcile', 'Report'], accent: 3 },
  'sign-language-translator': { nodes: ['Capture', 'Vision', 'Inference', 'Feedback'], accent: 2 },
};

export function ProjectDiagram({ id }: { id: string }) {
  const project = projects.find(item => item.id === id);
  const diagram = diagrams[id] ?? diagrams.forensiq;
  const nodes = [103, 288, 472, 657];

  return (
    <svg className="project-diagram" viewBox="0 0 760 428" role="img" aria-label={'Architecture illustration for ' + (project?.title ?? 'project') + ': ' + diagram.nodes.join(' to ')}>
      <defs>
        <pattern id={'grid-' + id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="currentColor" strokeOpacity=".11" />
        </pattern>
        <marker id={'arrow-' + id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 10 5 0 10z" fill="#caed93" />
        </marker>
      </defs>
      <rect x="22" y="22" width="716" height="384" fill={'url(#grid-' + id + ')'} />
      <path d="M22 54V22h32m652 0h32v32M22 374v32h32m652 0h32v-32" className="diagram-rule" />
      {diagram.nodes.map((node, index) => (
        <g key={node} className={index === diagram.accent ? 'diagram-node diagram-node-active' : 'diagram-node'} transform={'translate(' + nodes[index] + ' 193)'}>
          {index < diagram.nodes.length - 1 && <path d="M47 0h85" className="diagram-path" markerEnd={'url(#arrow-' + id + ')'} />}
          <circle r="44" />
          <circle r="31" className="diagram-node-inner" />
          <path d="M-9 0h18M0-9v18" className="diagram-plus" />
          <text y="91" textAnchor="middle" className="diagram-step">{node}</text>
        </g>
      ))}
    </svg>
  );
}

export function ResearchDiagram(){
  return <svg className="research-diagram" viewBox="0 0 620 360" role="img" aria-labelledby="research-flow-title research-flow-description">
    <title id="research-flow-title">Package risk study evaluation flow</title>
    <desc id="research-flow-description">Release comparisons are described by 60 features, assembled into 240 package inputs, and scored with a fixed random forest and boosted-tree ensemble. Package-grouped and dated holdout protocols evaluate generalization.</desc>
    <defs><marker id="research-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker></defs>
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
