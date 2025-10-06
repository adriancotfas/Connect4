import React from 'react';
import './Info.scss';
import Disc from './Disc';
import { useGame } from '../GameContext';

type InfoProps = {
  onPlayAgain?: () => void;
};

const Info: React.FC<InfoProps> = ({ onPlayAgain }) => {
  const { currentPlayer, winner } = useGame();
  return (
    <aside className="info">
      <div className="info__card">
        {winner ? (
          <div className="winner-banner">
            <div className="winner-banner__text">Player {winner} wins!</div>
            <button className="winner-banner__button" onClick={onPlayAgain}>Play again</button>
          </div>
        ) : (
          <>
            <div className="info__title">Next turn</div>
            <div className="info__turn">
              <Disc player={currentPlayer} />
              <div className="info__turn-text">{currentPlayer}</div>
            </div>
          </>
        )}
      </div>
      <div className="info__footer">
        {winner ? `Congratulations player ${winner}!` : 'Click a column to drop a disc'}
      </div>
    </aside>
  );
};

export default Info;
