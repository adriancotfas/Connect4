import React from 'react';
import './Board.scss';
import Cell from './Cell';
import { useGame } from '../GameContext';

const Board: React.FC = () => {
  const { MAX_ROWS, MAX_COLS, board, onCellClick, winnerPositions, lastPlaced, clearLastPlaced } = useGame();
  const flat = board.flat();
  
  const boardStyle = {
    '--board-rows': MAX_ROWS,
    '--board-cols': MAX_COLS,
  } as React.CSSProperties;
  
  return (
    <div className="board" style={boardStyle}>
      {flat.map((cell, idx) => {
        const r = Math.floor(idx / MAX_COLS);
        const c = idx % MAX_COLS;
        const isWinner = !!winnerPositions && winnerPositions.some(p => p.r === r && p.c === c);
        const isFalling = !!lastPlaced && lastPlaced.r === r && lastPlaced.c === c;
        return <Cell key={idx} cell={cell} onClick={() => onCellClick(c)} isWinner={isWinner} isFalling={isFalling} clearLastPlaced={clearLastPlaced} />;
      })}
    </div>
  );
};

export default Board;
