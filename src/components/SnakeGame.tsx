import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 70;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  
  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood({ x: 15, y: 5 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys and space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) return;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current.y !== 1) {
            setDirection({ x: 0, y: -1 });
            directionRef.current = { x: 0, y: -1 };
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current.y !== -1) {
            setDirection({ x: 0, y: 1 });
            directionRef.current = { x: 0, y: 1 };
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current.x !== 1) {
            setDirection({ x: -1, y: 0 });
            directionRef.current = { x: -1, y: 0 };
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current.x !== -1) {
            setDirection({ x: 1, y: 0 });
            directionRef.current = { x: 1, y: 0 };
          }
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [direction, food, gameOver, isPaused, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-900/50 backdrop-blur-md rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      <div className="flex justify-between w-full max-w-md mb-6 items-center">
        <div 
          className="text-4xl font-digital font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] glitch-text tracking-widest"
          data-text={`SCORE: ${score.toString().padStart(4, '0')}`}
        >
          SCORE: {score.toString().padStart(4, '0')}
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className="p-2 rounded-full bg-gray-800 text-cyan-400 hover:bg-gray-700 hover:text-cyan-300 transition-colors border border-cyan-500/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            title={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
          </button>
          <button 
            onClick={resetGame}
            className="p-2 rounded-full bg-gray-800 text-fuchsia-400 hover:bg-gray-700 hover:text-fuchsia-300 transition-colors border border-fuchsia-500/30 hover:shadow-[0_0_15px_rgba(232,121,249,0.4)]"
            title="Restart"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <div 
        className="relative bg-gray-950 border-2 border-cyan-500/50 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.2)]"
        style={{ 
          width: 'min(80vw, 400px)', 
          height: 'min(80vw, 400px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{
               backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
               backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
             }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          const opacity = Math.max(0.15, 1 - (index / snake.length));
          const scale = isHead ? 1.1 : Math.max(0.4, 0.95 - (index * 0.03));
          
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`${isHead ? 'bg-cyan-300 z-10' : 'bg-cyan-400'} rounded-sm`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                transform: `scale(${scale})`,
                opacity: opacity,
                boxShadow: `0 0 ${isHead ? '15px' : '10px'} rgba(34,211,238,${Math.max(0.4, opacity)})`,
                transition: 'all 0.05s linear'
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(232,121,249,0.8)] animate-pulse"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            transform: 'scale(0.8)'
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h2 className="text-3xl sm:text-4xl font-black text-fuchsia-500 mb-4 drop-shadow-[0_0_15px_rgba(232,121,249,0.8)] tracking-widest text-center">SYSTEM FAILURE</h2>
            <p className="text-cyan-400 font-mono mb-6">FINAL SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 bg-cyan-500/20 text-cyan-300 border border-cyan-400 rounded-lg font-mono font-bold hover:bg-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all"
            >
              REBOOT_SEQUENCE
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-gray-400 font-mono text-xs sm:text-sm flex gap-4 text-center">
        <span>[W,A,S,D] or [ARROWS] to move</span>
        <span className="hidden sm:inline">[SPACE] to pause</span>
      </div>
    </div>
  );
}
