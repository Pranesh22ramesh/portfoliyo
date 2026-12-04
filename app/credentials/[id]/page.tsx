import Image from 'next/image';
import { CredentialPreview } from '@/components/city/CredentialPreview';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { credentials } from '@/lib/portfolio';
import '../../world.css';
import '../../portfolio.css';

export function generateStaticParams(){return credentials.map(c=>({id:c.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;return {title:credentials.find(c=>c.id===id)?.title??'Credential'};}
export default async function Credential({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const c=credentials.find(c=>c.id===id);
  if(!c)notFound();
  return <div className="folio"><main className="folio-wrap folio-detail">
    <a className="folio-text-link" href="/#credentials"><ArrowLeft size={17} aria-hidden="true"/> Back to certifications</a>
    <h1>{c.title}<span className="folio-period">.</span></h1><p className="folio-meta">{c.issuer} · {c.date}</p>
    <div className="folio-actions">{c.verify&&<a className="folio-button" href={c.verify}>Verify credential <ArrowUpRight size={17} aria-hidden="true"/></a>}{c.badge&&<Image src={c.badge} width={66} height={66} alt={c.title+' issuer badge'}/>}</div>
    <CredentialPreview asset={c.asset} title={c.title+' credential issued by '+c.issuer}/>
  </main></div>;
}
