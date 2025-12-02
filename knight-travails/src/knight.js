import Board from './board.js';

export function knightMoves(start, end) {
  const board = new Board();
  
  // Validate input
  if (!board.isValidPosition(start) || !board.isValidPosition(end)) {
    throw new Error('Invalid positions. Coordinates must be between [0,0] and [7,7]');
  }

  // If start and end are the same
  if (start[0] === end[0] && start[1] === end[1]) {
    return [start];
  }

  // BFS implementation
  const queue = [[start, [start]]]; // [currentPosition, pathSoFar]
  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const [current, path] = queue.shift();

    // Get all possible knight moves from current position
    const moves = board.getKnightMoves(current);

    for (const move of moves) {
      // Skip if already visited
      if (visited.has(move.toString())) {
        continue;
      }

      // Create new path including this move
      const newPath = [...path, move];
      
      // Check if we reached the destination
      if (move[0] === end[0] && move[1] === end[1]) {
        return newPath;
      }

      // Mark as visited and add to queue
      visited.add(move.toString());
      queue.push([move, newPath]);
    }
  }

  // If no path found (shouldn't happen on a chessboard)
  return null;
}

// Helper function to format and display results
export function displayKnightMoves(start, end) {
  try {
    const path = knightMoves(start, end);
    
    if (!path) {
      console.log(`No path found from ${start} to ${end}`);
      return null;
    }

    const moves = path.length - 1;
    console.log(`\n♞ Knight's Travails: ${start} → ${end}`);
    console.log(`You made it in ${moves} move${moves !== 1 ? 's' : ''}! Here's your path:`);
    
    const board = new Board();
    path.forEach(position => {
      const chessNotation = board.toChessNotation(position);
      console.log(`  [${position}] (${chessNotation})`);
    });
    
    board.displayWithPath(path);
    
    return path;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return null;
  }
}
