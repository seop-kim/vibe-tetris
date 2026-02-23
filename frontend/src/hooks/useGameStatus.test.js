import { renderHook, act } from '@testing-library/react';
import { useGameStatus } from './useGameStatus';

describe('useGameStatus Hook', () => {
  it('should initialize with default values', () => {
    const { result } = renderHook(() => useGameStatus(0));
    const [score, , rows, , level, ] = result.current;
    expect(score).toBe(0);
    expect(rows).toBe(0);
    expect(level).toBe(0);
  });

  it('should calculate score when 1 row is cleared', () => {
    const { result, rerender } = renderHook(({ rowsCleared }) => useGameStatus(rowsCleared), {
      initialProps: { rowsCleared: 0 }
    });
    
    act(() => {
      rerender({ rowsCleared: 1 });
    });

    const [score, , rows] = result.current;
    expect(score).toBe(40);
    expect(rows).toBe(1);
  });

  it('should calculate score for multiple rows and level multiplier', () => {
    const { result, rerender } = renderHook(({ rowsCleared }) => useGameStatus(rowsCleared), {
      initialProps: { rowsCleared: 0 }
    });

    // Level up manually for test
    const [, , , , , setLevel] = result.current;
    act(() => {
      setLevel(1);
    });

    act(() => {
      rerender({ rowsCleared: 4 });
    });

    const [score, , rows] = result.current;
    // 4 rows = 1200 points. Level 1 (multiplier 2) => 1200 * 2 = 2400
    expect(score).toBe(2400);
    expect(rows).toBe(4);
  });

  it('should handle large number of rows cleared (fallback logic)', () => {
    const { result, rerender } = renderHook(({ rowsCleared }) => useGameStatus(rowsCleared), {
      initialProps: { rowsCleared: 0 }
    });

    act(() => {
      rerender({ rowsCleared: 20 });
    });

    const [score] = result.current;
    // 20 rows is not in linePoints. Fallback = 20 * 1000 = 20000
    expect(score).toBe(20000);
  });
});
