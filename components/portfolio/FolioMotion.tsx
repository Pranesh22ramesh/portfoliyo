'use client';

import { useEffect } from 'react';
import { createTrailCamera } from './trail-camera';

const formatStop = (index: number) => String(index + 1).padStart(2, '0');
const millisecondsPerStop = 2050;

const playbackLabels = {
  idle: 'Run full route',
  running: 'Pause run',
  paused: 'Resume run',
  finished: 'Run again',
};

type Playback = keyof typeof playbackLabels;

export function FolioMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>('.folio-home');
    const trail = home?.querySelector<HTMLElement>('[data-trail]');
    const stage = trail?.querySelector<HTMLElement>('[data-trail-window]');
    const header = home?.querySelector<HTMLElement>('.folio-header');
    if (!home || !trail || !stage || !header) return;
    return connectTrail(home, trail, stage, header);
  }, []);

  return null;
}
function connectTrail(home: HTMLElement, trail: HTMLElement, stage: HTMLElement, header: HTMLElement) {
  const panels = Array.from(trail.querySelectorAll<HTMLElement>('[data-trail-panel]'));
  const chapterLinks = Array.from(home.querySelectorAll<HTMLAnchorElement>('[data-journey-link]'));
  const steps = Array.from(trail.querySelectorAll<HTMLAnchorElement>('[data-trail-prev], [data-trail-next]'));
  const routeStops = Array.from(stage.querySelectorAll<HTMLElement>('[data-route-stop]'));
  const progressBar = header.querySelector<HTMLElement>('.folio-scroll-progress');
  const label = trail.querySelector('[data-trail-label]');
  const count = trail.querySelector('[data-trail-count]');
  const directory = trail.querySelector<HTMLDetailsElement>('.trail-directory');
  const runControl = trail.querySelector<HTMLButtonElement>('[data-trail-run-control]');
  const runLabel = runControl?.querySelector('[data-trail-run-label]');
  const readingAreas = Array.from(trail.querySelectorAll<HTMLElement>('.trail-stop-scroll'));
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 260px)');
  const last = panels.length - 1;
  if (last < 1) return;
  const camera = createTrailCamera(stage, panels);

  let pinned = false;
  let active = -1;
  let activeChapter: string | undefined;
  let position = 0;
  let lastFrameTime = 0;
  let start = 0;
  let step = 1;
  let destination: number | null = null;
  let frame = 0;
  let runTimer = 0;
  let playback: Playback = 'idle';
  let playbackFrameTime: number | undefined;

  const clamp = (value: number) => Math.max(0, Math.min(value, last));

  function panelForHash(hash: string) {
    const element = document.getElementById(hash.slice(1));
    return panels.findIndex(panel => element !== null && panel.contains(element));
  }

  function markActive(index: number) {
    if (index === active) return;
    active = index;
    const panel = panels[index];
    panel.querySelectorAll('[data-folio-reveal]').forEach(element => element.setAttribute('data-reveal-visible', ''));
    const chapter = panel.dataset.trailGroup;
    if (chapter !== activeChapter) {
      activeChapter = chapter;
      const chapterHash = '#' + chapter;
      for (const link of chapterLinks) {
        if (link.hash === chapterHash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      const currentStop = routeStops.findIndex(stop => stop.dataset.routeStop === chapter);
      routeStops.forEach((stop, at) => {
        stop.toggleAttribute('data-visited', at < currentStop);
        stop.toggleAttribute('data-here', at === currentStop);
      });
    }
    if (label) label.textContent = panel.dataset.trailPanel ?? '';
    if (count) count.textContent = formatStop(index) + ' / ' + formatStop(last);

    steps.forEach((link, direction) => {
      const next = clamp(index + (direction === 0 ? -1 : 1));
      link.hash = panels[next].id;
      link.setAttribute('aria-disabled', String(next === index));
      link.tabIndex = next === index ? -1 : 0;
    });
  }

  function stopRunning() {
    stage.removeAttribute('data-running');
    runTimer = 0;
  }

  function resetCamera() {
    camera.reset();
    progressBar?.style.removeProperty('transform');
    lastFrameTime = 0;
  }

  function navigate(index: number, behavior: ScrollBehavior = 'instant') {
    const top = start + index * step;
    destination = Math.abs(window.scrollY - top) > 1 ? index : null;
    window.scrollTo({ top, behavior });
    if (behavior === 'instant') update();
  }

  function setPlayback(mode: Playback) {
    playback = mode;
    playbackFrameTime = undefined;
    if (mode === 'idle') stage.removeAttribute('data-trail-playback');
    else stage.dataset.trailPlayback = mode;
    runControl?.setAttribute('aria-label', playbackLabels[mode]);
    if (runLabel) runLabel.textContent = playbackLabels[mode];
  }

  function alignPage(at: number) {
    window.scrollTo({ top: start + at * step, behavior: 'instant' });
  }

  function pausePlayback() {
    if (playback !== 'running') return;
    setPlayback('paused');
    alignPage(position);
  }

  function beginPlayback(fromStart = false) {
    if (fromStart) navigate(0);
    else update();
    destination = null;
    setPlayback('running');
    requestUpdate();
  }

  function update(now?: number) {
    window.cancelAnimationFrame(frame);
    frame = 0;
    if (!pinned) {
      const checkpoint = header.offsetHeight + Math.min(window.innerHeight * .2, 145);
      const next = panels.findLastIndex(panel => panel.getBoundingClientRect().top <= checkpoint);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      markActive(atEnd ? last : Math.max(0, next));
      return;
    }

    // The automatic run moves the scene without scrolling the browser on every frame.
    const advancing = playback === 'running' && now !== undefined;
    let target: number;
    if (advancing) {
      const elapsed = Math.min(50, now - (playbackFrameTime ?? now));
      playbackFrameTime = now;
      target = clamp(position + elapsed / millisecondsPerStop);
      if (target === last) {
        setPlayback('finished');
        alignPage(last);
      }
    } else {
      target = clamp((window.scrollY - start) / step);
      if (playback !== 'running' && playback !== 'finished' && target >= last - 1 / step) {
        setPlayback('finished');
      }
    }
    const difference = target - position;
    const arrived = now === undefined || Math.abs(difference) < .002;
    const elapsed = now && lastFrameTime ? Math.min(50, now - lastFrameTime) : 16;
    const next = advancing || arrived ? target : position + difference * (1 - Math.exp(-elapsed / 57));
    camera.draw(next);
    if (progressBar && next !== position) progressBar.style.transform = `scaleX(${next / last})`;

    if (!arrived || playback === 'running') {
      const direction = playback === 'running' || difference > 0 ? 'forward' : 'backward';
      if (stage.dataset.direction !== direction) stage.dataset.direction = direction;
      if (!stage.hasAttribute('data-running')) stage.setAttribute('data-running', '');
      if (runTimer) {
        window.clearTimeout(runTimer);
        runTimer = 0;
      }
      requestUpdate();
    } else if (stage.hasAttribute('data-running') && !runTimer) {
      runTimer = window.setTimeout(stopRunning, 92);
    }
    lastFrameTime = arrived ? 0 : now ?? 0;
    position = next;
    markActive(Math.round(position));

    if (destination !== null && Math.abs(position - destination) <= .006) destination = null;
  }

  function requestUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  function measure() {
    if (!pinned) return;
    const headerHeight = header.getBoundingClientRect().height;
    trail.style.setProperty('--trail-header', headerHeight + 'px');
    camera.measure(stage.clientWidth);
    const bounds = trail.getBoundingClientRect();
    const nextStart = bounds.top + window.scrollY - headerHeight;
    const nextStep = Math.max(1, (bounds.height - stage.getBoundingClientRect().height) / last);
    const geometryChanged = Math.abs(nextStart - start) > .5 || Math.abs(nextStep - step) > .5;
    start = nextStart;
    step = nextStep;
    if (active >= 0 && geometryChanged) alignPage(destination ?? position);
    requestUpdate();
  }

  function configure() {
    const wasPinned = pinned;
    pinned = motion.matches;
    trail.toggleAttribute('data-pinned', pinned);
    if (pinned) {
      trail.style.setProperty('--trail-length', String(last));
      measure();
      const current = active < 0 ? panelForHash(window.location.hash) : active;
      navigate(Math.max(0, current));
    } else {
      destination = null;
      setPlayback('idle');
      window.clearTimeout(runTimer);
      stopRunning();
      if (wasPinned) {
        resetCamera();
        panels[active]?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      requestUpdate();
    }
  }

  function interrupt(event: Event) {
    if (event.type === 'touchstart' && event.target instanceof Node && runControl?.contains(event.target)) return;
    destination = null;
    pausePlayback();
  }

  function followHash() {
    if (!pinned) return;
    setPlayback('idle');
    const index = panelForHash(window.location.hash);
    navigate(index < 0 ? 0 : index);
  }

  function onClick(event: MouseEvent) {
    if (!pinned || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (runControl?.contains(target)) {
      if (playback === 'running') pausePlayback();
      else beginPlayback(playback !== 'paused');
      return;
    }
    if (target.closest('.trail-directory summary')) pausePlayback();
    const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    if (link.hasAttribute('data-trail-run-start')) {
      event.preventDefault();
      beginPlayback(true);
      runControl?.focus({ preventScroll: true });
      return;
    }
    const index = panelForHash(link.hash);
    if (index < 0) return;

    event.preventDefault();
    if (link.getAttribute('aria-disabled') === 'true') return;
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
    if (directory?.open) directory.open = false;
    const isStep = steps.includes(link);
    if (isStep) pausePlayback();
    else setPlayback('idle');
    navigate(index, isStep ? 'smooth' : 'instant');
    if (!isStep) panels[index].focus({ preventScroll: true });
  }

  function onFocus(event: FocusEvent) {
    const target = event.target;
    if (!pinned || !(target instanceof HTMLElement)) return;
    const index = panels.findIndex(panel => panel.contains(target));
    if (index < 0) return;
    pausePlayback();
    if (index === destination || panels[index].hasAttribute('data-stop-reading')) return;
    navigate(index);
  }

  function onKey(event: KeyboardEvent) {
    if (!pinned || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape' && directory?.open) {
      directory.open = false;
      directory.querySelector('summary')?.focus();
      return;
    }
    if (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'];
      const scrollSpace = event.key === ' ' && event.target !== runControl;
      if (event.key === 'Escape' || event.key === 'Tab' || scrollKeys.includes(event.key) || scrollSpace) pausePlayback();
      return;
    }
    pausePlayback();
    event.preventDefault();
    navigate(clamp((destination ?? active) + (event.key === 'ArrowRight' ? 1 : -1)), 'smooth');
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('wheel', interrupt, { passive: true });
  window.addEventListener('touchstart', interrupt, { passive: true });
  window.addEventListener('hashchange', followHash);
  window.addEventListener('popstate', followHash);
  home.addEventListener('click', onClick);
  home.addEventListener('focusin', onFocus);
  document.addEventListener('keydown', onKey);
  motion.addEventListener('change', configure);
  const resize = new ResizeObserver(measure);
  resize.observe(header);
  resize.observe(stage);
  const readingResize = new ResizeObserver(() => {
    for (const area of readingAreas) {
      if (pinned && area.scrollHeight > area.clientHeight + 2) area.tabIndex = 0;
      else area.removeAttribute('tabindex');
    }
  });
  for (const area of readingAreas) {
    readingResize.observe(area);
    if (area.firstElementChild) readingResize.observe(area.firstElementChild);
  }
  configure();

  return () => {
    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('wheel', interrupt);
    window.removeEventListener('touchstart', interrupt);
    window.removeEventListener('hashchange', followHash);
    window.removeEventListener('popstate', followHash);
    home.removeEventListener('click', onClick);
    home.removeEventListener('focusin', onFocus);
    document.removeEventListener('keydown', onKey);
    motion.removeEventListener('change', configure);
    resize.disconnect();
    readingResize.disconnect();
    window.cancelAnimationFrame(frame);
    window.clearTimeout(runTimer);
    setPlayback('idle');
    resetCamera();
    trail.removeAttribute('data-pinned');
    readingAreas.forEach(area => area.removeAttribute('tabindex'));
  };
}
