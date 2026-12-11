import type { Viewport } from 'next';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, MapPin, Timer } from 'lucide-react';
import { JourneyMap, JourneyTrail, RooftopArtwork } from '@/components/portfolio/ArcadeJourney';
import { Career, Contact, Projects, Recognition, Research, Skills } from '@/components/portfolio/Sections';
import { ThemeToggle } from '@/components/portfolio/Controls';
import { FolioMotion } from '@/components/portfolio/FolioMotion';
import { profile } from '@/lib/portfolio';
import './portfolio.css';
import './portfolio-graphics.css';
import './portfolio-journey.css';
import './portfolio-game-atmosphere.css';
import './portfolio-time-trial.css';

export const metadata = { alternates: { canonical: '/' } };
export const viewport: Viewport = { viewportFit: 'cover' };

export default function Home() {
  return (
    <div className="folio folio-home" data-release={process.env.VERCEL_GIT_COMMIT_SHA ?? 'local'}>
      <FolioMotion />
      <a className="folio-skip" href="#main">Skip to content</a>
      <header className="folio-header">
        <div className="folio-wrap header-layout">
          <a className="folio-brand" href="#start" aria-label={`${profile.name}, home`}>
            <span className="folio-mark" aria-hidden="true">
              <svg viewBox="6 9 20 14" width="18" height="13" fill="currentColor" shapeRendering="crispEdges">
                <path d="M6 9h8v1h1v6h-1v1H9v6H6V9zm3 3v2h3v-2H9zm9-3h7v1h1v5h-1v1h1v6h-1v1h-7V9zm3 3v2h2v-2h-2zm0 5v3h2v-3h-2z" />
              </svg>
            </span>
            <span className="folio-brand-name">{profile.name}</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#experience" data-journey-link>Journey</a>
            <a href="#work" data-journey-link>Work</a>
            <a href="#research" data-journey-link>Research</a>
            <a href="#contact" data-journey-link>Contact</a>
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <a className="folio-resume" href="/resume.pdf" download>Résumé <Download size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <span className="folio-scroll-progress" aria-hidden="true" />
      </header>

      <main id="main" tabIndex={-1}>
        <JourneyTrail>
          <section className="arcade-hero" id="start" aria-labelledby="hero-title" tabIndex={-1} data-trail-panel="Karur" data-trail-group="start">
            <RooftopArtwork className="arcade-hero-scene" />
            <div className="trail-stop-scroll arcade-hero-scroll">
              <div className="folio-wrap arcade-hero-inner">
                <div className="hero-copy">
                  <div className="hero-intro">
                    <p className="folio-eyebrow hero-status"><i aria-hidden="true" /> Open to software engineering roles</p>
                    <h1 id="hero-title">Pranesh <span>B R</span></h1>
                    <p className="hero-role">Full stack developer</p>
                  </div>
                  <div>
                    <p className="hero-lede">I build web and mobile apps and explore applied machine learning. I’m pursuing an M.Sc. in Software Systems at Kongu Engineering College.</p>
                    <div className="folio-actions">
                      <a className="folio-button" href="#experience" data-trail-run-start>
                        <span className="trail-start-reading">Start the journey</span>
                        <span className="trail-start-running">Run full route</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </a>
                      <a className="folio-text-link" href="#work">View selected work <ArrowUpRight size={16} aria-hidden="true" /></a>
                    </div>
                    <p className="arcade-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="folio-wrap trail-hero-guide">
              <p className="trail-scroll-hint">
                <ArrowDown size={15} aria-hidden="true" />
                <span className="trail-pointer-hint">Scroll or click the trail to play with A / D</span>
                <span className="trail-touch-hint">Swipe to run · Tap ↑ to jump</span>
              </p>
              <button type="button" className="trail-trial-entry" data-trial-start>
                <Timer size={16} aria-hidden="true" /> Time trial
              </button>
            </div>
          </section>
          <div className="trail-inline-map"><JourneyMap /></div>
          <Career />
          <Projects />
          <Skills />
          <Research />
          <Recognition />
          <Contact />
        </JourneyTrail>
      </main>
    </div>
  );
}
