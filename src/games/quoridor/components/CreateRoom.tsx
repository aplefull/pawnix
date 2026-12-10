// LIBRARIES
import { useState } from 'react';
// GAMES
import type { TCreateRoomProps } from '@games';
// COMPONENTS
import { Button, SegmentedControl } from '@components';
import { ColorPicker } from './ColorPicker';
// UTILS
import { createInitialState, getStoredColor, pickFreeColor, storeColor } from '../colors';
// CONSTANTS
import { PLAYERS } from '../constants';
// TYPES
import type { PawnColor, Player } from '../types';
// STYLES
import styles from '@styles/games/quoridor/create-room.module.scss';

const ORDER_CHOICES = [
  { value: PLAYERS.PLAYER_1, label: 'First' },
  { value: PLAYERS.PLAYER_2, label: 'Second' },
] as const;

export const CreateRoom = ({ onCreate }: TCreateRoomProps) => {
  const [color, setColor] = useState<PawnColor>(() => pickFreeColor(getStoredColor(), null));
  const [seat, setSeat] = useState<Player>(PLAYERS.PLAYER_1);

  const handleCreate = () => {
    storeColor(color);
    onCreate({ seat, state: createInitialState(seat, color) });
  };

  return (
    <div className={styles.settings}>
      <ColorPicker label="Pick your pawn" value={color} onChange={setColor} />
      <SegmentedControl label="Move" options={ORDER_CHOICES} value={seat} onChange={setSeat} />
      <Button size="lg" fullWidth onClick={handleCreate}>
        Create room
      </Button>
    </div>
  );
};
