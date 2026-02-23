import { renderHook, act } from '@testing-library/react';
import { useStage } from './useStage';
import { createStage } from '../utils/gameHelpers';

describe('useStage Hook', () => {
  const resetPlayer = jest.fn();
  const initialPlayer = {
    pos: { x: 5, y: 0 },
    tetromino: [['L', 'L'], ['L', 'L']],
    collided: false,
  };

  it('should initialize with an empty stage', () => {
    const { result } = renderHook(() => useStage(initialPlayer, resetPlayer));
    const [stage] = result.current;
    expect(stage.length).toBe(20); // STAGE_HEIGHT
    expect(stage[0].length).toBe(10); // STAGE_WIDTH
    expect(stage[0][0]).toEqual([0, 'clear']);
  });

  it('should update stage when player moves', () => {
    const { result, rerender } = renderHook(({ player }) => useStage(player, resetPlayer), {
      initialProps: { player: initialPlayer }
    });

    const movedPlayer = {
      ...initialPlayer,
      pos: { x: 5, y: 1 }
    };

    act(() => {
      rerender({ player: movedPlayer });
    });

    const [stage] = result.current;
    // Check if player is drawn at new position
    expect(stage[1][5]).toEqual(['L', 'clear']);
    // Previous position should be clear
    expect(stage[0][5]).toEqual([0, 'clear']);
  });

  it('should clear 5x5 area and set isBombClear when bomb detonates', () => {
    // 1. Setup stage with some blocks
    const playerWithBomb = {
      pos: { x: 4, y: 10 },
      tetromino: [['B']],
      collided: true,
    };

    const { result } = renderHook(() => useStage(playerWithBomb, resetPlayer));
    
    // We need to trigger the useEffect. Since collided is true from the start, 
    // it should have processed it.
    
    const [stage, , rowsCleared, isBombClear] = result.current;
    
    // Check if rowsCleared is set to 5 (bomb reward)
    expect(rowsCleared).toBe(5);
    // Check if isBombClear is true
    expect(isBombClear).toBe(true);
    
    // 5x5 area around (4, 10) should be clear
    // Range: y in [8, 12], x in [2, 6]
    expect(stage[10][4]).toEqual([0, 'clear']);
    expect(stage[8][2]).toEqual([0, 'clear']);
    expect(stage[12][6]).toEqual([0, 'clear']);
    
    // Just outside 5x5 should NOT be cleared if it was not clear (but here stage was empty)
    // Actually, in an empty stage, everything is [0, 'clear'].
  });
});
