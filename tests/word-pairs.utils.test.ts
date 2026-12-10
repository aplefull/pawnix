import { describe, expect, it } from 'vitest';
import {
  countCorrect,
  createInitialState,
  dealWords,
  decodePicks,
  encodePicks,
  getNextRoundState,
  getRematchState,
  getScoredState,
  isGoalReached,
  isLastRound,
} from '../src/games/word-pairs/utils';
import { WORDS } from '../src/games/word-pairs/words';

describe('word pairs logic', () => {
  it('deals five different words from the chosen list', () => {
    for (const language of ['ru', 'en'] as const) {
      const { nouns, adjectives } = dealWords(language);

      expect(new Set(nouns).size).toBe(5);
      expect(new Set(adjectives).size).toBe(5);
      expect(nouns.every((noun) => WORDS[language].nouns.includes(noun))).toBe(true);
      expect(adjectives.every((adjective) => WORDS[language].adjectives.includes(adjective))).toBe(true);
    }
  });

  it('has 150 unique words in every list', () => {
    for (const list of Object.values(WORDS).flatMap(({ nouns, adjectives }) => [nouns, adjectives])) {
      expect(new Set(list).size).toBe(150);
    }
  });

  it('counts pairs the guesser got right', () => {
    expect(countCorrect([2, 0, 4, 1, 3], [2, 0, 4, 1, 3])).toBe(5);
    expect(countCorrect([2, 0, 4, 1, 3], [2, 0, 4, 3, 1])).toBe(3);
    expect(countCorrect([2, 0, 4, 1, 3], [0, 1, 2, 3, 4])).toBe(0);
  });

  it('adds the correct pairs to the team score and marks the round scored', () => {
    const state = { ...createInitialState('en', 4, 12), phase: 'reveal' as const, guess: [2, 0, 4, 3, 1], score: 4 };

    expect(getScoredState(state, [2, 0, 4, 1, 3])).toEqual({ score: 7, scored: true });
  });

  it('swaps roles and deals new words for the next round without touching the score', () => {
    const state = {
      ...createInitialState('en', 4, 12),
      phase: 'reveal' as const,
      guess: [2, 0, 4, 3, 1],
      score: 3,
      scored: true,
    };
    const next = getNextRoundState(state);

    expect(next).toMatchObject({ phase: 'matching', round: 2, matcher: 'Two', guess: null, scored: false });
    expect(next.score).toBeUndefined();
    expect(next.nouns).toHaveLength(5);
  });

  it('finishes after the last round without dealing again', () => {
    const state = {
      ...createInitialState('ru', 2, 6),
      round: 2,
      matcher: 'Two' as const,
      phase: 'reveal' as const,
      guess: [0, 1, 2, 3, 4],
      score: 4,
      scored: true,
    };

    expect(isLastRound(state)).toBe(true);
    expect(getNextRoundState(state)).toEqual({ phase: 'finished' });
  });

  it('finishes early once the goal is reached', () => {
    const state = {
      ...createInitialState('en', 6, 12),
      round: 3,
      phase: 'reveal' as const,
      guess: [0, 1, 2, 3, 4],
      score: 12,
      scored: true,
    };

    expect(isGoalReached(state)).toBe(true);
    expect(getNextRoundState(state)).toEqual({ phase: 'finished' });
    expect(isLastRound({ ...state, score: 11 })).toBe(false);
  });

  it('counts the points of the last round before finishing', () => {
    const lastReveal = {
      ...createInitialState('en', 2, 6),
      round: 2,
      matcher: 'Two' as const,
      phase: 'reveal' as const,
      guess: [0, 1, 2, 3, 4],
      score: 3,
    };
    const scored = { ...lastReveal, ...getScoredState(lastReveal, [0, 1, 2, 4, 3]) };

    expect(scored.score).toBe(6);
    expect(isGoalReached(scored)).toBe(true);
    expect(getNextRoundState(scored)).toEqual({ phase: 'finished' });
  });

  it('encodes live picks and hides the matcher pairs', () => {
    expect(encodePicks([2, 0, null, 4, null], false)).toBe('20-4-');
    expect(encodePicks([2, 0, null, 4, null], true)).toBe('**-*-');
    expect(decodePicks('20-4-')).toEqual([2, 0, null, 4, null]);
    expect(decodePicks('**-*-')).toEqual([-1, -1, null, -1, null]);
  });

  it('keeps the settings for a rematch', () => {
    const rematch = getRematchState({ ...createInitialState('ru', 6, 24), round: 6, score: 20, phase: 'finished' });

    expect(rematch).toMatchObject({
      language: 'ru',
      totalRounds: 6,
      target: 24,
      score: 0,
      round: 1,
      phase: 'matching',
      matcher: 'One',
    });
  });
});
