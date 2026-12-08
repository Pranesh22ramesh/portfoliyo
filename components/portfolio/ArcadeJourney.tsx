import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ChevronUp } from 'lucide-react';

const chapters = [
  { id: 'experience', label: 'Journey' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'research', label: 'Research' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;

type Chapter = (typeof chapters)[number]['id'];

type Scene = 'campus-at-dawn' | 'software-lab' | 'research-observatory' | 'karur-rooftops';

export function JourneyStop({ id, chapter, label, scene, children }: {
  id: string;
  chapter: Chapter;
  label: string;
  scene: Scene;
  children: ReactNode;
}) {
  return (
    <section id={id} className="trail-stop" aria-labelledby={`${id}-title`} tabIndex={-1}
      data-trail-panel={label} data-trail-group={chapter} data-trail-scene={scene}>
      <Image className="trail-scene" src={`/journey/${scene}.webp`} alt="" fill sizes="100vw" />
      <div className="trail-stop-scroll">
        <div className="folio-wrap trail-stop-inner">{children}</div>
      </div>
      {id === chapter && <span className="trail-beacon" aria-hidden="true"><i /></span>}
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

export function JourneyTrail({ children }: { children: ReactNode }) {
  return (
    <div className="trail" data-trail>
      <div className="trail-window" data-trail-window>
        <div className="trail-track">{children}</div>
        <div className="trail-ground" aria-hidden="true">
          <span className="trail-platform"><span className="trail-tiles" /></span>
          <div className="trail-runner">
            <span className="trail-dust"><i /><i /><i /></span>
            <span className="trail-pixel-clip">
              <Image className="trail-sprite" src="/journey/runner-sprite.webp" alt="" width={240} height={62} draggable={false} />
            </span>
          </div>
        </div>
        <nav className="trail-hud" aria-label="Journey controls">
          <div className="folio-wrap trail-hud-inner">
            <a className="trail-step" data-trail-prev href="#start" aria-label="Back to previous stop">
              <ArrowLeft size={18} aria-hidden="true" /> <span>Back</span>
            </a>
            <span className="trail-position">
              <span data-trail-count />
              <strong data-trail-label />
            </span>
            <div className="trail-route" aria-hidden="true">
              <span data-route-stop="start" />
              {chapters.map(({ id }) => <span key={id} data-route-stop={id} />)}
            </div>
            <details className="trail-directory">
              <summary>Chapters <ChevronUp size={15} aria-hidden="true" /></summary>
              <JourneyMap />
            </details>
            <a className="trail-step" data-trail-next href="#experience" aria-label="Next stop">
              <span>Next</span> <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
