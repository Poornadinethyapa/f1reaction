'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCcw, 
  Lightbulb, 
  Play, 
  Pause, 
  Square, 
  Settings,
  Trophy,
  Target,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GameState, Difficulty } from '@/types/game';
import { formatTime } from '@/lib/utils';

interface GameControlsProps {
  gameState: GameState;
  isPlaying: boolean;
  onReset: () => void;
  onHint: () => void;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onSettings: () => void;
  onSolve: () => void;
  timeElapsed: number;
  disabled?: boolean;
}

export default function GameControls({
  gameState,
  isPlaying,
  onReset,
  onHint,
  onPlay,
  onPause,
  onStop,
  onSettings,
  onSolve,
  timeElapsed,
  disabled = false,
}: GameControlsProps) {
  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-orange-400';
      case 'expert': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getDifficultyLabel = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'easy': return 'Easy';
      case 'medium': return 'Medium';
      case 'hard': return 'Hard';
      case 'expert': return 'Expert';
      default: return 'Unknown';
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Game Status */}
      <div className="flex items-center justify-between p-4 bg-glass-white/10 backdrop-blur-md rounded-xl border border-white/20">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-primary-500" />
            <span className="text-white font-semibold">
              {getDifficultyLabel(gameState.difficulty)}
            </span>
            <span className={`text-sm ${getDifficultyColor(gameState.difficulty)}`}>
              {gameState.difficulty.toUpperCase()}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-yellow-500" />
            <span className="text-white/70 text-sm">
              {gameState.queens.length}/{gameState.board.length}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-mono text-primary-500">
              {formatTime(timeElapsed)}
            </div>
            <div className="text-sm text-white/70">Time</div>
          </div>
          
          <div className="text-right">
            <div className="text-xl font-mono text-green-500">
              {gameState.score.toLocaleString()}
            </div>
            <div className="text-sm text-white/70">Score</div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {/* Primary Controls */}
        <div className="flex space-x-2">
          <Button
            variant="glass"
            size="lg"
            onClick={onReset}
            disabled={disabled}
            icon={<RotateCcw className="w-5 h-5" />}
            className="flex-1"
          >
            Reset
          </Button>
          
          <Button
            variant="glass"
            size="lg"
            onClick={onHint}
            disabled={disabled}
            icon={<Lightbulb className="w-5 h-5" />}
            className="flex-1"
          >
            Hint
          </Button>
        </div>

        {/* Playback Controls */}
        <div className="flex space-x-2">
          {isPlaying ? (
            <Button
              variant="secondary"
              size="lg"
              onClick={onPause}
              disabled={disabled}
              icon={<Pause className="w-5 h-5" />}
              className="flex-1"
            >
              Pause
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={onPlay}
              disabled={disabled}
              icon={<Play className="w-5 h-5" />}
              className="flex-1"
            >
              Play
            </Button>
          )}
          
          <Button
            variant="outline"
            size="lg"
            onClick={onStop}
            disabled={disabled}
            icon={<Square className="w-5 h-5" />}
            className="flex-1"
          >
            Stop
          </Button>
        </div>
      </div>

      {/* Secondary Controls */}
      <div className="flex space-x-2">
        <Button
          variant="ghost"
          size="default"
          onClick={onSettings}
          disabled={disabled}
          icon={<Settings className="w-4 h-4" />}
          className="flex-1"
        >
          Settings
        </Button>
        
        <Button
          variant="ghost"
          size="default"
          onClick={onSolve}
          disabled={disabled}
          icon={<Zap className="w-4 h-4" />}
          className="flex-1"
        >
          Solve
        </Button>
      </div>

      {/* Game Progress */}
      <div className="p-4 bg-glass-white/5 backdrop-blur-sm rounded-xl border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/70">Progress</span>
          <span className="text-sm text-white/70">
            {Math.round((gameState.queens.length / gameState.board.length) * 100)}%
          </span>
        </div>
        
        <div className="w-full bg-dark-800 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ 
              width: `${(gameState.queens.length / gameState.board.length) * 100}%` 
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        
        <div className="flex items-center justify-between mt-2 text-xs text-white/50">
          <span>Moves: {gameState.moves}</span>
          <span className={gameState.isValid ? 'text-green-500' : 'text-red-500'}>
            {gameState.isValid ? 'Valid' : 'Invalid'}
          </span>
        </div>
      </div>
    </div>
  );
}
