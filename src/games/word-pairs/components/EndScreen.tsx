// LIBRARIES
import { useState } from 'react';
import { useNavigate } from 'react-router';
// STORE
import { restartGame } from '../store';
// COMPONENTS
import { Button, Panel, Reaction } from '@components';
// UTILS
import { logger } from '@utils';
import { isGoalReached } from '../utils';
// STYLES
import styles from '@styles/games/word-pairs/game.module.scss';

type TEndScreenProps = {
  score: number;
  target: number;
};

export const EndScreen = ({ score, target }: TEndScreenProps) => {
  const navigate = useNavigate();

  const [restarting, setRestarting] = useState(false);

  const isWin = isGoalReached({ score, target });

  const handleRestart = async () => {
    setRestarting(true);

    try {
      await restartGame();
    } catch (error) {
      logger.error(error);
      setRestarting(false);
    }
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <Panel className={styles.endScreen}>
      <h2 className={styles.result}>{isWin ? 'Goal reached!' : 'Out of rounds'}</h2>
      <p className={styles.finalScore}>
        {score}/{target} points
      </p>
      <Reaction isWinner={isWin} />
      <Button size="lg" fullWidth disabled={restarting} onClick={handleRestart}>
        Rematch
      </Button>
      <Button variant="secondary" size="lg" fullWidth onClick={handleHome}>
        Home
      </Button>
    </Panel>
  );
};
