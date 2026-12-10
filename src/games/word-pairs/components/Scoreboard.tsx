// LIBRARIES
import cx from 'clsx';
import { memo } from 'react';
// STORE
import type { Seats } from '@store';
// HOOKS
import { useIsOnline } from '@hooks';
// CONSTANTS
import { SEATS } from '../constants';
// TYPES
import type { Seat } from '../types';
// STYLES
import styles from '@styles/games/word-pairs/game.module.scss';

type TPlayerChipProps = {
  uid: string | null;
  name: string | null;
  isYou: boolean;
  isActive: boolean;
};

type TScoreboardProps = {
  round: number;
  totalRounds: number;
  score: number;
  target: number;
  players: Seats;
  names: Seats;
  seat: Seat;
  activeSeat: Seat | null;
};

const PlayerChip = ({ uid, name, isYou, isActive }: TPlayerChipProps) => {
  const isOnline = useIsOnline(uid);

  return (
    <div className={cx(styles.player, { [styles.active]: isActive, [styles.offline]: !isOnline })}>
      <span className={styles.playerName}>{name ?? 'Waiting...'}</span>
      {isYou && <span className={styles.you}>you</span>}
      {!isOnline && <span className={styles.offlineLabel}>offline</span>}
    </div>
  );
};

export const Scoreboard = memo(
  ({ round, totalRounds, score, target, players, names, seat, activeSeat }: TScoreboardProps) => {
    const progress = Math.min(score / target, 1);

    return (
      <header className={styles.scoreboard}>
        <span className={styles.round}>
          Round {round}/{totalRounds}
        </span>
        <span className={styles.goal}>
          <span className={styles.score}>{score}</span>/{target} points
        </span>
        <div className={styles.players}>
          {SEATS.map((value) => (
            <PlayerChip
              key={value}
              uid={players[value]}
              name={names[value]}
              isYou={value === seat}
              isActive={value === activeSeat}
            />
          ))}
        </div>
        <div className={styles.progress}>
          <div className={styles.progressFill} style={{ width: `${progress * 100}%` }} />
        </div>
      </header>
    );
  }
);
