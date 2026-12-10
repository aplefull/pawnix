// LIBRARIES
import { useState } from 'react';
// GAMES
import type { TCreateRoomProps } from '@games';
// COMPONENTS
import { Button, SegmentedControl } from '@components';
// UTILS
import { createInitialState } from '../utils';
// CONSTANTS
import {
  DEFAULT_POINTS_PER_ROUND,
  DEFAULT_ROUNDS,
  LANGUAGES,
  POINTS_PER_ROUND_OPTIONS,
  ROUND_OPTIONS,
  SEATS,
} from '../constants';
// TYPES
import type { Language } from '../types';
// STYLES
import styles from '@styles/games/word-pairs/create-room.module.scss';

const ROUND_CHOICES = ROUND_OPTIONS.map((value) => ({ value: value as number, label: String(value) }));

const LANGUAGE_CHOICES = (Object.keys(LANGUAGES) as Language[]).map((value) => ({ value, label: LANGUAGES[value] }));

const getGoalChoices = (rounds: number) => {
  return POINTS_PER_ROUND_OPTIONS.map((points) => ({ value: points as number, label: `${rounds * points} points` }));
};

export const CreateRoom = ({ onCreate }: TCreateRoomProps) => {
  const [rounds, setRounds] = useState<number>(DEFAULT_ROUNDS);
  const [pointsPerRound, setPointsPerRound] = useState<number>(DEFAULT_POINTS_PER_ROUND);
  const [language, setLanguage] = useState<Language>('ru');

  const handleCreate = () => {
    onCreate({ seat: SEATS[0], state: createInitialState(language, rounds, rounds * pointsPerRound) });
  };

  return (
    <div className={styles.settings}>
      <SegmentedControl label="Rounds" options={ROUND_CHOICES} value={rounds} onChange={setRounds} />
      <SegmentedControl
        label="Goal"
        options={getGoalChoices(rounds)}
        value={pointsPerRound}
        onChange={setPointsPerRound}
      />
      <SegmentedControl label="Words" options={LANGUAGE_CHOICES} value={language} onChange={setLanguage} />
      <Button size="lg" fullWidth onClick={handleCreate}>
        Create room
      </Button>
    </div>
  );
};
