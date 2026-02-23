import { useState, useEffect } from 'react';
import { createStage } from '../utils/gameHelpers';

export const useStage = (player, resetPlayer) => {
  const [stage, setStage] = useState(createStage());
  const [rowsCleared, setRowsCleared] = useState(0);
  const [isBombClear, setIsBombClear] = useState(false);

  useEffect(() => {
    setRowsCleared(0);
    setIsBombClear(false);

    const sweepRows = (newStage, bombUsed = false) => {
      let sweptRows = 0;
      const result = newStage.reduce((acc, row) => {
        if (row.findIndex((cell) => cell[0] === 0) === -1) {
          sweptRows += 1;
          acc.unshift(new Array(newStage[0].length).fill([0, 'clear']));
          return acc;
        }
        acc.push(row);
        return acc;
      }, []);
      
      console.log('Swept Rows:', sweptRows);
      if (sweptRows > 0) {
        setRowsCleared(sweptRows);
      }
      if (bombUsed) {
        setIsBombClear(true);
      }
      return result;
    };

    const updateStage = (prevStage) => {
      // 1. 스테이지 초기화 - 바뀐 블록만 비움 (성능 최적화)
      const newStage = prevStage.map((row) =>
        row.map((cell) => (cell[1] === 'clear' ? [0, 'clear'] : cell))
      );

      // 2. 테트로미노 그리기
      const { tetromino, pos, collided } = player;
      tetromino.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const rowIdx = y + pos.y;
            const colIdx = x + pos.x;
            if (newStage[rowIdx] && newStage[rowIdx][colIdx]) {
              newStage[rowIdx][colIdx] = [
                value,
                `${collided ? 'merged' : 'clear'}`,
              ];
            }
          }
        });
      });

      // 3. 충돌 확인 및 리셋
      if (collided) {
        // 폭탄 블록 로직 추가
        const isBomb = tetromino.some(row => row.includes('B'));
        
        if (isBomb) {
          console.log('BOMB DETONATED at', pos.x, pos.y);
          // 폭탄 중심점 찾기 (1x1이므로 pos.x, pos.y가 곧 중심)
          const bombY = pos.y;
          const bombX = pos.x;

          // 5x5 반경 제거 (중심으로부터 -2 ~ +2)
          let blocksDestroyed = 0;
          for (let y = bombY - 2; y <= bombY + 2; y++) {
            for (let x = bombX - 2; x <= bombX + 2; x++) {
              if (newStage[y] && newStage[y][x]) {
                if (newStage[y][x][0] !== 0) {
                  blocksDestroyed++;
                }
                newStage[y][x] = [0, 'clear'];
              }
            }
          }
          // 폭탄은 많은 블록을 제거하므로 적절한 점수 보상을 줌 (예: 5줄 제거 효과)
          setRowsCleared(5); 
          resetPlayer();
          return sweepRows(newStage, true);
        }

        resetPlayer();
        return sweepRows(newStage);
      }

      return newStage;
    };

    setStage((prev) => updateStage(prev));
  }, [player, resetPlayer]); // eslint-disable-line react-hooks/exhaustive-deps

  return [stage, setStage, rowsCleared, isBombClear];
};
