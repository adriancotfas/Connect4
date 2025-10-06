
/* 
  This is a React + TypeScript project created with Create React App.
  The goal is to create a Connect 4 game.

  The purpose of this test is to cover general practices, design and structure, as well as
  algorithmic solutions for a smaller project.
  You can make assumptions if nothing is specifically states, but be sure to document
  these.

  The result should be a GUI where a game of Connect 4 can be played between two
  people.

  You are expected to build a GUI where two players can take alternate turns.
  The state should be saved, so if the page is reloaded the game can be continued.
  We all make mistakes, maybe we sneeze when we are about to place our disc, it
  should be possible to go back in time and make new decisions about where to
  place a disc.
  Showcase your skills as a professional programmer when working on the
  project.

*/

import React from 'react';
import './App.scss';
import Board from './components/Board';
import Controls from './components/Controls';
import Info from './components/Info';
import { GameContext, BoardType } from './GameContext';

export default function App() {

  const MAX_ROWS = 6;
  const MAX_COLS = 9;
  const DISKS_IN_A_ROW = 4;

  const STORAGE_KEY = 'connect4-game-state';

  // Helper function to load game state from localStorage
  const loadGameState = (): { board: BoardType; currentPlayer: string; history: BoardType[] } => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        return {
          board: parsed.board as BoardType,
          currentPlayer: parsed.currentPlayer as string,
          history: parsed.history as BoardType[],
        };
      }
    } catch (error) {
      console.error('Error loading game state:', error);
    }
    // Return default state if nothing saved or error
    const emptyBoard: BoardType = Array(MAX_ROWS).fill(null).map(() => Array(MAX_COLS).fill(null));
    return {
      board: emptyBoard,
      currentPlayer: 'Red',
      history: [emptyBoard],
    };
  };

  // Initialize game state from localStorage or defaults
  const initialState = loadGameState();
  const [board, setBoard] = React.useState(initialState.board);
  const [currentPlayer, setCurrentPlayer] = React.useState(initialState.currentPlayer);
  const [history, setHistory] = React.useState(initialState.history);
  // track the last placed disc for animation
  const [lastPlaced, setLastPlaced] = React.useState<{ r: number; c: number } | null>(null);

  // Save game state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      const stateToSave = {
        board,
        currentPlayer,
        history,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (error) {
      console.error('Error saving game state:', error);
    }
  }, [board, currentPlayer, history]);

  // Handle player move
  const handleMove = (col: number) => {
    if (winnerInfo) return; // no moves after win
    // Find the lowest empty row in the selected column
    const newBoard = board.map(row => row.slice());
    for (let row = MAX_ROWS - 1; row >= 0; row--) {
      if (!newBoard[row][col]) {
        newBoard[row][col] = currentPlayer;
        setLastPlaced({ r: row, c: col });
        break;
      }
      else if (row === 0) return; // column full
    }
    // Update game history
    const newHistory = [...history, newBoard.map(r => r.slice())];
    setBoard(newBoard.map(r => r.slice()));
    // Switch to next player
    const moves = newHistory.length - 1;
    setCurrentPlayer(moves % 2 === 0 ? 'Red' : 'Yellow');
    setHistory(newHistory);
  };

  // Undo last move
  const handleUndo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      const prevBoard = newHistory[newHistory.length - 1].map(r => r.slice());
      setHistory(newHistory);
      setBoard(prevBoard);
      const moves = newHistory.length - 1;
      setCurrentPlayer(moves % 2 === 0 ? 'Red' : 'Yellow');
    }
  };

  // Redo last undone move
  

  // Handle reset
  const handleReset = () => {
    const emptyBoard = Array(MAX_ROWS).fill(null).map(() => Array(MAX_COLS).fill(null));
    setBoard(emptyBoard);
    setCurrentPlayer('Red');
    setHistory([emptyBoard]);
  };
  
  // Check for win condition
  // Return winning player and list of winning coordinates, or null
  const findWinner = (): { player: string; positions: { r: number; c: number }[] } | null => {
    // Horizontal, vertical, and diagonal checks
    for (let row = 0; row < MAX_ROWS; row++) {
      for (let col = 0; col < MAX_COLS; col++) {
        const position = board[row][col];
        if (!position) continue;
        
        // horizontal
        if (col + DISKS_IN_A_ROW - 1 < MAX_COLS) {
          let match = true;
          for (let i = 1; i < DISKS_IN_A_ROW; i++) {
            if (board[row][col + i] !== position) {
              match = false;
              break;
            }
          }
          if (match) {
            const positions = [];
            for (let i = 0; i < DISKS_IN_A_ROW; i++) {
              positions.push({ r: row, c: col + i });
            }
            return { player: position, positions };
          }
        }
        
        // vertical
        if (row + DISKS_IN_A_ROW - 1 < MAX_ROWS) {
          let match = true;
          for (let i = 1; i < DISKS_IN_A_ROW; i++) {
            if (board[row + i][col] !== position) {
              match = false;
              break;
            }
          }
          if (match) {
            const positions = [];
            for (let i = 0; i < DISKS_IN_A_ROW; i++) {
              positions.push({ r: row + i, c: col });
            }
            return { player: position, positions };
          }
        }
        
        // diagonal down-right
        if (row + DISKS_IN_A_ROW - 1 < MAX_ROWS && col + DISKS_IN_A_ROW - 1 < MAX_COLS) {
          let match = true;
          for (let i = 1; i < DISKS_IN_A_ROW; i++) {
            if (board[row + i][col + i] !== position) {
              match = false;
              break;
            }
          }
          if (match) {
            const positions = [];
            for (let i = 0; i < DISKS_IN_A_ROW; i++) {
              positions.push({ r: row + i, c: col + i });
            }
            return { player: position, positions };
          }
        }
        
        // diagonal up-right
        if (row - (DISKS_IN_A_ROW - 1) >= 0 && col + DISKS_IN_A_ROW - 1 < MAX_COLS) {
          let match = true;
          for (let i = 1; i < DISKS_IN_A_ROW; i++) {
            if (board[row - i][col + i] !== position) {
              match = false;
              break;
            }
          }
          if (match) {
            const positions = [];
            for (let i = 0; i < DISKS_IN_A_ROW; i++) {
              positions.push({ r: row - i, c: col + i });
            }
            return { player: position, positions };
          }
        }
      }
    }
    return null;
  };

  const winnerInfo = findWinner();

  // clear lastPlaced after the animation ends (callback from Disc)
  const clearLastPlaced = React.useCallback(() => setLastPlaced(null), []);

  // When there is a winner, keep the board and show the winning discs; render a banner instead of alert

  const ctxValue = {
    MAX_ROWS,
    MAX_COLS,
    DISKS_IN_A_ROW,
    board,
    currentPlayer,
    history,
    lastPlaced,
    winner: winnerInfo?.player ?? null,
    winnerPositions: winnerInfo?.positions ?? null,
    onCellClick: handleMove,
    onUndo: handleUndo,
    onReset: handleReset,
    clearLastPlaced,
  };

  return (
    <GameContext.Provider value={ctxValue}>
      <div className="app">
        <h1 className="app__title">Connect 4</h1>
        <div className="app__board-wrapper">
          <Board />
          <Info onPlayAgain={handleReset} />
        </div>
        <Controls onUndo={handleUndo} onReset={handleReset} canUndo={history.length > 1} />
      </div>
    </GameContext.Provider>
  );
}
