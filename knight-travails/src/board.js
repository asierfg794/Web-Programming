export default class Board {
  constructor(size = 8) {
    this.size = size;
  }

  // Check if position is within board bounds
  isValidPosition([x, y]) {
    return x >= 0 && x < this.size && y >= 0 && y < this.size;
  }

  // Get all possible knight moves from a position
  getKnightMoves([x, y]) {
    const moves = [
      [x + 2, y + 1],
      [x + 2, y - 1],
      [x - 2, y + 1],
      [x - 2, y - 1],
      [x + 1, y + 2],
      [x + 1, y - 2],
      [x - 1, y + 2],
      [x - 1, y - 2]
    ];

    // Filter out moves that go off the board
    return moves.filter(move => this.isValidPosition(move));
  }

  // Convert position to chess notation (e.g., [0,0] -> "a1")
  toChessNotation([x, y]) {
    const letters = 'abcdefgh';
    return `${letters[x]}${y + 1}`;
  }

  // Convert chess notation to coordinates (e.g., "a1" -> [0,0])
  fromChessNotation(notation) {
    const letters = 'abcdefgh';
    const letter = notation[0].toLowerCase();
    const number = parseInt(notation[1]);
    return [letters.indexOf(letter), number - 1];
  }

  // Display board with path
  displayWithPath(path) {
    const grid = [];
    for (let i = 0; i < this.size; i++) {
      grid[i] = [];
      for (let j = 0; j < this.size; j++) {
        grid[i][j] = ' ';
      }
    }

    // Mark the path
    path.forEach(([x, y], index) => {
      grid[y][x] = index === 0 ? 'S' : 
                   index === path.length - 1 ? 'E' : 
                   index.toString();
    });

    console.log('Board visualization:');
    console.log('  a b c d e f g h');
    for (let i = this.size - 1; i >= 0; i--) {
      let row = `${i + 1}|`;
      for (let j = 0; j < this.size; j++) {
        row += grid[i][j] + '|';
      }
      console.log(row);
    }
  }
}
