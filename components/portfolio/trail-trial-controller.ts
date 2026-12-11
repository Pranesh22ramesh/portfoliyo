import { challengePenaltyMs, createTrailChallenge, formatTrailTime, saveTrailBest } from './trail-challenge';
import { createTrailSound } from './trail-sound';

type Mode = 'off' | 'countdown' | 'racing' | 'paused' | 'results';

export function connectTimeTrial(stage: HTMLElement) {
  const hud = stage.querySelector<HTMLElement>('[data-trial-hud]')!;
  const clock = hud.querySelector('[data-trial-clock]')!;
  const hits = hud.querySelector('[data-trial-hits]')!;
  const intro = hud.querySelector<HTMLElement>('[data-trial-intro]')!;
  const countdown = intro.querySelector('[data-trial-countdown]')!;
  const result = hud.querySelector<HTMLElement>('[data-trial-result]')!;
  const summary = result.querySelector('[data-trial-summary]')!;
  const best = result.querySelector('[data-trial-best]')!;
  const feedback = hud.querySelector('[data-trial-feedback]')!;
  const soundButton = hud.querySelector('[data-trial-sound]')!;
  const announcement = stage.querySelector('[data-trail-announcement]')!;
  const track = stage.querySelector<HTMLElement>('.trail-track')!;
  const course = createTrailChallenge();
  const sound = createTrailSound();
  let mode: Mode = 'off';
  let readyMs = 3000;
  let elapsedMs = 0;
  let boostUntil = 0;
  let feedbackUntil = 0;
  let previousLift = 0;

  function setMode(next: Mode) {
    mode = next;
    if (next === 'off') delete stage.dataset.trialState;
    else stage.dataset.trialState = next;
    track.inert = next !== 'off';
    hud.hidden = next === 'off';
    intro.hidden = next !== 'countdown' && next !== 'paused';
    result.hidden = next !== 'results';
  }

  function clearFeedback() {
    feedback.textContent = '';
    delete stage.dataset.trialFeedback;
  }

  function flash(message: string, kind: 'hit' | 'boost') {
    feedback.textContent = message;
    stage.dataset.trialFeedback = kind;
    feedbackUntil = elapsedMs + 850;
  }

  function updateClock() {
    const next = formatTrailTime(course.score(elapsedMs));
    if (clock.textContent !== next) clock.textContent = next;
  }

  return {
    get mode() { return mode; },
    begin() {
      course.reset();
      readyMs = 3000;
      elapsedMs = 0;
      boostUntil = 0;
      feedbackUntil = 0;
      previousLift = 0;
      countdown.textContent = '3';
      hits.textContent = '0 hits';
      updateClock();
      clearFeedback();
      if (sound.enabled) sound.setEnabled(true);
      soundButton.setAttribute('aria-pressed', String(sound.enabled));
      announcement.textContent = 'Time trial. Jump over barriers. Collect tokens to boost.';
      setMode('countdown');
    },
    leave() {
      clearFeedback();
      setMode('off');
    },
    pause() {
      if (mode !== 'countdown' && mode !== 'racing') return;
      countdown.textContent = 'Paused';
      previousLift = 0;
      setMode('paused');
    },
    resume() {
      if (mode !== 'paused') return;
      countdown.textContent = String(Math.ceil(readyMs / 1000));
      setMode(readyMs > 0 ? 'countdown' : 'racing');
    },
    tick(elapsed: number) {
      if (mode === 'countdown') {
        readyMs = Math.max(0, readyMs - elapsed);
        if (readyMs === 0) {
          setMode('racing');
          sound.play('start');
        } else {
          const next = String(Math.ceil(readyMs / 1000));
          if (countdown.textContent !== next) countdown.textContent = next;
        }
        return 0;
      }
      if (mode !== 'racing') return 0;
      elapsedMs += elapsed;
      if (feedbackUntil > 0 && elapsedMs >= feedbackUntil) {
        clearFeedback();
        feedbackUntil = 0;
      }
      updateClock();
      return elapsed * (elapsedMs < boostUntil ? 1.45 : 1) / 1240;
    },
    cross(from: number, to: number, lift: number) {
      if (mode !== 'racing') return;
      if (course.advance(from, to, previousLift, lift)) {
        hits.textContent = `${course.hits} ${course.hits === 1 ? 'hit' : 'hits'}`;
        flash(`+${challengePenaltyMs / 1000}s`, 'hit');
        announcement.textContent = `Barrier hit. ${challengePenaltyMs / 1000} second penalty.`;
        sound.play('hit');
        updateClock();
      }
      previousLift = lift;
    },
    pickup() {
      if (mode !== 'racing') return;
      boostUntil = elapsedMs + 2100;
      flash('Speed boost', 'boost');
      sound.play('pickup');
    },
    jump() { if (mode === 'racing') sound.play('jump'); },
    checkpoint() { if (mode === 'racing') sound.play('checkpoint'); },
    toggleSound() {
      sound.setEnabled(!sound.enabled);
      if (sound.enabled) sound.play('start');
      soundButton.setAttribute('aria-pressed', String(sound.enabled));
    },
    finish(tokens: number) {
      const time = course.score(elapsedMs);
      const record = saveTrailBest(time);
      const timeText = formatTrailTime(time);
      const hitText = course.hits ? `${course.hits} ${course.hits === 1 ? 'hit' : 'hits'}` : 'Clean run';
      summary.textContent = `${timeText} · ${hitText} · ${tokens}/5 tokens`;
      best.textContent = record.bestMs === null ? '' : `${record.isRecord ? 'New personal best' : 'Personal best'} ${formatTrailTime(record.bestMs)}`;
      clearFeedback();
      sound.play('finish');
      setMode('results');
      announcement.textContent = `Time trial complete. ${timeText}. ${hitText}. ${tokens} of 5 tokens.`;
    },
    dispose() { sound.dispose(); },
  };
}
