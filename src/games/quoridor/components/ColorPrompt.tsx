// LIBRARIES
import { useState } from 'react';
// STORE
import { pickColor } from '../store';
// COMPONENTS
import { Button, Panel } from '@components';
import { ColorPicker } from './ColorPicker';
// UTILS
import { logger } from '@utils';
import { getStoredColor, pickFreeColor, storeColor } from '../colors';
// TYPES
import type { PawnColor } from '../types';
// STYLES
import styles from '@styles/games/quoridor/game.module.scss';

type TColorPromptProps = {
  taken: PawnColor | null;
};

export const ColorPrompt = ({ taken }: TColorPromptProps) => {
  const [color, setColor] = useState<PawnColor>(() => pickFreeColor(getStoredColor(), taken));
  const [saving, setSaving] = useState(false);

  const handleReady = async () => {
    setSaving(true);
    storeColor(color);

    try {
      await pickColor(color);
    } catch (error) {
      logger.error(error);
      setSaving(false);
    }
  };

  return (
    <Panel className={styles.prompt}>
      <ColorPicker label="Pick your pawn" value={color} taken={taken} onChange={setColor} />
      <Button size="lg" fullWidth disabled={saving || color === taken} onClick={handleReady}>
        Ready
      </Button>
    </Panel>
  );
};
