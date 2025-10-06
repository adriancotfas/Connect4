import React from 'react';
import './Controls.scss';
import { useGame } from '../GameContext';

type ControlsProps = {
  onUndo?: () => void;
  onReset?: () => void;
  canUndo?: boolean;
};

const Controls: React.FC<ControlsProps> = ({ onUndo, onReset, canUndo }) => {
  const ctx = useGame();
  const undo = onUndo ?? ctx.onUndo;
  const reset = onReset ?? ctx.onReset;
  const can = typeof canUndo === 'boolean' ? canUndo : ctx.history.length > 1;
  return (
    <div className="controls">
      <button className="controls__button" onClick={undo} disabled={!can}>Undo</button>
      <button className="controls__button" onClick={reset}>Reset</button>
    </div>
  );
};

export default Controls;
