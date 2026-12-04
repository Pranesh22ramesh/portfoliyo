'use client';

import Image from 'next/image';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { credentials } from '@/lib/portfolio';

export function ExploreWork({children}:{children:ReactNode}){
  const motion=useRef<{x:number;y:number;enabled:boolean}|null>(null);

  function enter(event:PointerEvent<HTMLAnchorElement>){
    const {left,top,width,height}=event.currentTarget.getBoundingClientRect();
    motion.current={x:left+width/2,y:top+height/2,enabled:event.pointerType==='mouse'&&
      matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches};
  }

  function move(event:PointerEvent<HTMLAnchorElement>){
    if(!motion.current?.enabled)return;
    const {x,y}=motion.current;
    event.currentTarget.style.setProperty('--magnet-x',`${(event.clientX-x)*0.11}px`);
    event.currentTarget.style.setProperty('--magnet-y',`${(event.clientY-y)*0.18}px`);
  }

  function leave(event:PointerEvent<HTMLAnchorElement>){
    motion.current=null;
    event.currentTarget.style.removeProperty('--magnet-x');
    event.currentTarget.style.removeProperty('--magnet-y');
  }

  return <a className="folio-button folio-magnet" href="#work" onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>Explore my work {children}</a>;
}

export function ThemeToggle(){
  const [dark,setDark]=useState(false);
  useEffect(()=>{
    setDark(document.documentElement.dataset.folioTheme==='dark');
  },[]);
  function toggle(){
    const next=dark?'light':'dark';
    setDark(!dark);
    document.documentElement.dataset.folioTheme=next;
    try{localStorage.setItem('portfolio-color-scheme',next);}catch{/* Storage can be unavailable. */}
  }
  return <button className="folio-theme" type="button" aria-label="Dark theme" aria-pressed={dark} onClick={toggle}>{dark?<Sun size={17} aria-hidden="true"/>:<Moon size={17} aria-hidden="true"/>}</button>;
}

const issuers=Array.from(new Set(credentials.map(item=>item.issuer)));

export function CredentialGallery(){
  const [issuer,setIssuer]=useState('all');
  const shown=issuer==='all'?credentials:credentials.filter(item=>item.issuer===issuer);
  return <>
    <label className="folio-filter">Filter by issuer <select value={issuer} onChange={event=>setIssuer(event.target.value)}><option value="all">All issuers</option>{issuers.map(item=><option key={item}>{item}</option>)}</select></label>
    <div className="folio-credentials" aria-live="polite">
      {shown.map(item=><article className="folio-credential" key={item.id}>
        <a href={'/credentials/'+item.id} aria-label={'View '+item.title}><Image src={'/certificates/thumbs/'+item.id+'.webp'} alt="" width={640} height={400} sizes="(max-width: 560px) 90vw, 350px"/></a>
        <div><p className="folio-meta">{item.issuer} · {item.date}</p><h3><a href={'/credentials/'+item.id}>{item.title}</a></h3>{item.verify&&<a className="folio-underlined" href={item.verify}>Issuer verification</a>}</div>
      </article>)}
    </div>
  </>;
}
