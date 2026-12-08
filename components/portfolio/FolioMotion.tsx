'use client';

import { useEffect } from 'react';

const formatStop = (index: number) => String(index + 1).padStart(2, '0');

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
  const runner = stage.querySelector<HTMLElement>('.trail-runner');
  const tiles = stage.querySelector<HTMLElement>('.trail-tiles');
  const progressBar = header.querySelector<HTMLElement>('.folio-scroll-progress');
  const label = trail.querySelector('[data-trail-label]');
  const count = trail.querySelector('[data-trail-count]');
  const directory = trail.querySelector<HTMLDetailsElement>('.trail-directory');
  const readingAreas = Array.from(trail.querySelectorAll<HTMLElement>('.trail-stop-scroll'));
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
  const last = panels.length - 1;
  if (last < 1) return;

  let pinned = false;
  let active = -1;
  let activeChapter: string | undefined;
  let position = 0;
  let cameraPosition = -1;
  let firstVisible = -1;
  let viewportWidth = 0;
  let cameraWidth = 0;
  let start = 0;
  let step = 1;
  let settled = 0;
  let destination: number | null = null;
  let frame = 0;
  let settleTimer = 0;
  let runTimer = 0;

  const clamp = (value: number) => Math.max(0, Math.min(value, last));

  function panelForHash(hash: string) {
    const element = document.getElementById(hash.slice(1));
    return panels.findIndex(panel => element !== null && panel.contains(element));
  }

  function markActive(index: number) {
    if (index === active) return;
    panels[active]?.removeAttribute('data-current-scene');
    active = index;
    const panel = panels[index];
    panel.setAttribute('data-current-scene', '');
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
  }

  function hideScene(panel: HTMLElement) {
    panel.removeAttribute('data-scene-visible');
    panel.style.removeProperty('transform');
  }

  function renderCamera(next: number) {
    if (next === cameraPosition && viewportWidth === cameraWidth) return;
    const first = Math.floor(next);
    const second = Math.min(first + 1, last);
    if (first !== firstVisible) {
      if (firstVisible >= 0) {
        for (const index of [firstVisible, Math.min(firstVisible + 1, last)]) {
          if (index !== first && index !== second) hideScene(panels[index]);
        }
      }
      for (let index = first; index <= second; index += 1) {
        panels[index].setAttribute('data-scene-visible', '');
      }
      firstVisible = first;
    }

    for (let index = first; index <= second; index += 1) {
      panels[index].style.transform = 'translate3d(' + (index - next) * 100 + '%, 0, 0)';
    }
    const progress = next / last;
    if (runner) runner.style.transform = 'translate3d(' + progress * viewportWidth * .62 + 'px, 0, 0)';
    if (tiles) tiles.style.transform = 'translate3d(' + -(next * 152 % 48) + 'px, 0, 0)';
    if (progressBar) progressBar.style.transform = 'scaleX(' + progress + ')';
    cameraPosition = next;
    cameraWidth = viewportWidth;
  }

  function resetCamera() {
    panels.forEach(hideScene);
    runner?.style.removeProperty('transform');
    tiles?.style.removeProperty('transform');
    progressBar?.style.removeProperty('transform');
    firstVisible = -1;
    cameraPosition = -1;
  }

  function navigate(index: number, behavior: ScrollBehavior = 'instant') {
    window.clearTimeout(settleTimer);
    settled = index;
    const top = start + index * step;
    destination = Math.abs(window.scrollY - top) > 1 ? index : null;
    window.scrollTo({ top, behavior });
    if (behavior === 'instant') update();
  }

  function settle() {
    const nearest = Math.round(position);
    const distance = position - settled;
    const next = nearest === settled && Math.abs(distance) >= .13
      ? clamp(settled + Math.sign(distance)) : nearest;
    if (Math.abs(position - next) > .006) navigate(next, 'smooth');
    else settled = nearest;
  }

  function update() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    if (!pinned) {
      const checkpoint = header.offsetHeight + Math.min(window.innerHeight * .2, 145);
      const next = panels.findLastIndex(panel => panel.getBoundingClientRect().top <= checkpoint);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      markActive(atEnd ? last : Math.max(0, next));
      return;
    }

    const nextPosition = clamp((window.scrollY - start) / step);
    renderCamera(nextPosition);

    if (Math.abs(nextPosition - position) > .002) {
      const direction = nextPosition > position ? 'forward' : 'backward';
      if (stage.dataset.direction !== direction) stage.dataset.direction = direction;
      if (!stage.hasAttribute('data-running')) stage.setAttribute('data-running', '');
      window.clearTimeout(runTimer);
      runTimer = window.setTimeout(stopRunning, 150);
    }
    position = nextPosition;
    markActive(Math.round(position));

    if (destination !== null && Math.abs(position - destination) <= .006) destination = null;
    if (destination === null) {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 190);
    }
  }

  function requestUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  function measure() {
    if (!pinned) return;
    const headerHeight = header.offsetHeight;
    trail.style.setProperty('--trail-header', headerHeight + 'px');
    viewportWidth = stage.clientWidth;
    start = trail.getBoundingClientRect().top + window.scrollY - headerHeight;
    const nextStep = Math.max(1, (trail.offsetHeight - stage.offsetHeight) / last);
    if (active >= 0 && Math.abs(nextStep - step) > 1) {
      window.scrollTo({ top: start + (destination ?? position) * nextStep, behavior: 'instant' });
    }
    step = nextStep;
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
      window.clearTimeout(settleTimer);
      stopRunning();
      if (wasPinned) {
        resetCamera();
        panels[active]?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      requestUpdate();
    }
  }

  function interrupt() {
    if (destination === null) return;
    destination = null;
    settled = Math.round(position);
  }

  function followHash() {
    if (!pinned) return;
    const index = panelForHash(window.location.hash);
    navigate(index < 0 ? 0 : index);
  }

  function onClick(event: MouseEvent) {
    if (!pinned || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (!link) return;
    const index = panelForHash(link.hash);
    if (index < 0) return;

    event.preventDefault();
    if (link.getAttribute('aria-disabled') === 'true') return;
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
    if (directory?.open) directory.open = false;
    const isStep = steps.includes(link);
    navigate(index, isStep && Math.abs(index - position) <= 1.5 ? 'smooth' : 'instant');
    if (!isStep) panels[index].focus({ preventScroll: true });
  }

  function onFocus(event: FocusEvent) {
    const target = event.target;
    if (!pinned || !(target instanceof HTMLElement)) return;
    const index = panels.findIndex(panel => panel.contains(target));
    if (index < 0 || index === destination || Math.abs(index - position) < .025) return;
    navigate(index);
  }

  function onKey(event: KeyboardEvent) {
    if (!pinned || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape' && directory?.open) {
      directory.open = false;
      directory.querySelector('summary')?.focus();
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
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
    window.clearTimeout(settleTimer);
    window.clearTimeout(runTimer);
    resetCamera();
    trail.removeAttribute('data-pinned');
    readingAreas.forEach(area => area.removeAttribute('tabindex'));
  };
}
