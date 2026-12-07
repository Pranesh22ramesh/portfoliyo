'use client';

import { useEffect } from 'react';

export function FolioMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>('.folio-home');
    if (!home) return;

    const chapters = Array.from(home.querySelectorAll<HTMLElement>('[data-journey-chapter]'));
    const links = Array.from(home.querySelectorAll<HTMLAnchorElement>('[data-journey-link]'));
    const header = home.querySelector<HTMLElement>('.folio-header');
    const progressBar = home.querySelector<HTMLElement>('.folio-scroll-progress');
    const hero = home.querySelector<HTMLElement>('.arcade-hero');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let active = '';
    let scrollFrame = 0;
    let stopWalking = 0;
    let previousDistance = -1;

    function updateJourney() {
      scrollFrame = 0;
      const scroll = window.scrollY;
      const remaining = document.documentElement.scrollHeight - window.innerHeight;
      const checkpoint = (header?.offsetHeight ?? 0) + Math.min(window.innerHeight * .19, 135);
      const heroHeight = hero?.offsetHeight ?? 0;
      let current = '';

      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top > checkpoint) break;
        current = chapter.id;
      }
      if (remaining > 0 && remaining - scroll < 2) current = chapters.at(-1)?.id ?? current;

      if (current !== active) {
        active = current;
        for (const link of links) {
          if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      }

      if (!motion.matches || !hero || !progressBar || !heroHeight) return;
      const progress = Math.min(Math.max(scroll / Math.max(remaining, 1), 0), 1);
      const distance = Math.min(Math.max(scroll / heroHeight, 0), 1);
      progressBar.style.transform = 'scaleX(' + progress + ')';
      if (distance === previousDistance) return;

      hero.style.setProperty('--walk-distance', String(distance));
      if (previousDistance >= 0 && distance > 0 && distance < 1) {
        hero.dataset.walking = '';
        window.clearTimeout(stopWalking);
        stopWalking = window.setTimeout(() => { delete hero.dataset.walking; }, 150);
      }
      previousDistance = distance;
    }

    function requestUpdate() {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateJourney);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    motion.addEventListener('change', requestUpdate);
    updateJourney();

    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reveal-visible', '');
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.12 });

    home.querySelectorAll('[data-folio-reveal]').forEach(element => reveal.observe(element));
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motion.removeEventListener('change', requestUpdate);
      window.cancelAnimationFrame(scrollFrame);
      window.clearTimeout(stopWalking);
      reveal.disconnect();
    };
  }, []);

  return null;
}
