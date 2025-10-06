import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

describe('Connect 4 Game Tests', () => {
  
  // Clear localStorage before each test to ensure clean state
  beforeEach(() => {
    localStorage.clear();
  });
  
  // Test 1: Game renders with initial state
  test('1. Game initializes with empty board and Red player starting', () => {
    render(<App />);
    
    // Check title renders
    expect(screen.getByText(/Connect 4/i)).toBeInTheDocument();
    
    // Check that Red player starts (info panel shows "Red")
    expect(screen.getByText(/Red/i)).toBeInTheDocument();
    
    // Check controls are present
    expect(screen.getByText(/Undo/i)).toBeInTheDocument();
    expect(screen.getByText(/Reset/i)).toBeInTheDocument();
    
    // Check that Undo is initially disabled (no moves yet)
    const undoButton = screen.getByText(/Undo/i);
    expect(undoButton).toBeDisabled();
  });

  // Test 2: Players alternate turns
  test('2. Players alternate between Red and Yellow after each move', async () => {
    render(<App />);
    
    // Red should be starting player
    expect(screen.getByText(/Red/i)).toBeInTheDocument();
    
    // Get all cells (6 rows × 7 columns = 42 cells, but we'll click one column)
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Click first column (any cell in column 0)
    expect(cells.length).toBeGreaterThan(0);
    fireEvent.click(cells[0]);
    
    // After move, should be Yellow's turn
    await waitFor(() => {
      expect(screen.getByText(/Yellow/i)).toBeInTheDocument();
    });
  });

  // Test 3: Undo functionality works correctly
  test('3. Undo button reverts the last move and switches player back', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Make a move
    expect(cells.length).toBeGreaterThan(0);
    fireEvent.click(cells[0]);
    
    // Undo button should now be enabled
    const undoButton = screen.getByText(/Undo/i);
    expect(undoButton).not.toBeDisabled();
    
    // Click undo
    fireEvent.click(undoButton);
    
    // Should be back to Red's turn
    await waitFor(() => {
      expect(screen.getByText(/Red/i)).toBeInTheDocument();
    });
    
    // Undo should be disabled again
    expect(undoButton).toBeDisabled();
  });

  // Test 4: Reset clears the board and restarts game
  test('4. Reset button clears the board and returns to initial state', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Make a few moves
    expect(cells.length).toBeGreaterThan(2);
    fireEvent.click(cells[0]);
    fireEvent.click(cells[1]);
    fireEvent.click(cells[2]);
    
    // Click reset
    const resetButton = screen.getByText(/Reset/i);
    fireEvent.click(resetButton);
    
    // Should be back to Red's turn
    await waitFor(() => {
      expect(screen.getByText(/Red/i)).toBeInTheDocument();
    });
    
    // Undo should be disabled (no history)
    const undoButton = screen.getByText(/Undo/i);
    expect(undoButton).toBeDisabled();
  });

  // Test 5: Winning condition displays winner banner (horizontal)
  test('5. Game detects horizontal win and displays winner', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Simulate a horizontal win for Red on the bottom row
    // Red plays: col 0, 1, 2, 3 (bottom row)
    // Yellow plays: col 0, 1, 2 (second row) to alternate
    
    expect(cells.length).toBeGreaterThanOrEqual(7);
    
    // Red: column 0
    fireEvent.click(cells[0]);
    // Yellow: column 0 (goes on top)
    fireEvent.click(cells[0]);
    
    // Red: column 1
    fireEvent.click(cells[1]);
    // Yellow: column 1
    fireEvent.click(cells[1]);
    
    // Red: column 2
    fireEvent.click(cells[2]);
    // Yellow: column 2
    fireEvent.click(cells[2]);
    
    // Red: column 3 (winning move)
    fireEvent.click(cells[3]);
    
    // Check for winner banner
    await waitFor(() => {
      expect(screen.getByText(/wins/i)).toBeInTheDocument();
    });
    
    // Check Play again button separately
    expect(screen.getByText(/Play again/i)).toBeInTheDocument();
  });

  // Test 6: Winning condition - vertical win
  test('6. Game detects vertical win and displays winner', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Simulate a vertical win for Red in column 0
    // Red plays column 0 four times
    // Yellow plays column 1 three times to alternate
    
    expect(cells.length).toBeGreaterThanOrEqual(7);
    
    // Red: column 0 (bottom)
    fireEvent.click(cells[0]);
    // Yellow: column 1
    fireEvent.click(cells[1]);
    
    // Red: column 0 (2nd from bottom)
    fireEvent.click(cells[0]);
    // Yellow: column 1
    fireEvent.click(cells[1]);
    
    // Red: column 0 (3rd from bottom)
    fireEvent.click(cells[0]);
    // Yellow: column 1
    fireEvent.click(cells[1]);
    
    // Red: column 0 (4th from bottom - winning move)
    fireEvent.click(cells[0]);
    
    // Check for winner banner
    await waitFor(() => {
      expect(screen.getByText(/wins/i)).toBeInTheDocument();
    });
    
    // Check Play again button separately
    expect(screen.getByText(/Play again/i)).toBeInTheDocument();
  });

  // Test 7: Winning condition - diagonal win (down-right)
  test('7. Game detects diagonal win (down-right) and displays winner', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Simulate a diagonal win for Red (down-right)
    // Target Red diagonal: (2,3), (3,2), (4,1), (5,0) - bottom-left to up-right
    // This requires building columns of specific heights
    
    expect(cells.length).toBeGreaterThanOrEqual(7);
    
    // Column 3: needs 4 discs to reach row 2 - Y, Y, Y, R
    // Column 2: needs 3 discs to reach row 3 - Y, Y, R
    // Column 1: needs 2 discs to reach row 4 - Y, R
    // Column 0: needs 1 disc to reach row 5 - R
    
    // Move 1: Red col 0 (5,0) ✓
    fireEvent.click(cells[0]);
    // Move 2: Yellow col 1 (5,1)
    fireEvent.click(cells[1]);
    // Move 3: Red col 1 (4,1) ✓
    fireEvent.click(cells[1]);
    // Move 4: Yellow col 2 (5,2)
    fireEvent.click(cells[2]);
    // Move 5: Red col 3 (5,3)
    fireEvent.click(cells[3]);
    // Move 6: Yellow col 2 (4,2)
    fireEvent.click(cells[2]);
    // Move 7: Red col 2 (3,2) ✓
    fireEvent.click(cells[2]);
    // Move 8: Yellow col 3 (4,3)
    fireEvent.click(cells[3]);
    // Move 9: Red col 4 (filler)
    fireEvent.click(cells[4]);
    // Move 10: Yellow col 3 (3,3)
    fireEvent.click(cells[3]);
    // Move 11: Red col 5 (filler)
    fireEvent.click(cells[5]);
    // Move 12: Yellow col 6 (filler)
    fireEvent.click(cells[6]);
    // Move 13: Red col 3 (2,3) ✓ WINNING MOVE!
    fireEvent.click(cells[3]);
    
    // Check for winner banner
    await waitFor(() => {
      expect(screen.getByText(/wins/i)).toBeInTheDocument();
    });
    
    // Check Play again button separately
    expect(screen.getByText(/Play again/i)).toBeInTheDocument();
  });

    // Test 8: Winning condition - diagonal win (down-left / opposite direction from test 7)
  test('8. Game detects diagonal win (down-left) and displays winner', async () => {
    render(<App />);
    
    const cells = screen.getAllByRole('generic').filter(el => 
      el.className.includes('cell') && !el.className.includes('cell__hole')
    );
    
    // Simulate a diagonal win for Yellow (down-left direction)
    // Target Yellow diagonal: (5,3), (4,4), (3,5), (2,6) - bottom-left going up-right
    // Column 3: needs 1 disc at row 5 - Y
    // Column 4: needs 2 discs at row 4 - R, Y
    // Column 5: needs 3 discs at row 3 - R, R, Y
    // Column 6: needs 4 discs at row 2 - R, R, R, Y
    
    expect(cells.length).toBeGreaterThanOrEqual(7);
    
    // Move 1: Red col 4 (5,4)
    fireEvent.click(cells[4]);
    // Move 2: Yellow col 3 (5,3) ✓
    fireEvent.click(cells[3]);
    // Move 3: Red col 5 (5,5)
    fireEvent.click(cells[5]);
    // Move 4: Yellow col 4 (4,4) ✓
    fireEvent.click(cells[4]);
    // Move 5: Red col 5 (4,5)
    fireEvent.click(cells[5]);
    // Move 6: Yellow col 6 (5,6)
    fireEvent.click(cells[6]);
    // Move 7: Red col 6 (4,6)
    fireEvent.click(cells[6]);
    // Move 8: Yellow col 5 (3,5) ✓
    fireEvent.click(cells[5]);
    // Move 9: Red col 6 (3,6)
    fireEvent.click(cells[6]);
    // Move 10: Yellow col 0 (filler)
    fireEvent.click(cells[0]);
    // Move 11: Red col 1 (filler)
    fireEvent.click(cells[1]);
    // Move 12: Yellow col 6 (2,6) ✓ WINNING MOVE!
    fireEvent.click(cells[6]);
    
    // Check for winner banner
    await waitFor(() => {
      expect(screen.getByText(/wins/i)).toBeInTheDocument();
    });
    
    // Check Play again button separately
    expect(screen.getByText(/Play again/i)).toBeInTheDocument();
  });

});
