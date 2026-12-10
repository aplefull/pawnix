// LIBRARIES
import cx from 'clsx';
import { type CSSProperties, memo, useId } from 'react';
// CONSTANTS
import { PAWN_COLORS } from '../constants';
// TYPES
import type { PawnColor } from '../types';
// STYLES
import styles from '@styles/games/quoridor/color-picker.module.scss';

type TColorPickerProps = {
  label: string;
  value: PawnColor;
  taken?: PawnColor | null;
  onChange: (color: PawnColor) => void;
};

const getColorName = (color: PawnColor) => {
  return color[0].toUpperCase() + color.slice(1);
};

export const ColorPicker = memo(({ label, value, taken = null, onChange }: TColorPickerProps) => {
  const name = useId();

  const handleSelect = (color: PawnColor) => () => {
    onChange(color);
  };

  return (
    <fieldset className={styles.field}>
      <legend className={styles.label}>{label}</legend>
      <div className={styles.swatches}>
        {PAWN_COLORS.map((color) => {
          const isTaken = color === taken;

          return (
            <label
              key={color}
              className={cx(styles.swatch, { [styles.selected]: color === value, [styles.taken]: isTaken })}
              style={{ '--swatch': `var(--pawn-${color})` } as CSSProperties}
              title={isTaken ? `${getColorName(color)} (taken)` : getColorName(color)}
            >
              <input
                type="radio"
                name={name}
                value={color}
                checked={color === value}
                disabled={isTaken}
                onChange={handleSelect(color)}
                className={styles.input}
                aria-label={getColorName(color)}
              />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
});
