import {
  challengeClearance,
  challengeHazards,
  challengePenaltyMs,
  createTrailChallenge,
  formatTrailTime,
  readTrailBest,
  saveTrailBest,
} from '../components/portfolio/trail-challenge';

describe('trail challenge', () => {
  it('samples the jump height at each forward crossing', () => {
    const challenge = createTrailChallenge();
    expect(challenge.advance(2.45, 2.55, challengeClearance + 8, challengeClearance - 4)).toBe(false);
    expect(challenge.advance(4.45, 4.55, challengeClearance - 10, challengeClearance + 2)).toBe(true);
    expect(challenge.hits).toBe(1);
    expect(challenge.score(16_400)).toBe(16_400 + challengePenaltyMs);
  });

  it('scores each hazard once and allows a fresh replay', () => {
    const challenge = createTrailChallenge();
    expect(challenge.advance(2.5, 2.5, 0, 0)).toBe(false);
    expect(challenge.advance(2.6, 2.4, 0, 0)).toBe(false);
    expect(challenge.advance(2.4, 2.5, 0, 0)).toBe(true);
    expect(challenge.advance(2.4, 2.6, 0, 0)).toBe(false);
    expect(challenge.hits).toBe(1);

    challenge.reset();
    expect(challenge.advance(0, 16, 0, 0)).toBe(true);
    expect(challenge.hits).toBe(challengeHazards.length);
  });

  it('formats elapsed and penalized times in tenths of a second', () => {
    expect(formatTrailTime(0)).toBe('00:00.0');
    expect(formatTrailTime(18_453)).toBe('00:18.4');
    expect(formatTrailTime(67_890)).toBe('01:07.8');
  });
});

describe('trail records', () => {
  it('keeps the fastest score for each mode', () => {
    const records = new Map<string, string>();
    const storage = {
      getItem: (key: string) => records.get(key) ?? null,
      setItem: (key: string, value: string) => { records.set(key, value); },
    };
    expect(readTrailBest(storage)).toBeNull();
    expect(saveTrailBest(16_420, storage)).toEqual({ bestMs: 16_420, isRecord: true });
    expect(saveTrailBest(16_420, storage)).toEqual({ bestMs: 16_420, isRecord: false });
    expect(saveTrailBest(18_420, storage)).toEqual({ bestMs: 16_420, isRecord: false });
    expect(saveTrailBest(16_100, storage)).toEqual({ bestMs: 16_100, isRecord: true });
    expect(saveTrailBest(34_540, storage, 'tour')).toEqual({ bestMs: 34_540, isRecord: true });
    expect(readTrailBest(storage)).toBe(16_100);
  });

  it('ignores corrupt records and tolerates unavailable storage', () => {
    const storage = {
      getItem: () => 'broken',
      setItem: () => { throw new Error('storage unavailable'); },
    };
    expect(readTrailBest(storage)).toBeNull();
    expect(saveTrailBest(14_100, null)).toEqual({ bestMs: null, isRecord: false });
    expect(saveTrailBest(14_100, storage)).toEqual({ bestMs: null, isRecord: false });
    expect(readTrailBest({
      getItem: () => { throw new Error('storage unavailable'); },
      setItem: storage.setItem,
    })).toBeNull();
  });
});
