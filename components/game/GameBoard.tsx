'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Zap, Target } from 'lucide-react';
import { GameState, Position, Queen } from '@/types/game';
import { cn } from '@/lib/utils';

interface GameBoardProps {
  gameState: GameState;
  onCellClick: (position: Position) => void;
  onQueenClick: (queen: Queen) => void;
  showHints?: boolean;
  hintPosition?: Position | null;
  disabled?: boolean;
}

export default function GameBoard({
  gameState,
  onCellClick,
  onQueenClick,
  showHints = false,
  hintPosition,
  disabled = false,
}: GameBoardProps) {
  const [hoveredCell, setHoveredCell] = useState<Position | null>(null);
  const [selectedQueen, setSelectedQueen] = useState<Queen | null>(null);

  const boardSize = gameState.board.length;
  const cellSize = Math.min(400 / boardSize, 50);

  const handleCellClick = useCallback((position: Position) => {
    if (disabled) return;
    onCellClick(position);
  }, [disabled, onCellClick]);

  const handleQueenClick = useCallback((queen: Queen, event: React.MouseEvent) => {
    event.stopPropagation();
    if (disabled) return;
    setSelectedQueen(queen);
    onQueenClick(queen);
  }, [disabled, onQueenClick]);

  const isCellHighlighted = useCallback((position: Position) => {
    if (!hoveredCell) return false;
    return hoveredCell.row === position.row && hoveredCell.col === position.col;
  }, [hoveredCell]);

  const isHintCell = useCallback((position: Position) => {
    if (!hintPosition) return false;
    return hintPosition.row === position.row && hintPosition.col === position.col;
  }, [hintPosition]);

  const getCellClasses = useCallback((position: Position) => {
    const baseClasses = 'relative flex items-center justify-center border border-white/20 transition-all duration-200';
    const sizeClasses = `w-${Math.floor(cellSize/4)} h-${Math.floor(cellSize/4)}`;
    
    let stateClasses = '';
    if (isCellHighlighted(position)) {
      stateClasses = 'bg-primary-500/20 border-primary-500/50';
    } else if (isHintCell(position)) {
      stateClasses = 'bg-yellow-500/20 border-yellow-500/50 animate-pulse';
    } else {
      stateClasses = 'hover:bg-white/5 hover:border-white/30';
    }

    return cn(baseClasses, sizeClasses, stateClasses);
  }, [cellSize, isCellHighlighted, isHintCell]);

  const getQueenIcon = (queen: Queen) => {
    if (!queen.isValid) {
      return <Zap className="w-4 h-4 text-red-500" />;
    }
    return <Crown className="w-4 h-4 text-primary-500" />;
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div 
        className="grid gap-1 p-4 bg-dark-900/50 backdrop-blur-sm rounded-xl border border-white/10"
        style={{
          gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
          gridTemplateRows: `repeat(${boardSize}, 1fr)`,
        }}
      >
        {gameState.board.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const position = { row: rowIndex, col: colIndex };
            const isEven = (rowIndex + colIndex) % 2 === 0;
            
            return (
              <motion.div
                key={`${rowIndex}-${colIndex}`}
                className={cn(
                  getCellClasses(position),
                  isEven ? 'bg-dark-800/30' : 'bg-dark-700/30'
                )}
                style={{ minWidth: cellSize, minHeight: cellSize }}
                onMouseEnter={() => setHoveredCell(position)}
                onMouseLeave={() => setHoveredCell(null)}
                onClick={() => handleCellClick(position)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {cell && (
                  <motion.div
                    className="flex items-center justify-center cursor-pointer"
                    onClick={(e) => handleQueenClick(cell, e)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {getQueenIcon(cell)}
                  </motion.div>
                )}
                
                {showHints && isHintCell(position) && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Target className="w-6 h-6 text-yellow-500 animate-pulse" />
                  </motion.div>
                )}
              </motion.div>
            );
          })
        )}
      </div>

      {/* Game Stats */}
      <div className="flex space-x-6 text-sm text-white/70">
        <div className="flex items-center space-x-2">
          <Crown className="w-4 h-4 text-primary-500" />
          <span>{gameState.queens.length}/{boardSize}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500">Score:</span>
          <span className="font-mono">{gameState.score.toLocaleString()}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-green-500">Moves:</span>
          <span className="font-mono">{gameState.moves}</span>
        </div>
      </div>

      {/* Validation Status */}
      <AnimatePresence>
        {!gameState.isValid && gameState.queens.length > 0 && (
          <motion.div
            className="flex items-center space-x-2 text-red-500"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Zap className="w-4 h-4" />
            <span className="text-sm">Queens are in conflict!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Status */}
      <AnimatePresence>
        {gameState.isComplete && (
          <motion.div
            className="flex items-center space-x-2 text-green-500"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Crown className="w-5 h-5" />
            <span className="text-lg font-semibold">Puzzle Complete!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
