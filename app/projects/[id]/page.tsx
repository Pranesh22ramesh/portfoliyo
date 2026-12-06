import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { github, projects } from '@/lib/portfolio';
import { caseStudies } from '@/lib/project-case-studies';
import { ProjectDiagram } from '@/components/portfolio/Graphics';
import '../../portfolio.css';

const aliases:Record<string,string>={'certificate-generator':'Certificate_Generator'};
function find(id:string){return projects.find(p=>p.id.toLowerCase()===(aliases[id.toLowerCase()]??id).toLowerCase());}
export function generateStaticParams(){return projects.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){
  const project=find((await params).id);
  return project?{title:project.title,description:project.solution,alternates:{canonical:'/projects/'+project.id}}:{title:'Project'};
}

export default async function Project({params}:{params:Promise<{id:string}>}){
  const p=find((await params).id);
  if(!p)notFound();
  const study=caseStudies[p.id];
  return <div className="folio"><main className="folio-wrap folio-detail">
    <a href="/#work" className="folio-text-link"><ArrowLeft size={17} aria-hidden="true"/> Back to selected work</a>
    <p className="folio-eyebrow">CASE STUDY · {study.stage}</p><h1>{p.title}<span className="folio-period">.</span></h1><p className="folio-meta">{p.stack}</p>
    <div className="folio-actions">{p.demo&&<a className="folio-button" href={p.demo}>Open hosted sign-in <ArrowUpRight size={17} aria-hidden="true"/></a>}{p.repo&&<a className="folio-text-link" href={github+'/'+p.repo}>View GitHub repository <ArrowUpRight size={17} aria-hidden="true"/></a>}</div>
    {p.image?<figure className="folio-feature-image"><Image src={p.image} width={1100} height={705} alt={p.imageAlt??p.title} priority/><figcaption>{p.imageCaption}</figcaption></figure>:<><ProjectDiagram id={p.id}/><p className="folio-meta">Original architecture illustration; no public product screenshot was supplied.</p></>}
    <div className="folio-case-study">
      {[['Problem',p.problem],['Solution',p.solution],['My contribution',study.contribution],['Implementation challenge',study.challenge],['Architecture',p.architecture],['Testing and evidence',study.checks],['Outcome',p.result]].map(([title,body])=><article key={title}><h2>{title}</h2><p>{body}</p></article>)}
    </div>
    <ol className="folio-flow" aria-label="Architecture flow">{study.flow.map(item=><li key={item}>{item}</li>)}</ol>
  </main></div>;
}
