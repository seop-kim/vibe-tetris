import React from 'react';
import Cell from './Cell';

const Stage = ({ stage }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateRows: `repeat(${stage.length}, 30px)`,
      gridTemplateColumns: `repeat(${stage[0].length}, 30px)`,
      gridGap: '2px',
      border: '8px solid rgba(255, 255, 255, 0.05)',
      borderRadius: '10px',
      background: 'rgba(0, 0, 0, 0.2)',
      padding: '5px',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
    }}
  >
    {stage.map((row) => row.map((cell, x) => <Cell key={x} type={cell[0]} />))}
  </div>
);

export default Stage;
