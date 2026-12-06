import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { additionalTraining, awards, education, experience, projectLink, projects, research, skillGroups } from '@/lib/portfolio';
import { CredentialGallery } from './Controls';
import { ProjectDiagram, ResearchDiagram } from './Graphics';
import { SkillConstellation } from './SkillConstellation';

export function ProjectList({featured}:{featured:string}){
  return <div className="folio-project-list">{projects.filter(project=>project.id!==featured).map(project=>{
    const link=projectLink(project);
    const number=String(projects.indexOf(project)+1).padStart(2,'0');
    const projectType=project.id==='Certificate_Generator'?'INTERNSHIP PROJECT':'INDEPENDENT PROJECT';
    return <article key={project.id} className="project-row" data-motion="reveal">
      <figure className="project-row-art">
        {project.image ? <div className={`device-set ${project.id === 'Certificate_Generator' ? 'device-laptop' : 'device-monitor'}`}>
          <div className="device-screen">
            <Image src={project.image} alt={project.imageAlt ?? project.title} width={1100} height={703} sizes="(max-width: 767px) 86vw, 49vw"/>
          </div>
          <div className="device-base" aria-hidden="true"/>
        </div> : <ProjectDiagram id={project.id}/>}
        <figcaption><span>{project.imageCaption??'SYSTEM DIAGRAM · ORIGINAL VECTOR'}</span><span>{number} / 06</span></figcaption>
      </figure>
      <div className="project-row-copy"><p className="folio-eyebrow">PROJECT {number} <span>·</span> {projectType}</p><h3><a href={'/projects/'+project.id}>{project.title}<ArrowUpRight size={21} aria-hidden="true"/></a></h3><p className="project-row-desc">{project.solution}</p><p className="project-stack">{project.stack}</p><div className="folio-actions"><a className="folio-feature-link" href={'/projects/'+project.id}>Read case study <ArrowUpRight size={15} aria-hidden="true"/></a>{link&&<a className="folio-text-link" href={link.href} aria-label={link.label+' for '+project.title}>{link.label} <ArrowUpRight size={15} aria-hidden="true"/></a>}</div></div>
    </article>;
  })}</div>;
}

export function Career(){
  return <section id="experience" className="folio-section folio-experience folio-wrap" aria-labelledby="experience-title">
    <div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">03 — EXPERIENCE & EDUCATION</p><h2 id="experience-title">Learning<br/>by <em>building.</em></h2></div><p>Software development internships alongside a five-year integrated software systems degree.</p></div>
    <div className="experience-grid">
      <div className="folio-education" aria-labelledby="education-title"><p className="folio-eyebrow">EDUCATION · {education.dates}</p><h3 id="education-title">{education.degree}</h3><p>{education.college}, Perundurai</p><p className="education-score"><strong>7.18</strong><span> / 10 CGPA</span></p><p className="folio-secondary">{education.coursework}</p><p className="folio-secondary">Higher Secondary Certificate · {education.school} · 2023</p></div>
      <div className="folio-timeline" aria-label="Past internship timeline">
        <article data-motion="reveal"><span className="timeline-index">01</span><div><p className="folio-eyebrow">MAY—NOVEMBER 2026 · COMPLETED</p><h3>{experience[0].title}</h3><p className="timeline-company">JAC MediaLand</p><p>Contributed to assigned full stack development work during a six-month internship.</p></div></article>
        <article data-motion="reveal"><span className="timeline-index">02</span><div><p className="folio-eyebrow">COMPLETED · PAST INTERNSHIP</p><h3>{experience[1].title}</h3><p className="timeline-company">Twincord</p><p>Worked on software development; Certificate Generator documents the intern-record and verification workflow.</p><a className="folio-text-link" href="/projects/Certificate_Generator">See the case study <ArrowUpRight size={15} aria-hidden="true"/></a></div></article>
      </div>
    </div>
  </section>;
}

export function Skills(){
  return <section id="skills" className="folio-section folio-skills-section folio-dark" aria-labelledby="skills-title"><div className="folio-wrap"><div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">04 — TECHNICAL ECOSYSTEM</p><h2 id="skills-title">Tools for<br/><em>the whole stack.</em></h2></div><p>Choose a discipline to explore technologies used across projects and coursework.</p></div><SkillConstellation groups={skillGroups}/></div></section>;
}

export function Research(){
  return <section id="research" className="folio-section folio-research-section folio-wrap" aria-labelledby="research-title">
    <div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">05 — SOFTWARE SUPPLY CHAIN</p><h2 id="research-title">Risk, put<br/><em>in context.</em></h2></div><p>An empirical study of what package-risk scores learn—and the limits of what they can tell us.</p></div>
    <article className="folio-research" data-motion="reveal">
      <div className="research-heading"><p className="folio-eyebrow">RESEARCH MANUSCRIPT · PUBLICATION UNCONFIRMED</p><h3>{research.title}</h3><p className="research-byline">{research.authors}</p><p>{research.description}</p></div>
      <div className="research-evidence"><h4>Evaluation results <span>ROC-AUC</span></h4><dl>{research.results.map(([label,value])=><div key={label}><dt>{label}</dt><dd><span className="folio-bar" style={{width:(value*100)+'%'}} aria-hidden="true"/><strong>{value.toFixed(3)}</strong></dd></div>)}</dl><p>Within-package concordance: <strong>0.600</strong> across 122 packages · conditional 95% interval: 0.541—0.658.</p></div>
      <div className="research-diagram-wrap"><p className="folio-eyebrow">METHOD · 615 RELEASE COMPARISONS / 180 PACKAGES</p><ResearchDiagram/></div>
      <div className="research-method"><h4>Evaluation design</h4><p>{research.method}</p><a className="folio-text-link" href={research.repo}>Read the earlier implementation <ArrowUpRight size={15} aria-hidden="true"/></a></div>
      <div className="folio-limit"><h4>Limits of the result</h4><p>{research.limitations}</p></div>
    </article>
  </section>;
}

export function Recognition(){
  return <>
    <section id="credentials" className="folio-section folio-credentials-section folio-dark" aria-labelledby="credential-title"><div className="folio-wrap"><div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">06 — VERIFIED LEARNING</p><h2 id="credential-title">Proof of<br/><em>curiosity.</em></h2></div><p>Issuer-provided certificates and badges. Open an original for a larger, readable preview.</p></div><CredentialGallery/><p className="folio-training"><strong>Additional training</strong> {additionalTraining.map(course=>`${course.title}, ${course.provider} (${course.year})`).join(' · ')}</p></div></section>
    <section id="achievements" className="folio-section folio-achievements folio-wrap" aria-labelledby="achievement-title"><div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">07 — COMMUNITY & RECOGNITION</p><h2 id="achievement-title">Beyond<br/><em>the build.</em></h2></div><p>Learning in public, contributing to campus groups and competing with teams.</p></div><div className="folio-awards"><ol>{awards.map((item,index)=><li key={item} data-motion="reveal"><span>0{index+1}</span><p>{item}</p><ArrowUpRight size={17} aria-hidden="true"/></li>)}</ol><aside><p className="folio-eyebrow">CAMPUS LEADERSHIP</p><h3>Make room<br/>for the team.</h3><p>{experience[2].description}</p></aside></div></section>
  </>;
}
