'use client';

import { useState } from 'react';

type SkillGroups=typeof import('@/lib/portfolio').skillGroups;
const points=[{x:105,y:30},{x:194,y:72},{x:224,y:160},{x:180,y:243},{x:89,y:267},{x:24,y:203},{x:24,y:105},{x:84,y:158}];

export function SkillConstellation({groups}:{groups:SkillGroups}){
  const [active,setActive]=useState(0);
  const group=groups[active];
  const center={x:118,y:150};
  return <div className="skill-constellation">
    <div className="skill-orbit-wrap">
      <svg viewBox="0 0 252 300" className="skill-orbit" role="img" aria-labelledby="skill-graphic-title skill-graphic-desc">
        <title id="skill-graphic-title">Interactive map of eight software disciplines</title>
        <desc id="skill-graphic-desc">Select a numbered discipline. Lines connect each area to the central PR mark to represent a shared software toolkit.</desc>
        <circle cx={center.x} cy={center.y} r="112" fill="none" stroke="currentColor" strokeOpacity=".13"/>
        <circle cx={center.x} cy={center.y} r="76" fill="none" stroke="currentColor" strokeOpacity=".24" strokeDasharray="1 5"/>
        {points.map((p,i)=><g key={i}><path d={`M${p.x} ${p.y}L${center.x} ${center.y}`} stroke={i===active?'#ef5136':'currentColor'} strokeOpacity={i===active?'.82':'.24'} strokeWidth={i===active?1.5:1}/><circle cx={p.x} cy={p.y} r={i===active?8:4} fill={i===active?'#ef5136':'#e9e4d9'} stroke="#171918" strokeWidth="2"/></g>)}
        <circle cx={center.x} cy={center.y} r="32" fill="#ef5136"/><text x={center.x} y={center.y+6} textAnchor="middle" className="skill-orbit-mark">PR</text>
      </svg>
      <p className="folio-eyebrow">A CONNECTED TOOLKIT</p>
    </div>
    <div className="skill-select">
      <div className="skill-tabs" role="group" aria-label="Choose a technical discipline">{groups.map((item,index)=><button type="button" key={item.title} aria-pressed={index===active} onClick={()=>setActive(index)}><span>0{index+1}</span>{item.title}</button>)}</div>
      <div className="skill-detail" aria-live="polite" aria-atomic="true" key={group.title}><p className="folio-eyebrow">DISCIPLINE 0{active+1}</p><h3>{group.title}</h3><ul>{group.skills.map(skill=><li key={skill}>{skill}</li>)}</ul></div>
    </div>
  </div>;
}
