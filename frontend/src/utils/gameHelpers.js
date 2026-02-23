import { STAGE_WIDTH, STAGE_HEIGHT } from '../constants/gameConfig';

export const createStage = () =>
  Array.from(Array(STAGE_HEIGHT), () =>
    new Array(STAGE_WIDTH).fill([0, 'clear'])
  );

export const checkCollision = (player, stage, { x: moveX, y: moveY }) => {
  for (let y = 0; y < player.tetromino.length; y += 1) {
    for (let x = 0; x < player.tetromino[y].length; x += 1) {
      // 1. 체크 중인 셀이 테트로미노의 실제 블록인지 확인
      if (player.tetromino[y][x] !== 0) {
        if (
          // 2. 스테이지 높이(y) 안에 있는지 확인
          !stage[y + player.pos.y + moveY] ||
          // 3. 스테이지 너비(x) 안에 있는지 확인
          !stage[y + player.pos.y + moveY][x + player.pos.x + moveX] ||
          // 4. 이동하려는 셀이 'clear'가 아닌지 확인
          stage[y + player.pos.y + moveY][x + player.pos.x + moveX][1] !==
            'clear'
        ) {
          return true;
        }
      }
    }
  }
  return false;
};
