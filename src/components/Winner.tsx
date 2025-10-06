import React from 'react';

type WinnerProps = {
  player: string;
  onPlayAgain: () => void;
};

const Winner: React.FC<WinnerProps> = ({ player, onPlayAgain }) => {
  return (
    <div className="winner-banner">
      <div className="winner-text">Player {player} wins!</div>
      <button onClick={onPlayAgain}>Play again</button>
    </div>
  );
};

export default Winner;
