import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUp, CarFront, Diamond, Flag, Map, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { challengeHazards } from './trail-challenge';
import { TrailTimeTrial } from './TrailTimeTrial';
import { TrailAtmosphere } from './TrailAtmosphere';

const chapters = [
  { id: 'experience', label: 'Journey' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'research', label: 'Research' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;

type Chapter = (typeof chapters)[number]['id'];

const districts = [
  { id: 'start', art: 'karur-rooftops' },
  { id: 'experience', art: 'campus-at-dawn' },
  { id: 'work', art: 'software-lab' },
  { id: 'research', art: 'research-observatory' },
  { id: 'credentials', art: 'campus-at-dawn' },
  { id: 'contact', art: 'karur-rooftops' },
] as const;

const tokenStops = chapters.filter(({ id }) => id !== 'contact');

export function RooftopArtwork({ className }: { className: string }) {
  return (
    <picture className={className}>
      <source media="(max-width: 600px)" srcSet="/journey/karur-rooftops-mobile.webp" />
      <Image src="/journey/karur-rooftops.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
    </picture>
  );
}

export function JourneyStop({ id, chapter, label, children }: {
  id: string;
  chapter: Chapter;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="trail-stop" aria-labelledby={`${id}-title`} tabIndex={-1}
      data-trail-panel={label} data-trail-group={chapter}>
      <div className="trail-stop-scroll">
        <div className="folio-wrap trail-stop-inner">{children}</div>
      </div>
    </section>
  );
}

export function JourneyMap() {
  return (
    <nav className="journey-map folio-wrap" aria-label="Journey checkpoints">
      <ol role="list">
        {chapters.map(({ id, label }, index) => (
          <li key={id}>
            <a href={'#' + id} data-journey-link>
              <span className="journey-map-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function JourneyWorld() {
  return (
    <div className="trail-world" aria-hidden="true">
      <div className="trail-panorama">
        {districts.map(({ id, art }) => (
          <div className="trail-district" data-world-district={id} data-world-art={art} key={id}>
            {art === 'karur-rooftops'
              ? <RooftopArtwork className="trail-district-picture" />
              : <Image src={`/journey/${art}.webp`} alt="" fill sizes="100vw" />}
          </div>
        ))}
      </div>
      <TrailAtmosphere />
      <div className="trail-roadside" data-world-roadside>
        {[0, 1, 2, 3].map(block => (
          <span className="trail-road-block" key={block}>
            <i className="trail-railing" />
            <i className="trail-lantern" />
            <i className="trail-planter" />
          </span>
        ))}
      </div>
      {chapters.map(({ id }) => (
        <span className="trail-beacon" data-world-waypoint={id} key={id}><i /></span>
      ))}
    </div>
  );
}

export function JourneyTrail({ children }: { children: ReactNode }) {
  return (
    <div className="trail" data-trail>
      <div className="trail-window" data-trail-window role="region" aria-label="Portfolio trail">
        <JourneyWorld />
        <div className="trail-track">{children}</div>
        <div className="trail-ground" aria-hidden="true">
          <span className="trail-platform"><span className="trail-tiles" /></span>
          {challengeHazards.map(at => (
            <span key={at} className="trail-barrier" data-trial-barrier={at}><i /></span>
          ))}
          {tokenStops.map(({ id }) => (
            <span className="trail-token" data-trail-token={id} key={id}><i /></span>
          ))}
          <div className="trail-runner">
            <span className="trail-dust"><i /><i /><i /></span>
            <span className="trail-pixel-clip">
              <Image className="trail-sprite" src="/journey/runner-sprite.webp" alt="" width={240} height={62} loading="eager" draggable={false} />
            </span>
          </div>
        </div>
        <TrailTimeTrial />
        <p className="trail-finish" aria-hidden="true"><Flag size={15} /> Finish reached</p>
        <span className="sr-only" role="status" data-trail-announcement />
        <nav className="trail-hud" aria-label="Journey controls">
          <div className="folio-wrap trail-hud-inner">
            <a className="trail-step" data-trail-prev href="#start" aria-label="Back to previous stop">
              <ArrowLeft size={18} aria-hidden="true" /> <span>Back</span>
            </a>
            <details className="trail-directory">
              <summary aria-label="Chapters">
                <span className="trail-position">
                  <span className="trail-tallies">
                    <span data-trail-count />
                    <span className="trail-token-meter" title="Trail tokens">
                      <Diamond size={11} aria-hidden="true" /> <span data-trail-token-count>0/{tokenStops.length}</span>
                    </span>
                  </span>
                  <strong data-trail-label />
                </span>
                <Map className="trail-directory-icon" size={17} aria-hidden="true" />
              </summary>
              <div className="trail-menu">
                <JourneyMap />
                <p>
                  <span className="trail-pointer-hint">Hold A or D to run. Press W or Space to jump. </span>
                  <span className="trail-touch-hint">Swipe to run. Tap the up arrow to jump. </span>
                  Jump through the floating tokens to collect them.
                </p>
                <div className="trail-menu-games">
                  <button type="button" data-trial-start><Timer size={15} aria-hidden="true" /> Time trial</button>
                  <a href="/world"><CarFront size={16} aria-hidden="true" /> Drive the 3D city</a>
                </div>
              </div>
            </details>
            <div className="trail-route" aria-hidden="true">
              <span data-route-stop="start" />
              {chapters.map(({ id }) => <span key={id} data-route-stop={id} />)}
            </div>
            <div className="trail-hud-tools">
              <button className="trail-jump-control" type="button" data-trail-jump aria-label="Jump">
                <ArrowUp size={18} aria-hidden="true" /> <span>Jump</span>
              </button>
              <button className="trail-run-control" type="button" data-trail-run-control aria-label="Run full route">
                <Pause className="trail-run-pause" size={17} aria-hidden="true" />
                <Play className="trail-run-play" size={17} aria-hidden="true" />
                <RotateCcw className="trail-run-replay" size={17} aria-hidden="true" />
                <span data-trail-run-label>Run full route</span>
              </button>
            </div>
            <a className="trail-step" data-trail-next href="#experience" aria-label="Next stop">
              <span>Next</span> <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
