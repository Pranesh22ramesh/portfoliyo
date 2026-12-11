import { Flag, Timer, Volume2, VolumeX, X } from 'lucide-react';

export function TrailTimeTrial() {
  return (
    <section className="trail-trial" data-trial-hud aria-label="Time trial" hidden>
      <div className="trail-trial-bar">
        <div className="trail-trial-title"><Timer size={16} aria-hidden="true" /> Time trial</div>
        <div className="trail-trial-stats">
          <span className="trail-trial-clock" role="timer" data-trial-clock aria-label="Race time">00:00.0</span>
          <span data-trial-hits>0 hits</span>
        </div>
        <div className="trail-trial-tools">
          <button type="button" data-trial-sound aria-label="Game sound" aria-pressed="false">
            <Volume2 className="trail-sound-on" size={17} aria-hidden="true" />
            <VolumeX className="trail-sound-off" size={17} aria-hidden="true" />
          </button>
          <button type="button" data-trial-exit aria-label="Exit time trial"><X size={19} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="trail-trial-callout" data-trial-intro hidden>
        <strong data-trial-countdown>3</strong>
        <p>
          <span className="trail-pointer-hint">Press W, Space or ↑ to jump. </span>
          <span className="trail-touch-hint">Tap ↑ to jump. </span>
          Clear the barriers and collect tokens to boost.
        </p>
      </div>
      <div className="trail-trial-callout trail-trial-result" data-trial-result hidden>
        <Flag size={25} aria-hidden="true" />
        <h2>Time trial complete</h2>
        <p data-trial-summary />
        <p data-trial-best />
      </div>
      <span className="trail-trial-feedback" data-trial-feedback aria-hidden="true" />
    </section>
  );
}
