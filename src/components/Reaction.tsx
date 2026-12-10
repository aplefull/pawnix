// LIBRARIES
import { memo, useMemo, useState } from 'react';
// UTILS
import { getRandomReaction } from '@utils';
// COMPONENTS
import { Spinner } from '@components';
// STYLES
import styles from '@styles/components/reaction.module.scss';

type TReactionProps = {
  isWinner: boolean;
};

export const Reaction = memo(({ isWinner }: TReactionProps) => {
  const [loading, setLoading] = useState(true);

  const altText = isWinner ? 'You won!' : 'You lost!';
  const src = useMemo(() => getRandomReaction(isWinner), [isWinner]);

  const handleLoad = () => {
    setLoading(false);
  };

  return (
    <div className={styles.frame}>
      <img className={loading ? styles.hidden : styles.image} onLoad={handleLoad} src={src} alt={altText} />
      {loading && <Spinner />}
    </div>
  );
});
