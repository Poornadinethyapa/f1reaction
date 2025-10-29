'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameEngine } from '@/lib/game-engine';
import { GameState, GameConfig, Position, Queen, Difficulty } from '@/types/game';
import GameBoard from './GameBoard';
import GameControls from './GameControls';
import { formatTime } from '@/lib/utils';

interface GameContainerProps {
  config: GameConfig;
  onGameComplete?: (finalState: GameState) => void;
  onScoreUpdate?: (score: number) => void;
}

export default function GameContainer({ 
  config, 
  onGameComplete, 
  onScoreUpdate 
}: GameContainerProps) {
  const [gameEngine] = useState(() => new GameEngine(config));
  const [gameState, setGameState] = useState<GameState>(gameEngine.getState());
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [hintPosition, setHintPosition] = useState<Position | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && !isGameComplete) {
      interval = setInterval(() => {
        setTimeElapsed(prev => {
          const newTime = prev + 1;
          gameEngine.updateTimeElapsed(newTime);
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isGameComplete, gameEngine]);

  // Update game state when engine state changes
  useEffect(() => {
    const newState = gameEngine.getState();
    setGameState(newState);
    
    if (onScoreUpdate) {
      onScoreUpdate(newState.score);
    }

    if (newState.isComplete && !isGameComplete) {
      setIsGameComplete(true);
      setIsPlaying(false);
      if (onGameComplete) {
        onGameComplete(newState);
      }
    }
  }, [gameEngine, onScoreUpdate, onGameComplete, isGameComplete]);

  const handleCellClick = useCallback((position: Position) => {
    if (isGameComplete) return;

    const cell = gameState.board[position.row][position.col];
    
    if (cell) {
      // Remove queen
      gameEngine.removeQueen(position);
    } else {
      // Place queen
      gameEngine.placeQueen(position);
    }

    setGameState(gameEngine.getState());
  }, [gameState, gameEngine, isGameComplete]);

  const handleQueenClick = useCallback((queen: Queen) => {
    if (isGameComplete) return;
    
    // Remove the clicked queen
    gameEngine.removeQueen(queen.position);
    setGameState(gameEngine.getState());
  }, [gameEngine, isGameComplete]);

  const handleReset = useCallback(() => {
    gameEngine.reset();
    setGameState(gameEngine.getState());
    setTimeElapsed(0);
    setIsPlaying(false);
    setIsGameComplete(false);
    setHintPosition(null);
    setShowHints(false);
  }, [gameEngine]);

  const handleHint = useCallback(() => {
    const hint = gameEngine.getHint();
    if (hint) {
      setHintPosition(hint);
      setShowHints(true);
      
      // Hide hint after 3 seconds
      setTimeout(() => {
        setShowHints(false);
        setHintPosition(null);
      }, 3000);
    }
  }, [gameEngine]);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleStop = useCallback(() => {
    setIsPlaying(false);
    setTimeElapsed(0);
    gameEngine.updateTimeElapsed(0);
    setGameState(gameEngine.getState());
  }, [gameEngine]);

  const handleSolve = useCallback(() => {
    gameEngine.solvePuzzle();
    setGameState(gameEngine.getState());
    setIsGameComplete(true);
    setIsPlaying(false);
  }, [gameEngine]);

  const handleSettings = useCallback(() => {
    // TODO: Implement settings modal
    console.log('Settings clicked');
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto p-4">
      {/* Game Board */}
      <div className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GameBoard
            gameState={gameState}
            onCellClick={handleCellClick}
            onQueenClick={handleQueenClick}
            showHints={showHints}
            hintPosition={hintPosition}
            disabled={isGameComplete}
          />
        </motion.div>
      </div>

      {/* Game Controls */}
      <div className="w-full lg:w-80">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GameControls
            gameState={gameState}
            isPlaying={isPlaying}
            onReset={handleReset}
            onHint={handleHint}
            onPlay={handlePlay}
            onPause={handlePause}
            onStop={handleStop}
            onSettings={handleSettings}
            onSolve={handleSolve}
            timeElapsed={timeElapsed}
            disabled={isGameComplete}
          />
        </motion.div>
      </div>

      {/* Game Complete Overlay */}
      <AnimatePresence>
        {isGameComplete && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-glass-white/20 backdrop-blur-md rounded-2xl border border-white/20 p-8 max-w-md mx-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="text-center">
                <motion.div
                  className="text-6xl mb-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                >
                  🎉
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-2">
                  Puzzle Complete!
                </h2>
                
                <div className="space-y-4 text-white/70">
                  <div className="flex justify-between">
                    <span>Final Score:</span>
                    <span className="font-mono text-primary-500">
                      {gameState.score.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-mono text-green-500">
                      {formatTime(timeElapsed)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Moves:</span>
                    <span className="font-mono text-yellow-500">
                      {gameState.moves}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Difficulty:</span>
                    <span className="font-mono text-secondary-500">
                      {gameState.difficulty.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Play Again
                  </button>
                  
                  <button
                    onClick={() => window.location.reload()}
                    className="flex-1 bg-secondary-500 hover:bg-secondary-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    New Puzzle
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
