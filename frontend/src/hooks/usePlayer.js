import { useState, useCallback } from 'react';
import { TETROMINOS, randomTetromino } from '../utils/tetrominos';
import { checkCollision } from '../utils/gameHelpers';
import { STAGE_WIDTH } from '../constants/gameConfig';

export const usePlayer = () => {
  const [player, setPlayer] = useState({
    pos: { x: 0, y: 0 },
    tetromino: TETROMINOS[0].shape,
    collided: false,
  });

  const [bombReady, setBombReady] = useState(false);
  const [nextTetromino, setNextTetromino] = useState(randomTetromino().shape);

  const setBombNext = useCallback(() => {
    setBombReady(true);
  }, []);

  const rotate = (matrix, dir) => {
    // 행을 열로 변환
    const rotatedTetromino = matrix.map((_, index) =>
      matrix.map((col) => col[index])
    );
    // 각 행을 뒤집어서 회전 완성
    if (dir > 0) return rotatedTetromino.map((row) => row.reverse());
    return rotatedTetromino.reverse();
  };

  const playerRotate = (stage, dir) => {
    // 폭탄 블록은 회전하지 않음 (선택 사항)
    if (player.tetromino.some(row => row.includes('B'))) return;

    const clonedPlayer = {
      ...player,
      tetromino: rotate(player.tetromino, dir)
    };

    const pos = clonedPlayer.pos.x;
    let offset = 1;
    while (checkCollision(clonedPlayer, stage, { x: 0, y: 0 })) {
      clonedPlayer.pos.x += offset;
      offset = -(offset + (offset > 0 ? 1 : -1));
      if (offset > clonedPlayer.tetromino[0].length) {
        clonedPlayer.tetromino = rotate(clonedPlayer.tetromino, -dir);
        clonedPlayer.pos.x = pos;
        return;
      }
    }
    setPlayer(clonedPlayer);
  };

  const updatePlayerPos = ({ x, y, collided }) => {
    setPlayer((prev) => ({
      ...prev,
      pos: { x: prev.pos.x + x, y: prev.pos.y + y },
      collided,
    }));
  };

  const resetPlayer = useCallback(() => {
    setPlayer({
      pos: { x: STAGE_WIDTH / 2 - 2, y: 0 },
      tetromino: bombReady ? TETROMINOS['B'].shape : nextTetromino,
      collided: false,
    });
    setNextTetromino(randomTetromino().shape);
    setBombReady(false);
  }, [bombReady, nextTetromino]);

  return [player, updatePlayerPos, resetPlayer, playerRotate, nextTetromino, setBombNext];
};
