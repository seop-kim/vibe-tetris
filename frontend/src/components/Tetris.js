import React, { useState, useEffect, useCallback } from 'react';
import { createStage, checkCollision } from '../utils/gameHelpers';
import { INITIAL_DROP_TIME, MIN_DROP_TIME, DROP_TIME_ACCELERATION, API_BASE_URL } from '../constants/gameConfig';
import { useInterval } from '../hooks/useInterval';
import { usePlayer } from '../hooks/usePlayer';
import { useStage } from '../hooks/useStage';
import { useGameStatus } from '../hooks/useGameStatus';
import Stage from './Stage';
import NextPreview from './NextPreview';

const Tetris = () => {
  const [dropTime, setDropTime] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const [player, updatePlayerPos, resetPlayer, playerRotate, nextTetromino, setBombNext] =
    usePlayer();
  const [stage, setStage, rowsCleared, isBombClear] = useStage(player, resetPlayer);
  const [score, setScore, rows, setRows, level, setLevel] =
    useGameStatus(rowsCleared);

  useEffect(() => {
    if (rowsCleared >= 3 && !isBombClear) {
      console.log(`${rowsCleared} rows cleared! Preparing bomb...`);
      setBombNext();
    }
  }, [rowsCleared, isBombClear, setBombNext]);

  const [topScores, setTopScores] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const fetchTopScores = useCallback(async () => {
    try {
      const response = await fetch(API_BASE_URL);
      const data = await response.json();
      setTopScores(data);
    } catch (error) {
      console.error('Error fetching scores:', error);
    }
  }, []);

  useEffect(() => {
    fetchTopScores();
  }, [fetchTopScores]);

  const saveScore = async () => {
    if (!playerName.trim() || isSaved) return;
    try {
      await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerName: playerName, score: score }),
      });
      setIsSaved(true);
      fetchTopScores();
    } catch (error) {
      console.error('Error saving score:', error);
    }
  };

  const movePlayer = (dir) => {
    if (!checkCollision(player, stage, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0 });
    }
  };

  const startGame = () => {
    setStage(createStage());
    setDropTime(INITIAL_DROP_TIME);
    resetPlayer();
    setGameOver(false);
    setGameStarted(true);
    setScore(0);
    setRows(0);
    setLevel(0);
    setPlayerName('');
    setIsSaved(false);
  };

  const drop = () => {
    if (gameOver) return;

    // 10줄마다 레벨업
    if (rows > (level + 1) * 10) {
      setLevel((prev) => prev + 1);
      const newDropTime = INITIAL_DROP_TIME / (level + 1) + DROP_TIME_ACCELERATION;
      setDropTime(Math.max(newDropTime, MIN_DROP_TIME));
    }

    if (!checkCollision(player, stage, { x: 0, y: 1 })) {
      updatePlayerPos({ x: 0, y: 1, collided: false });
    } else {
      if (player.pos.y < 1) {
        console.log('GAME OVER!!!');
        setGameOver(true);
        setDropTime(null);
      }
      updatePlayerPos({ x: 0, y: 0, collided: true });
    }
  };

  const keyUp = ({ keyCode }) => {
    if (!gameOver) {
      if (keyCode === 40) {
        const newDropTime = INITIAL_DROP_TIME / (level + 1) + DROP_TIME_ACCELERATION;
        setDropTime(Math.max(newDropTime, MIN_DROP_TIME));
      }
    }
  };

  const dropPlayer = () => {
    setDropTime(null);
    drop();
  };

  const hardDrop = () => {
    if (gameOver) return;

    let tempY = 0;
    while (!checkCollision(player, stage, { x: 0, y: tempY + 1 })) {
      tempY += 1;
    }

    updatePlayerPos({ x: 0, y: tempY, collided: true });
  };

  const move = (e) => {
    const { keyCode } = e;
    if (!gameOver) {
      if (keyCode === 37 || keyCode === 38 || keyCode === 39 || keyCode === 40 || keyCode === 32) {
        e.preventDefault();
      }

      if (keyCode === 37) {
        movePlayer(-1);
      } else if (keyCode === 39) {
        movePlayer(1);
      } else if (keyCode === 40) {
        dropPlayer();
      } else if (keyCode === 38) {
        playerRotate(stage, 1);
      } else if (keyCode === 32) {
        hardDrop();
      }
    }
  };

  useInterval(() => {
    drop();
  }, dropTime);

  return (
    <div
      role="button"
      tabIndex="0"
      onKeyDown={(e) => move(e)}
      onKeyUp={keyUp}
      style={{
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at center, #1a1a3a 0%, #050510 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        outline: 'none',
        overflow: 'hidden',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: '40px',
          padding: '40px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '30px',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 40px 100px rgba(0, 0, 0, 0.4)',
        }}
      >
        <div style={{ position: 'relative' }}>
          <Stage stage={stage} />
          {gameOver && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0, 0, 0, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '10px',
                zIndex: 10,
                animation: 'fadeIn 0.5s ease-in-out',
                textAlign: 'center',
                padding: '30px',
                boxSizing: 'border-box',
                backdropFilter: 'blur(5px)',
              }}
            >
              <h2 style={{ color: '#00d4ff', marginBottom: '10px', fontSize: '1.8rem', textShadow: '0 0 10px rgba(0, 212, 255, 0.5)' }}>
                Excellent Work!
              </h2>
              <p style={{ fontSize: '1.4rem', marginBottom: '25px', fontWeight: '300' }}>
                Score: <span style={{ color: '#ffcc00', fontWeight: 'bold' }}>{score}</span>
              </p>
              <div style={{ marginBottom: '25px', width: '100%' }}>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    outline: 'none',
                    fontSize: '1rem',
                    textAlign: 'center',
                    width: '85%',
                    transition: 'all 0.3s',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', alignItems: 'center' }}>
                <button
                  onClick={saveScore}
                  disabled={isSaved || !playerName.trim()}
                  style={{
                    padding: '12px 0',
                    width: '90%',
                    fontSize: '1rem',
                    fontWeight: '600',
                    borderRadius: '12px',
                    border: 'none',
                    background: isSaved 
                      ? 'rgba(255, 255, 255, 0.1)' 
                      : 'linear-gradient(135deg, #00d4ff 0%, #0072ff 100%)',
                    color: isSaved ? 'rgba(255, 255, 255, 0.3)' : 'white',
                    cursor: isSaved ? 'default' : 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    boxShadow: isSaved ? 'none' : '0 5px 15px rgba(0, 114, 255, 0.4)',
                  }}
                >
                  {isSaved ? 'Score Saved!' : 'Save Score'}
                </button>
                <button
                  onClick={startGame}
                  style={{
                    padding: '12px 0',
                    width: '90%',
                    fontSize: '1rem',
                    fontWeight: '600',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'transparent',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>

        <aside style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '25px' }}>
          {/* Next Piece */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            padding: '20px', 
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h3 style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px' }}>Next</h3>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <NextPreview nextTetromino={nextTetromino} />
            </div>
          </div>

          {/* Current Score */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            padding: '20px', 
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>Score</h3>
            <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#ffcc00' }}>{score}</div>
          </div>

          {!gameStarted ? (
            <button
              onClick={startGame}
              style={{
                padding: '20px',
                borderRadius: '20px',
                border: 'none',
                background: 'linear-gradient(135deg, #00d4ff 0%, #0072ff 100%)',
                color: 'white',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 10px 20px rgba(0, 114, 255, 0.3)',
                transition: 'transform 0.2s',
              }}
            >
              START GAME
            </button>
          ) : null}

          {/* Top Scores */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            padding: '20px', 
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            flexGrow: 1
          }}>
            <h3 style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px' }}>Hall of Fame</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topScores.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: i === topScores.length - 1 ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
                    fontSize: '0.95rem',
                  }}
                >
                  <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{s.playerName}</span>
                  <span style={{ fontWeight: 'bold', color: '#00d4ff' }}>{s.score}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
};

const displayStyle = {
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  margin: '0 0 20px 0',
  padding: '20px',
  border: '4px solid #333',
  minHeight: '30px',
  width: '100%',
  borderRadius: '20px',
  color: '#999',
  background: '#000',
  fontFamily: 'Pixel, Arial, Helvetica, sans-serif',
  fontSize: '0.8rem',
};

export default Tetris;
