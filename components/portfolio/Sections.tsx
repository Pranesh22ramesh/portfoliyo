import { ArrowUpRight, Braces, BrainCircuit, Cloud, Database, PanelsTopLeft, Server, ShieldCheck, Wrench } from 'lucide-react';
import Image from 'next/image';
import { additionalTraining, awards, education, experience, projectLink, projects, research, skillGroups } from '@/lib/portfolio';
import { CredentialGallery } from './Controls';

export function ProjectList({featured}:{featured:string}){
  return <div className="folio-project-list">{projects.filter(project=>project.id!==featured).map(project=>{
    const link=projectLink(project);
    const actions=<div className="folio-project-actions"><a href={'/projects/'+project.id} aria-label={'Read '+project.title+' case study'}>Case study <ArrowUpRight size={16} aria-hidden="true"/></a>{link&&<a href={link.href} aria-label={link.label+' for '+project.title}>{link.label} <ArrowUpRight size={16} aria-hidden="true"/></a>}</div>;
    return <article key={project.id} className={project.image?'folio-project-visual':undefined}>
    <div><p className="folio-meta">{project.stack}</p><h3><a href={'/projects/'+project.id}>{project.title}</a></h3><p>{project.solution}</p>
      {project.image&&actions}
    </div>
    {project.image?<figure><Image src={project.image} alt={project.imageAlt??project.title} width={1100} height={703} sizes="(max-width: 700px) 90vw, 420px"/><figcaption>{project.imageCaption}</figcaption></figure>:actions}
  </article>;
  })}</div>;
}

export function Career(){
  return <section id="experience" className="folio-section folio-split" aria-labelledby="experience-title">
    <div><p className="folio-eyebrow">BACKGROUND</p><h2 id="experience-title">Experience<span className="folio-period">.</span></h2><p className="folio-section-copy">I’m looking for a software engineering role where I can build dependable products and keep growing across the stack.</p>
      <aside className="folio-education" aria-labelledby="education-title"><p className="folio-eyebrow">EDUCATION</p><h3 id="education-title">{education.degree}</h3><p>{education.college}</p><p>{education.dates} · CGPA <strong>{education.cgpa}</strong></p><p className="folio-secondary">{education.coursework}</p><p className="folio-secondary">Higher Secondary Certificate · {education.school} · 2023</p></aside>
    </div>
    <div className="folio-timeline">
      <article><p className="folio-meta">MAY–NOVEMBER 2026 · PAST INTERNSHIP</p><h3>{experience[0].title}</h3><p><strong>JAC MediaLand</strong></p><p>Completed a six-month full stack development internship and participated in assigned development projects.</p></article>
      <article><p className="folio-meta">PAST INTERNSHIP</p><h3>{experience[1].title}</h3><p><strong>{experience[1].description}</strong></p><p>Software development internship. The public Certificate Generator case study documents the intern records and verification workflow.</p><a className="folio-underlined" href="/projects/Certificate_Generator">Certificate Generator case study</a></article>
    </div>
  </section>;
}

const skillIcons={
  Languages:Braces,
  'Frontend & mobile':PanelsTopLeft,
  'Backend & APIs':Server,
  Databases:Database,
  'Cloud & DevOps':Cloud,
  'AI & machine learning':BrainCircuit,
  'Testing & security':ShieldCheck,
  'Tools & methods':Wrench,
};

export function Skills(){
  return <section id="skills" className="folio-section" aria-labelledby="skills-title"><div className="folio-section-head"><div><p className="folio-eyebrow">TOOLKIT</p><h2 id="skills-title">Technical skills<span className="folio-period">.</span></h2></div></div><dl className="folio-skills">{skillGroups.map(group=>{
    const Icon=skillIcons[group.title as keyof typeof skillIcons];
    return <div key={group.title}><dt>{Icon&&<Icon size={18} aria-hidden="true"/>}{group.title}</dt><dd>{group.skills.join(' · ')}</dd></div>;
  })}</dl></section>;
}

export function Research(){
  return <section id="research" className="folio-section" aria-labelledby="research-title">
    <div className="folio-section-head"><div><p className="folio-eyebrow">SOFTWARE SUPPLY CHAIN</p><h2 id="research-title">Research<span className="folio-period">.</span></h2></div><p>How much can a software package risk score tell you about a particular release?</p></div>
    <article className="folio-research">
      <div><p className="folio-meta">MANUSCRIPT · PUBLICATION UNCONFIRMED</p><h3>{research.title}</h3><p><strong>{research.authors}</strong></p><p>{research.description}</p><p>{research.method}</p><a className="folio-underlined" href={research.repo}>Earlier implementation on GitHub <ArrowUpRight size={15} aria-hidden="true"/></a></div>
      <figure aria-labelledby="research-chart"><figcaption id="research-chart">ROC-AUC by evaluation protocol</figcaption><dl>{research.results.map(([label,value])=><div key={label}><dt>{label}</dt><dd><span className="folio-bar" style={{width:(value*100)+'%'}} aria-hidden="true"/><strong>{value.toFixed(3)}</strong></dd></div>)}</dl><p>Within-package concordance was <strong>0.600</strong> across 122 packages. The conditional 95% interval was 0.541–0.658.</p></figure>
      <ol className="folio-flow" aria-label="Research model architecture"><li>Release comparisons</li><li>60 features per release</li><li>240 package inputs</li><li>Random forest and boosted trees</li></ol>
      <div className="folio-limit"><h4>Limitations</h4><p>{research.limitations}</p></div>
    </article>
  </section>;
}

export function Recognition(){
  return <>
    <section id="credentials" className="folio-section" aria-labelledby="credential-title"><div className="folio-section-head"><div><p className="folio-eyebrow">TRAINING</p><h2 id="credential-title">Certifications<span className="folio-period">.</span></h2></div></div><CredentialGallery/><p className="folio-training"><strong>Additional training</strong> {additionalTraining.map(course=>`${course.title}, ${course.provider} (${course.year})`).join(' · ')}</p></section>
    <section id="achievements" className="folio-section folio-split" aria-labelledby="achievement-title"><div><p className="folio-eyebrow">COMMUNITY</p><h2 id="achievement-title">Achievements<span className="folio-period">.</span></h2></div><div className="folio-awards"><ul>{awards.map(item=><li key={item}>{item}</li>)}</ul><h3>Campus leadership</h3><p>{experience[2].description}</p></div></section>
  </>;
}
