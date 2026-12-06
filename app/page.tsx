import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { email, github, linkedin, profile, projects } from '@/lib/portfolio';
import { ExploreWork, ThemeToggle } from '@/components/portfolio/Controls';
import { Career, ProjectList, Recognition, Research, Skills } from '@/components/portfolio/Sections';
import { FolioMotion } from '@/components/portfolio/FolioMotion';
import { Sculpture } from '@/components/portfolio/Sculpture';
import { ProjectDiagram } from '@/components/portfolio/Graphics';
import './portfolio.css';

const lead=projects.find(project=>project.id==='forensiq')!;

export const metadata={alternates:{canonical:'/'}};

function Mark({large=false}:{large?:boolean}){
  return <svg className={large?'pr-mark pr-mark-large':'pr-mark'} viewBox="0 0 72 72" aria-hidden="true">
    <path d="M8 64V8h14c11 0 17 6 17 16s-6 16-17 16H16"/>
    <path d="M40 64V8h13c11 0 17 6 17 16s-6 16-17 16H48m4 0 17 24"/>
  </svg>;
}

function HeroGraphic() {
  return <div className="hero-visual hero-machine" data-motion="hero-art">
    <svg className="hero-drafting" viewBox="0 0 600 480" fill="none" aria-hidden="true">
      <circle cx="300" cy="240" r="176" stroke="currentColor" opacity=".3"/>
      <circle cx="300" cy="240" r="213" stroke="currentColor" opacity=".16" strokeDasharray="2 7"/>
      <path d="M28 240h544M300 22v436M33 66V34h32m470 0h32v32M33 413v32h32m470 0h32v-32" stroke="currentColor" opacity=".22"/>
      <path className="hero-orbit" d="M89 338A213 213 0 0 1 466 111" stroke="#ef5136" strokeWidth="1.4"/>
      <circle cx="466" cy="111" r="4" fill="#ef5136"/>
    </svg>
    <Sculpture kind="mark"/>
    <figure className="hero-identity">
      <Image src="/images/portrait-folio.webp" width={280} height={420} alt="Portrait of Pranesh B R" sizes="100px"/>
      <figcaption><strong>Pranesh B R</strong><span>Karur, India</span></figcaption>
    </figure>
  </div>;
}

function ProjectFeature(){
  return <article className="work-feature" data-motion="reveal">
    <div className="work-feature-art"><ProjectDiagram id={lead.id}/><span className="art-caption">01 / SYSTEM MAP · FORENSIC WORKFLOW</span></div>
    <div className="work-feature-copy">
      <div className="work-index"><span>01</span><span>SMART INDIA HACKATHON · 2025</span></div>
      <p className="folio-eyebrow">EVIDENCE REVIEW PLATFORM</p>
      <h3>{lead.title}<span className="folio-period">.</span></h3>
      <p className="work-summary">{lead.solution}</p>
      <p className="work-contribution">A multi-stage review system for DVR and NVR evidence: integrity checks, metadata, recovery, tamper analysis and reporting.</p>
      <div className="work-tech">{lead.stack.split(' · ').map(t=><span key={t}>{t}</span>)}</div>
      <a className="folio-feature-link" href={'/projects/'+lead.id}>Open case study <ArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
  </article>;
}

export default function Home(){
  return <div className="folio" data-release={process.env.VERCEL_GIT_COMMIT_SHA??'local'}>
    <FolioMotion/>
    <a className="folio-skip" href="#main">Skip to content</a>
    <header className="folio-header folio-wrap">
      <a className="folio-brand" href="/" aria-label="PR, Pranesh B R, home"><Mark/><span className="folio-brand-name">PRANESH<span>.</span></span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Toolkit</a><a href="#research">Research</a><a href="#credentials">Credentials</a><a href="#contact">Contact</a></nav>
      <div className="folio-header-actions"><ThemeToggle/><a className="folio-resume" href="/resume.pdf" download><Download size={15} aria-hidden="true"/> Resume</a></div>
    </header>
    <main id="main">
      <section className="folio-hero folio-dark" aria-labelledby="hero-title">
        <div className="hero-shell folio-wrap">
          <div className="folio-intro" data-motion="hero-copy">
            <p className="folio-kicker"><span/> PRANESH B R · SOFTWARE ENGINEER · FULL STACK / APPLIED ML</p>
            <h1 id="hero-title"><span>Engineer</span><span className="hero-title-second">in <em>motion</em><i>.</i></span></h1>
            <p className="folio-lede">I build software that turns complicated workflows into clear, dependable tools.</p>
            <div className="folio-actions"><ExploreWork><ArrowDownRight size={17} aria-hidden="true"/></ExploreWork><a className="folio-text-link" href={'mailto:'+email}>Start a conversation <ArrowUpRight size={17} aria-hidden="true"/></a><a className="folio-text-link hero-resume" href="/resume.pdf" download><Download size={15} aria-hidden="true"/> Download Resume</a></div>
            <div className="hero-footnote"><span>BASED IN KARUR, INDIA</span><span>AVAILABLE FOR SOFTWARE ENGINEERING ROLES</span></div>
          </div>
          <HeroGraphic/>
        </div>
      </section>
      <div className="signal-strip" aria-label="Education and technical focus"><span>M.Sc. Software Systems <b>·</b> 2023—2028</span><span>Kongu Engineering College</span><span>Full stack <b>+</b> applied machine learning</span></div>
      <section id="work" className="folio-section folio-work folio-wrap" aria-labelledby="work-title">
        <div className="section-intro" data-motion="reveal"><div><p className="folio-eyebrow">01 — SELECTED WORK</p><h2 id="work-title">Built for<br/><em>real work.</em></h2></div><p>Products, prototypes and tools shaped around a specific problem. Each project opens into its own case study.</p></div>
        <ProjectFeature/>
        <ProjectList featured={lead.id}/>
      </section>
      <section id="about" className="folio-section folio-about folio-dark" aria-labelledby="about-title">
        <div className="folio-wrap about-layout" data-motion="reveal">
          <p className="folio-eyebrow">02 — ABOUT THE PRACTICE</p>
          <h2 id="about-title">Good software<br/>makes the next<br/><em>step clearer.</em></h2>
          <div className="about-aside"><Mark large/><p>I’m Pranesh, a software systems student interested in the point where product thinking meets dependable engineering. I like tracing a messy process to its real constraint, then making the useful path easier to see.</p><a href="#experience" className="folio-text-link">The path so far <ArrowDownRight size={16} aria-hidden="true"/></a></div>
        </div>
        <div className="folio-wrap processor-layout">
          <div className="processor-copy">
            <h3>Inside the processor</h3>
            <p>A conceptual model of a chip package. The circuit board connects the package to the system, the substrate routes signals, and the heat spreader carries heat away from the die.</p>
            <ol><li>Circuit board</li><li>Package substrate</li><li>Silicon die</li><li>Heat spreader</li></ol>
          </div>
          <Sculpture kind="processor"/>
        </div>
      </section>
      <div className="folio-wrap"><Career/><Skills/><Research/><Recognition/></div>
    </main>
    <footer id="contact" className="folio-footer folio-dark">
      <div className="folio-wrap footer-layout"><p className="folio-eyebrow">06 — KEEP IN TOUCH</p><div className="footer-main"><h2>Let’s make<br/><em>something useful.</em></h2><a className="footer-email" href={'mailto:'+email}>{email}<ArrowUpRight size={23} aria-hidden="true"/></a></div>
        <div className="footer-meta"><p>{profile.availability}</p><div className="folio-actions"><a className="folio-text-link" href={'mailto:'+email}><Mail size={16} aria-hidden="true"/> Email</a><a className="folio-text-link" href={github}><Github size={16} aria-hidden="true"/> GitHub</a><a className="folio-text-link" href={linkedin}><Linkedin size={16} aria-hidden="true"/> LinkedIn</a><a className="folio-text-link" href="/resume.pdf" download><Download size={16} aria-hidden="true"/> Resume</a><a className="folio-text-link" href="/world">Explore Developer World <ArrowUpRight size={16} aria-hidden="true"/></a></div><small>PRANESH B R · SOFTWARE ENGINEERING · INDIA</small></div>
      </div>
    </footer>
  </div>;
}
