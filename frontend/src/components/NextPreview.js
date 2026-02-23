import React from 'react';
import Cell from './Cell';

const NextPreview = ({ nextTetromino }) => {
  if (!nextTetromino || !nextTetromino.length) return null;

  return (
    <div
      style={{
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateRows: `repeat(${nextTetromino.length}, 25px)`,
        gridTemplateColumns: `repeat(${nextTetromino[0].length}, 25px)`,
        gridGap: '1px',
        border: '4px solid #333',
        background: '#111',
        width: 'fit-content',
        margin: '0 auto 20px',
      }}
    >
      {nextTetromino.map((row, y) =>
        row.map((type, x) => (
          <div key={`${y}-${x}`} style={{ width: '25px', height: '25px' }}>
            {type !== 0 && (
              <Cell type={type} customStyle={{ width: '25px', height: '25px' }} />
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default NextPreview;
