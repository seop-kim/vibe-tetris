import React from 'react';
import { TETROMINOS } from '../utils/tetrominos';

const Cell = ({ type, customStyle }) => (
  <div
    style={{
      width: '30px',
      height: '30px',
      background: type === 0 ? 'rgba(255, 255, 255, 0.03)' : `rgba(${TETROMINOS[type].color}, 0.8)`,
      border: type === 0 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
      borderRadius: '4px',
      boxShadow: type === 0 ? 'none' : `0 0 15px rgba(${TETROMINOS[type].color}, 0.5)`,
      boxSizing: 'border-box',
      ...customStyle,
    }}
  />
);

export default React.memo(Cell);
