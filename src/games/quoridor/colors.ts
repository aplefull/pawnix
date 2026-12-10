// CONSTANTS
import { DEFAULT_COLORS, INITIAL_BOARD_STATE, PAWN_COLOR_STORAGE_KEY, PAWN_COLORS, PLAYERS } from './constants';
// TYPES
import type { GameState, PawnColor, PawnColors, Player } from './types';

export const isPawnColor = (value: unknown): value is PawnColor => {
  return PAWN_COLORS.includes(value as PawnColor);
};

export const getStoredColor = (): PawnColor | null => {
  try {
    const value = localStorage.getItem(PAWN_COLOR_STORAGE_KEY);
    return isPawnColor(value) ? value : null;
  } catch {
    return null;
  }
};

export const storeColor = (color: PawnColor) => {
  try {
    localStorage.setItem(PAWN_COLOR_STORAGE_KEY, color);
  } catch {}
};

export const pickFreeColor = (preferred: PawnColor | null, taken: PawnColor | null): PawnColor => {
  if (preferred && preferred !== taken) return preferred;

  return PAWN_COLORS.find((color) => color !== taken) ?? PAWN_COLORS[0];
};

export const getDisplayColors = (colors: PawnColors): Record<Player, PawnColor> => {
  const one = colors.One ?? pickFreeColor(DEFAULT_COLORS.One, colors.Two);
  const two = colors.Two ?? pickFreeColor(DEFAULT_COLORS.Two, one);

  return { One: one, Two: two };
};

export const createInitialState = (seat: Player, color: PawnColor): GameState => {
  return {
    ...INITIAL_BOARD_STATE,
    colors: {
      One: seat === PLAYERS.PLAYER_1 ? color : null,
      Two: seat === PLAYERS.PLAYER_2 ? color : null,
    },
  };
};
