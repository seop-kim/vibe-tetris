import { TETROMINOS, randomTetromino } from './tetrominos';

describe('Tetrominos', () => {
  it('should have a valid shape for all tetrominos', () => {
    Object.keys(TETROMINOS).forEach(key => {
      const tetromino = TETROMINOS[key];
      expect(tetromino).toHaveProperty('shape');
      expect(Array.isArray(tetromino.shape)).toBe(true);
      expect(tetromino.shape.length).toBeGreaterThan(0);
    });
  });

  it('should have a color for all tetrominos', () => {
    Object.keys(TETROMINOS).forEach(key => {
      const tetromino = TETROMINOS[key];
      expect(tetromino).toHaveProperty('color');
      expect(typeof tetromino.color).toBe('string');
    });
  });

  it('bomb block (B) should be a single block', () => {
    const bomb = TETROMINOS['B'];
    expect(bomb).toBeDefined();
    expect(bomb.shape).toEqual([['B']]);
  });

  it('special block D should be a single dot', () => {
    const dot = TETROMINOS['D'];
    expect(dot).toBeDefined();
    expect(dot.shape).toEqual([['D']]);
  });

  it('randomTetromino should return a valid tetromino and not 0', () => {
    for (let i = 0; i < 100; i++) {
      const tetromino = randomTetromino();
      expect(tetromino).toBeDefined();
      expect(tetromino).toHaveProperty('shape');
      expect(tetromino).toHaveProperty('color');
    }
  });
});
