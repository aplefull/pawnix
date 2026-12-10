// LIBRARIES
import cx from 'clsx';
import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router';
import { useShallow } from 'zustand/shallow';
// COMPONENTS
import { Button, Panel, Reaction, Spinner, WaitingPanel } from '@components';
import { ColorPrompt } from './ColorPrompt';
import { PlayerBar } from './PlayerBar';
import { Playfield } from './Playfield';
// STORE
import { restartGame, useQuoridor } from '../store';
// UTILS
import { getOpponent, isCurrentPlayerTurn } from '../utils';
import { getDisplayColors } from '../colors';
// CONSTANTS
import { PLAYERS } from '../constants';
// TYPES
import type { Player } from '../types';
// STYLES
import styles from '@styles/games/quoridor/game.module.scss';

type TEndScreenProps = {
  winner: Player;
  player: Player;
};

const EndScreen = ({ winner, player }: TEndScreenProps) => {
  const navigate = useNavigate();

  const isWinner = winner === player;

  const handleRestart = () => {
    restartGame();
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className={styles.overlay}>
      <Panel className={styles.endScreen}>
        <h2 className={styles.result}>{isWinner ? 'You won!' : 'You lost'}</h2>
        <p className={styles.resultText}>{isWinner ? 'Nicely done, congrats!' : "You'll get it next time..."}</p>
        <Reaction isWinner={isWinner} />
        <Button size="lg" fullWidth onClick={handleRestart}>
          Rematch
        </Button>
        <Button variant="secondary" size="lg" fullWidth onClick={handleHome}>
          Home
        </Button>
      </Panel>
    </div>
  );
};

export const Game = () => {
  const { winner, turn, player, players, names, colors, roomId, playerOneWallsLeft, playerTwoWallsLeft } = useQuoridor(
    useShallow((state) => ({
      colors: state.colors,
      winner: state.winner,
      turn: state.turn,
      player: state.player,
      players: state.players,
      names: state.names,
      roomId: state.roomId,
      playerOneWallsLeft: state.playerOneWallsLeft,
      playerTwoWallsLeft: state.playerTwoWallsLeft,
    }))
  );

  const opponent = getOpponent(player);
  const isWaiting = !players.One || !players.Two;
  const isPickingOwnColor = !isWaiting && colors[player] === null;
  const isOpponentPickingColor = !isWaiting && colors[opponent] === null;
  const isReady = !isWaiting && !isPickingOwnColor && !isOpponentPickingColor;

  const displayColors = getDisplayColors(colors);
  const pawnStyle = {
    '--pawn-one': `var(--pawn-${displayColors.One})`,
    '--pawn-two': `var(--pawn-${displayColors.Two})`,
  } as CSSProperties;

  const ownWalls = player === PLAYERS.PLAYER_1 ? playerOneWallsLeft : playerTwoWallsLeft;
  const opponentWalls = player === PLAYERS.PLAYER_1 ? playerTwoWallsLeft : playerOneWallsLeft;
  const isYourTurn = isCurrentPlayerTurn(turn, player);

  return (
    <div className={styles.page} style={pawnStyle}>
      <PlayerBar
        player={opponent}
        uid={players[opponent]}
        name={names[opponent]}
        isYou={false}
        isActive={isReady && !winner && !isYourTurn}
        wallsLeft={opponentWalls}
      />
      <div className={styles.board}>
        <Playfield />
        {isWaiting && roomId && (
          <div className={styles.overlay}>
            <WaitingPanel roomId={roomId} />
          </div>
        )}
        {isPickingOwnColor && (
          <div className={styles.overlay}>
            <ColorPrompt taken={colors[opponent]} />
          </div>
        )}
        {!isPickingOwnColor && isOpponentPickingColor && (
          <div className={styles.overlay}>
            <Panel className={cx(styles.prompt, styles.waiting)}>
              <p className={styles.promptText}>{names[opponent] ?? 'Your opponent'} is picking a pawn...</p>
              <Spinner />
            </Panel>
          </div>
        )}
        {winner && <EndScreen winner={winner} player={player} />}
      </div>
      <PlayerBar
        player={player}
        uid={players[player]}
        name={names[player]}
        isYou
        isActive={isReady && !winner && isYourTurn}
        wallsLeft={ownWalls}
      />
    </div>
  );
};
