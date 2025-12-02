import { displayKnightMoves } from './knight.js';

// Generate random test cases
export function generateRandomTest() {
  const randomPosition = () => [
    Math.floor(Math.random() * 8),
    Math.floor(Math.random() * 8)
  ];
  
  return {
    start: randomPosition(),
    end: randomPosition()
  };
}

// Run multiple test cases
export function runTestCases(testCases) {
  console.log('🧪 Running Test Cases\n');
  
  testCases.forEach(({ start, end, description }, index) => {
    console.log(`\n${index + 1}. ${description || `From ${start} to ${end}`}`);
    console.log('='.repeat(50));
    displayKnightMoves(start, end);
  });
}

// Create visual board in HTML
export function createBoardVisualization(path) {
  const board = document.createElement('div');
  board.className = 'grid';
  
  // Create 8x8 board
  for (let row = 7; row >= 0; row--) {
    for (let col = 0; col < 8; col++) {
      const cell = document.createElement('div');
      cell.className = `cell ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
      cell.textContent = '';
      
      // Check if this position is in the path
      const position = [col, row];
      const positionStr = position.toString();
      
      if (path) {
        const pathIndex = path.findIndex(p => p.toString() === positionStr);
        if (pathIndex !== -1) {
          if (pathIndex === 0) {
            cell.className += ' start';
            cell.textContent = 'S';
          } else if (pathIndex === path.length - 1) {
            cell.className += ' end';
            cell.textContent = 'E';
          } else {
            cell.className += ' path';
            cell.textContent = pathIndex;
          }
        }
      }
      
      board.appendChild(cell);
    }
  }
  
  return board;
}
