'use client';

import Image from 'next/image';
import { Box, RotateCcw, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { mountSculpture, SculptureKind } from './sculpture-engine';

const replaceViewer = 'portfolio:replace-model';

export function Sculpture({ kind }: { kind: SculptureKind }) {
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof mountSculpture> | null>(null);
  const controller = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<'poster' | 'loading' | 'live' | 'fallback'>('poster');
  const [exploded, setExploded] = useState(true);
  const [angle, setAngle] = useState(0);
  const active = state === 'loading' || state === 'live';
  const isProcessor = kind === 'processor';
  const label = isProcessor ? 'Processor assembly' : 'Machined PR monogram';

  useEffect(() => {
    const replace = () => setState(previous => previous === 'fallback' ? previous : 'poster');
    window.addEventListener(replaceViewer, replace);
    return () => window.removeEventListener(replaceViewer, replace);
  }, []);

  useEffect(() => {
    const node = canvas.current;
    const frame = stage.current;
    if (!active || !node || !frame) return;
    let unmounted = false;
    const fallback = (event?: Event) => {
      event?.preventDefault();
      if (!unmounted) setState('fallback');
    };
    node.addEventListener('webglcontextlost', fallback);
    void import('./sculpture-engine').then(({ mountSculpture }) => {
      if (unmounted) return;
      engine.current = mountSculpture(node, kind, frame);
      setState('live');
    }).catch(() => fallback());
    return () => {
      unmounted = true;
      node.removeEventListener('webglcontextlost', fallback);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [active, kind]);

  function toggle() {
    if (active) {
      setState('poster');
      return;
    }
    window.dispatchEvent(new Event(replaceViewer));
    setExploded(true);
    setAngle(0);
    setState('loading');
  }

  function rotate() {
    const next = angle >= .8 ? -.8 : angle + .4;
    setAngle(next);
    engine.current?.setAngle(next);
  }

  function changeAssembly() {
    engine.current?.setSeparation(exploded ? 0 : .8);
    setExploded(!exploded);
  }

  return <figure className={`sculpture sculpture-${kind}`} aria-label={label} data-viewer-state={state}>
    <div
      className="sculpture-stage"
      id={id}
      ref={stage}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        engine.current?.setAngle(angle + ((event.clientX - box.left) / box.width - .5) * .56);
      }}
      onPointerLeave={() => engine.current?.setAngle(angle)}
    >
      <Image
        src={`/images/sculpture-${kind}.webp`}
        fill sizes={isProcessor ? '(max-width: 767px) 92vw, 57vw' : '(max-width: 767px) 92vw, 44vw'}
        loading={isProcessor ? 'lazy' : 'eager'}
        fetchPriority={isProcessor ? 'auto' : 'high'}
        className="sculpture-poster"
        alt={isProcessor ? 'Exploded processor with a circuit board, substrate, die and metal heat spreader' : 'Silver P and vermilion R machined into a graphite metal plaque'}
      />
      {active && <canvas aria-hidden="true" ref={canvas} className="sculpture-canvas"/>}
    </div>
    <figcaption className="sculpture-caption">
      <span>{label}</span>
      <div className="sculpture-controls">
        {state === 'live' && isProcessor && <button type="button" onClick={changeAssembly}>
          {exploded ? 'Assemble' : 'Explode'}
        </button>}
        {state === 'live' && <button type="button" onClick={rotate} aria-label={`Rotate ${label.toLowerCase()}`}>
          <RotateCcw size={14} aria-hidden="true"/> Rotate
        </button>}
        {state !== 'fallback' && <button type="button" ref={controller} onClick={toggle} aria-controls={id} aria-pressed={active}>
          {active ? <X size={14} aria-hidden="true"/> : <Box size={14} aria-hidden="true"/>}
          {active ? 'Close 3D' : 'Explore 3D'}
        </button>}
        {state === 'loading' && <span role="status" className="sculpture-status">Loading 3D view</span>}
        {state === 'fallback' && <span role="status">Static view · WebGL unavailable</span>}
      </div>
    </figcaption>
  </figure>;
}
