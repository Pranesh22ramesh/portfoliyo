'use client';

import { useEffect, useRef } from 'react';

type GSAPModule=typeof import('gsap');
type TriggerModule=typeof import('gsap/ScrollTrigger');

export function FolioMotion(){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const host=document.querySelector<HTMLElement>('.folio');
    if(!host)return;
    const nav=host.querySelector('nav[aria-label="Main navigation"]');
    const links=nav?Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')):[];
    const sections=links.map(link=>document.getElementById(link.hash.slice(1))).filter((x):x is HTMLElement=>Boolean(x));
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        links.forEach(link=>{
          const current=link.hash==='#'+entry.target.id;
          if(current)link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      }
    },{rootMargin:'-30% 0px -62% 0px',threshold:0});
    sections.forEach(section=>observer.observe(section));

    const connection=(navigator as Navigator&{connection?:{saveData?:boolean;effectiveType?:string}}).connection;
    const constrained=(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4)||connection?.saveData||connection?.effectiveType==='2g';
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed=false;
    let revert:(()=>void)|undefined;
    if(!reduced&&!constrained){
      Promise.all([import('gsap') as Promise<GSAPModule>,import('gsap/ScrollTrigger') as Promise<TriggerModule>]).then(([gsapImport,triggerImport])=>{
        if(disposed)return;
        const gsap=gsapImport.gsap;
        const ScrollTrigger=triggerImport.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const scope=host;
        const context=gsap.context(()=>{
          const intro=gsap.timeline({defaults:{ease:'power3.out'}});
          intro.from('[data-motion="hero-copy"] .folio-kicker',{y:8,duration:.35})
            .from('[data-motion="hero-copy"] h1 span',{y:12,rotate:1.2,duration:.65,stagger:.1,clearProps:'transform',immediateRender:false},'-=.12')
            .from('[data-motion="hero-copy"] .folio-lede, [data-motion="hero-copy"] .folio-actions',{y:9,duration:.38,stagger:.08},'-=.35')
            .from('[data-motion="hero-art"]',{x:8,duration:.62},'-=.64')
            .from('.hero-orbit',{strokeDasharray:400,strokeDashoffset:400,duration:1.1,ease:'power2.inOut'},'-=.5');
          gsap.utils.toArray<HTMLElement>('[data-motion="reveal"]').forEach((element,index)=>{
            gsap.fromTo(element,{y:18},{y:0,duration:.65,ease:'power2.out',clearProps:'transform',scrollTrigger:{trigger:element,start:'top 92%',once:true},delay:Math.min(index%3,2)*.06});
          });
        },scope);
        revert=()=>context.revert();
      }).catch(()=>{/* Static content remains readable if motion code is unavailable. */});
    }
    return ()=>{disposed=true;observer.disconnect();revert?.();};
  },[]);
  return <div ref={root} className="folio-motion-anchor" aria-hidden="true"/>;
}
