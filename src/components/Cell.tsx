import React from 'react';
import './Cell.scss';
import Disc from './Disc';

type CellProps = {
  cell: string | null;
  onClick: () => void;
  isWinner?: boolean;
  isFalling?: boolean;
  clearLastPlaced?: () => void;
};

const Cell: React.FC<CellProps> = ({ cell, onClick, isWinner, isFalling, clearLastPlaced }) => {
  return (
    <div className="cell" onClick={onClick}>
      <div className="cell__hole">
        {cell && <Disc player={cell} isWinner={isWinner} isFalling={isFalling} onFallEnd={clearLastPlaced} />}
      </div>
    </div>
  );
};

export default Cell;
