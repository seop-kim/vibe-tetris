export const TETROMINOS = {
  0: { shape: [[0]], color: '0, 0, 0' },
  I: {
    shape: [
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
    ],
    color: '80, 227, 230',
  },
  J: {
    shape: [
      [0, 'J', 0],
      [0, 'J', 0],
      ['J', 'J', 0],
    ],
    color: '36, 95, 223',
  },
  L: {
    shape: [
      [0, 'L', 0],
      [0, 'L', 0],
      [0, 'L', 'L'],
    ],
    color: '223, 173, 36',
  },
  O: {
    shape: [
      ['O', 'O'],
      ['O', 'O'],
    ],
    color: '223, 217, 36',
  },
  S: {
    shape: [
      [0, 'S', 'S'],
      ['S', 'S', 0],
      [0, 0, 0],
    ],
    color: '48, 211, 56',
  },
  T: {
    shape: [
      [0, 0, 0],
      ['T', 'T', 'T'],
      [0, 'T', 0],
    ],
    color: '132, 61, 198',
  },
  Z: {
    shape: [
      ['Z', 'Z', 0],
      [0, 'Z', 'Z'],
      [0, 0, 0],
    ],
    color: '227, 78, 78',
  },
  // --- New Special Tetrominos ---
  P: {
    shape: [
      ['P', 'P'],
      ['P', 0],
    ],
    color: '255, 105, 180', // Hot Pink
  },
  U: {
    shape: [
      ['U', 0, 'U'],
      ['U', 'U', 'U'],
      [0, 0, 0],
    ],
    color: '144, 238, 144', // Light Green
  },
  X: {
    shape: [
      [0, 'X', 0],
      ['X', 'X', 'X'],
      [0, 'X', 0],
    ],
    color: '255, 165, 0', // Orange
  },
  I2: {
    shape: [
      ['I2', 'I2'],
      [0, 0],
    ],
    color: '200, 200, 200', // Grey
  },
  W: {
    shape: [
      ['W', 0, 0],
      ['W', 'W', 0],
      [0, 'W', 'W'],
    ],
    color: '173, 216, 230', // Light Blue
  },
  D: {
    shape: [[ 'D' ]],
    color: '255, 255, 255', // White
  },
  B: {
    shape: [['B']],
    color: '255, 0, 0', // Red for Bomb
  },
};

export const randomTetromino = () => {
  const tetrominos = 'IJLOSTZPUXWD'; // B(Bomb) is only event-based
  const randTetromino =
    tetrominos[Math.floor(Math.random() * tetrominos.length)];
  return TETROMINOS[randTetromino] || TETROMINOS[0];
};
