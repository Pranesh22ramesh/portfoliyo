import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { email, github, linkedin, profile, projectLink, projects } from '@/lib/portfolio';
import { ExploreWork, ThemeToggle } from '@/components/portfolio/Controls';
import { Career, ProjectList, Recognition, Research, Skills } from '@/components/portfolio/Sections';
import './portfolio.css';

const selected=projects.find(project=>project.id==='Certificate_Generator')!;
const selectedLink=projectLink(selected);

export const metadata={alternates:{canonical:'/'}};

export default function Home(){
  return <div className="folio" data-release={process.env.VERCEL_GIT_COMMIT_SHA??'local'}>
    <a className="folio-skip" href="#main">Skip to content</a>
    <header className="folio-header folio-wrap">
      <a className="folio-brand" href="/" aria-label="PB. Pranesh B R, home"><span className="folio-mark">PB<span className="folio-period">.</span></span><span className="folio-brand-name">Pranesh B R</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#research">Research</a><a href="#credentials">Certifications</a><a href="#contact">Contact</a></nav>
      <div className="folio-header-actions"><ThemeToggle/><a className="folio-resume" href="/resume.pdf" download><Download size={15} aria-hidden="true"/> Resume</a></div>
    </header>
    <main id="main" className="folio-wrap">
      <section className="folio-hero" aria-labelledby="hero-title">
        <div className="folio-intro">
          <p className="folio-kicker"><span/> AVAILABLE FOR SOFTWARE ENGINEERING ROLES</p>
          <h1 id="hero-title">Hi, I’m Pranesh<span className="folio-period">.</span></h1>
          <p className="folio-tagline">I build software that makes <em>complex work simpler.</em></p>
          <p className="folio-lede">Full stack developer and M.Sc. Software Systems student. I build web applications, APIs, and applied machine learning systems.</p>
          <div className="folio-actions"><ExploreWork><ArrowDown size={17} aria-hidden="true"/></ExploreWork><a className="folio-text-link" href={'mailto:'+email}>Get in touch <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        </div>
        <figure className="folio-portrait">
          <div className="folio-portrait-frame"><Image src="/images/pranesh.jpg" width={682} height={1024} alt="Portrait of Pranesh B R" priority sizes="(max-width: 700px) 80vw, 340px"/></div>
          <figcaption><strong>{profile.name}</strong><span>Karur, India</span></figcaption>
        </figure>
      </section>
      <section id="work" className="folio-section" aria-labelledby="work-title">
        <div className="folio-section-head"><div><p className="folio-eyebrow">PORTFOLIO</p><h2 id="work-title">Selected work<span className="folio-period">.</span></h2></div><p>Applications for real workflows, from internship records to software monitoring.</p></div>
        <article className="folio-feature">
          <div className="folio-feature-copy"><p className="folio-eyebrow">WEB APPLICATION</p><h3>{selected.title}</h3><p>{selected.solution}</p><p className="folio-tech">React / Node.js / MongoDB</p><div className="folio-actions"><a className="folio-feature-link" href={'/projects/'+selected.id}>Read case study <ArrowUpRight size={17} aria-hidden="true"/></a>{selectedLink&&<a className="folio-feature-link" href={selectedLink.href}>{selectedLink.label} <ArrowUpRight size={17} aria-hidden="true"/></a>}</div></div>
          <figure className="folio-feature-image"><div className="folio-window" aria-hidden="true"><span/><span/><span/></div><Image src={selected.image!} alt={selected.imageAlt!} width={1000} height={644} sizes="(max-width: 800px) 100vw, 650px"/><figcaption>{selected.imageCaption}</figcaption></figure>
        </article>
        <ProjectList featured={selected.id}/>
      </section>
      <Career/><Skills/><Research/><Recognition/>
    </main>
    <footer id="contact" className="folio-footer folio-wrap">
      <div><p className="folio-eyebrow">CONTACT</p><h2>Let’s talk<span className="folio-period">.</span></h2><p className="folio-section-copy">{profile.availability}</p><div className="folio-actions"><a className="folio-text-link" href={'mailto:'+email}><Mail size={17} aria-hidden="true"/> {email}</a><a className="folio-text-link" href={github}><Github size={17} aria-hidden="true"/> GitHub</a><a className="folio-text-link" href={linkedin}><Linkedin size={17} aria-hidden="true"/> LinkedIn</a></div></div>
      <div className="folio-world-link"><h3>Developer World</h3><p>An interactive 3D town I built with Three.js.</p><a href="/world" className="folio-text-link">Explore Developer World <ArrowUpRight size={16} aria-hidden="true"/></a></div>
    </footer>
  </div>;
}
