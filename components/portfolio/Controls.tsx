'use client';

import Image from 'next/image';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { credentials } from '@/lib/portfolio';

export function ThemeToggle(){
  const [light,setLight]=useState(false);
  useEffect(()=>{
    setLight(document.documentElement.dataset.folioTheme==='light');
  },[]);
  function toggle(){
    const next=light?'dark':'light';
    setLight(!light);
    document.documentElement.dataset.folioTheme=next;
    try{localStorage.setItem('portfolio-color-scheme',next);}catch{/* Storage can be unavailable. */}
  }
  return <button className="folio-theme" type="button" aria-label="Light theme" aria-pressed={light} onClick={toggle}>{light?<Moon size={17} aria-hidden="true"/>:<Sun size={17} aria-hidden="true"/>}</button>;
}

const issuers=Array.from(new Set(credentials.map(item=>item.issuer)));

export function CredentialGallery(){
  const [issuer,setIssuer]=useState('all');
  const shown=issuer==='all'?credentials:credentials.filter(item=>item.issuer===issuer);
  return <>
    <label className="folio-filter">Filter by issuer <select value={issuer} onChange={event=>setIssuer(event.target.value)}><option value="all">All issuers</option>{issuers.map(item=><option key={item}>{item}</option>)}</select></label>
    <div className="folio-credentials" aria-live="polite">
      {shown.map(item => (
        <article className="folio-credential" key={item.id}>
          <a className="folio-credential-link" href={'/credentials/' + item.id}>
            <Image src={'/certificates/thumbs/' + item.id + '.webp'} alt="" width={640} height={400} sizes="(max-width: 620px) 44vw, 300px" />
            <div>
              <p className="folio-meta">{item.issuer} · {item.date}</p>
              <h3>{item.title}</h3>
            </div>
          </a>
          {item.verify && <a className="folio-underlined" href={item.verify}>Issuer verification</a>}
        </article>
      ))}
    </div>
  </>;
}
