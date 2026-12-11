export const challengeHazards = [2.5, 4.5, 6.5, 8.5, 11.5, 13.5] as const;
export const challengeClearance = 22;
export const challengePenaltyMs = 2_000;

export function createTrailChallenge() {
  const crossed = new Set<number>();
  let hits = 0;

  return {
    get hits() {
      return hits;
    },
    reset() {
      crossed.clear();
      hits = 0;
    },
    advance(previousPosition: number, nextPosition: number, previousLift: number, nextLift: number) {
      if (!(nextPosition > previousPosition)) return false;

      let hit = false;
      for (const hazard of challengeHazards) {
        if (previousPosition >= hazard || nextPosition < hazard || crossed.has(hazard)) continue;
        crossed.add(hazard);

        // Sample the jump at the crossing, even when a frame skips past the obstacle.
        const crossing = (hazard - previousPosition) / (nextPosition - previousPosition);
        const lift = previousLift + (nextLift - previousLift) * crossing;
        if (lift < challengeClearance) {
          hits++;
          hit = true;
        }
      }
      return hit;
    },
    score(elapsedMs: number) {
      return Math.round(Math.max(0, elapsedMs)) + hits * challengePenaltyMs;
    },
  };
}

export function formatTrailTime(ms: number) {
  const tenths = Number.isFinite(ms) ? Math.floor(Math.max(0, ms) / 100) : 0;
  const minutes = String(Math.floor(tenths / 600)).padStart(2, '0');
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0');
  return `${minutes}:${seconds}.${tenths % 10}`;
}

type RecordStorage = Pick<Storage, 'getItem' | 'setItem'>;

function browserStorage(): RecordStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

const recordKey = (mode: string) => `portfolio-trail-best-v1:${mode}`;

export function readTrailBest(storage = browserStorage(), mode = 'challenge'): number | null {
  try {
    const bestMs = Number(storage?.getItem(recordKey(mode)));
    return Number.isSafeInteger(bestMs) && bestMs > 0 ? bestMs : null;
  } catch {
    return null;
  }
}

export function saveTrailBest(scoreMs: number, storage = browserStorage(), mode = 'challenge') {
  const bestMs = readTrailBest(storage, mode);
  const nextBest = Math.round(scoreMs);
  if (!storage || !Number.isSafeInteger(nextBest) || nextBest <= 0 || (bestMs !== null && bestMs <= nextBest)) {
    return { bestMs, isRecord: false };
  }
  try {
    storage.setItem(recordKey(mode), String(nextBest));
    return { bestMs: nextBest, isRecord: true };
  } catch {
    return { bestMs, isRecord: false };
  }
}
