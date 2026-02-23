import { createStage, checkCollision } from './gameHelpers';
import { STAGE_WIDTH, STAGE_HEIGHT } from '../constants/gameConfig';

describe('gameHelpers', () => {
  it('createStage should create a stage of correct dimensions', () => {
    const stage = createStage();
    expect(stage.length).toBe(STAGE_HEIGHT);
    expect(stage[0].length).toBe(STAGE_WIDTH);
  });

  it('checkCollision should detect collision with stage boundaries', () => {
    const stage = createStage();
    const player = {
      pos: { x: -1, y: 0 },
      tetromino: [['L']],
    };
    // Collision with left wall
    expect(checkCollision(player, stage, { x: 0, y: 0 })).toBe(true);
    
    // Collision with bottom
    player.pos = { x: 0, y: STAGE_HEIGHT };
    expect(checkCollision(player, stage, { x: 0, y: 0 })).toBe(true);
  });

  it('checkCollision should detect collision with other blocks', () => {
    const stage = createStage();
    // Place a block at (1, 1)
    stage[1][1] = ['L', 'merged'];
    
    const player = {
      pos: { x: 0, y: 0 },
      tetromino: [['L']],
    };
    
    // Check collision moving to (1, 1)
    expect(checkCollision(player, stage, { x: 1, y: 1 })).toBe(true);
    // No collision at current position
    expect(checkCollision(player, stage, { x: 0, y: 0 })).toBe(false);
  });

  it('should calculate correct position for hard drop', () => {
    const stage = createStage();
    // Place a block at the bottom
    stage[STAGE_HEIGHT - 1][0] = ['L', 'merged'];

    const player = {
      pos: { x: 0, y: 0 },
      tetromino: [['L']],
    };

    let tempY = 0;
    while (!checkCollision(player, stage, { x: 0, y: tempY + 1 })) {
      tempY += 1;
    }

    // Should stop just above the block at STAGE_HEIGHT - 1
    expect(tempY).toBe(STAGE_HEIGHT - 2);
  });
});
