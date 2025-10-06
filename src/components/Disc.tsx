import React from 'react';
import './Disc.scss';

type DiscProps = {
  player: string;
  isWinner?: boolean;
  isFalling?: boolean;
  onFallEnd?: () => void;
};

const Disc: React.FC<DiscProps> = ({ player, isWinner, isFalling, onFallEnd }) => {
  const playerClass = player === 'Red' ? 'disc--red' : 'disc--yellow';
  const winnerClass = isWinner ? 'disc--winner' : '';
  const fallingClass = isFalling ? 'disc--falling' : '';
  const cls = `disc ${playerClass} ${winnerClass} ${fallingClass}`.trim();
  
  return <div className={cls} onAnimationEnd={() => { if (isFalling && onFallEnd) onFallEnd(); }}></div>;
};

export default Disc;
