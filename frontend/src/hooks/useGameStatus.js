import { useState, useEffect, useCallback } from 'react';

export const useGameStatus = (rowsCleared) => {
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);

  const linePoints = [40, 100, 300, 1200, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];

  const calcScore = useCallback(() => {
    if (rowsCleared > 0) {
      console.log(`Calculating score for ${rowsCleared} rows at level ${level}`);
      const points = linePoints[rowsCleared - 1] || rowsCleared * 1000;
      setScore((prev) => prev + points * (level + 1));
      setRows((prev) => prev + rowsCleared);
    }
  }, [level, rowsCleared]);

  useEffect(() => {
    calcScore();
  }, [calcScore, rowsCleared]);

  return [score, setScore, rows, setRows, level, setLevel];
};
