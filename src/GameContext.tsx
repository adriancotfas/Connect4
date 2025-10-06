import React from 'react';

export type BoardType = (string | null)[][];

export type GameContextType = {
  MAX_ROWS: number;
  MAX_COLS: number;
  DISKS_IN_A_ROW: number;
  board: BoardType;
  currentPlayer: string;
  history: BoardType[];
  lastPlaced: { r: number; c: number } | null;
  winner?: string | null;
  winnerPositions?: { r: number; c: number }[] | null;
  onCellClick: (col: number) => void;
  onUndo: () => void;
  onReset: () => void;
  clearLastPlaced?: () => void;
};

export const GameContext = React.createContext<GameContextType | null>(null);

export const useGame = () => {
  const ctx = React.useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameContext provider');
  return ctx;
};

export default GameContext;
