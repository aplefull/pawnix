// CONSTANTS
import type { PAWN_COLORS, PLAYERS } from './constants';

export type Position = {
  row: number;
  col: number;
};

export type Player = (typeof PLAYERS)[keyof typeof PLAYERS];

export type WallOrientation = 'horizontal' | 'vertical';

export type Wall = Position & {
  orientation: WallOrientation;
};

export type Players = Record<Player, string | null>;

export type PawnColor = (typeof PAWN_COLORS)[number];

export type PawnColors = Record<Player, PawnColor | null>;

export type BoardState = {
  walls: Wall[];
  playerOnePos: Position;
  playerTwoPos: Position;
  playerOneWallsLeft: number;
  playerTwoWallsLeft: number;
  turn: Player;
  winner: Player | null;
};

export type GameState = BoardState & {
  colors: PawnColors;
};
