// UTILS
import { shuffle } from '@utils';
// CONSTANTS
import { PHASES, SEATS, WORDS_PER_ROUND } from './constants';
import { WORDS } from './words';
// TYPES
import type { GameState, Language, Pairing, Seat } from './types';

export const HIDDEN_PAIR = -1;

export const encodePicks = (pairing: Pairing, conceal: boolean) => {
  return pairing.map((value) => (value === null ? '-' : conceal ? '*' : String(value))).join('');
};

export const decodePicks = (picks: string): Pairing => {
  return [...picks].map((char) => (char === '-' ? null : char === '*' ? HIDDEN_PAIR : Number(char)));
};

export const getOtherSeat = (seat: Seat): Seat => {
  return seat === SEATS[0] ? SEATS[1] : SEATS[0];
};

export const getGuesser = (state: GameState) => {
  return getOtherSeat(state.matcher);
};

export const dealWords = (language: Language) => {
  return {
    nouns: shuffle(WORDS[language].nouns).slice(0, WORDS_PER_ROUND),
    adjectives: shuffle(WORDS[language].adjectives).slice(0, WORDS_PER_ROUND),
  };
};

export const createInitialState = (language: Language, totalRounds: number, target: number): GameState => {
  return {
    language,
    totalRounds,
    target,
    round: 1,
    phase: PHASES.MATCHING,
    matcher: SEATS[0],
    ...dealWords(language),
    guess: null,
    score: 0,
    scored: false,
  };
};

export const countCorrect = (pairing: number[], guess: number[]) => {
  return pairing.filter((adjective, noun) => guess[noun] === adjective).length;
};

export const getScoredState = (state: GameState, pairing: number[]): Partial<GameState> => {
  return {
    score: state.score + countCorrect(pairing, state.guess ?? []),
    scored: true,
  };
};

export const isGoalReached = ({ score, target }: Pick<GameState, 'score' | 'target'>) => {
  return score >= target;
};

export const isLastRound = (state: Pick<GameState, 'round' | 'totalRounds' | 'score' | 'target'>) => {
  return state.round >= state.totalRounds || isGoalReached(state);
};

export const getNextRoundState = (state: GameState): Partial<GameState> => {
  if (isLastRound(state)) {
    return { phase: PHASES.FINISHED };
  }

  return {
    phase: PHASES.MATCHING,
    round: state.round + 1,
    matcher: getGuesser(state),
    ...dealWords(state.language),
    guess: null,
    scored: false,
  };
};

export const getRematchState = (state: GameState) => {
  return createInitialState(state.language, state.totalRounds, state.target);
};
