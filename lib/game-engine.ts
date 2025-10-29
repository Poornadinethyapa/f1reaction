import { GameState, Position, Queen, Difficulty, GameConfig } from '@/types/game';

export class GameEngine {
  private state: GameState;
  private config: GameConfig;

  constructor(config: GameConfig) {
    this.config = config;
    this.state = this.initializeGame();
  }

  private initializeGame(): GameState {
    const boardSize = this.getBoardSize();
    const board: (Queen | null)[][] = Array(boardSize)
      .fill(null)
      .map(() => Array(boardSize).fill(null));

    return {
      board,
      queens: [],
      difficulty: this.config.difficulty,
      moves: 0,
      timeElapsed: 0,
      isComplete: false,
      isValid: true,
      score: 0,
    };
  }

  private getBoardSize(): number {
    switch (this.config.difficulty) {
      case 'easy': return 6;
      case 'medium': return 8;
      case 'hard': return 10;
      case 'expert': return 12;
      default: return 8;
    }
  }

  public getState(): GameState {
    return { ...this.state };
  }

  public placeQueen(position: Position): boolean {
    if (this.state.isComplete) return false;

    const { row, col } = position;
    const boardSize = this.getBoardSize();

    if (row < 0 || row >= boardSize || col < 0 || col >= boardSize) {
      return false;
    }

    if (this.state.board[row][col] !== null) {
      return false;
    }

    const queen: Queen = {
      id: `queen-${Date.now()}-${Math.random()}`,
      position,
      isPlaced: true,
      isValid: true,
    };

    this.state.board[row][col] = queen;
    this.state.queens.push(queen);
    this.state.moves++;

    this.validateBoard();
    this.checkCompletion();
    this.updateScore();

    return true;
  }

  public removeQueen(position: Position): boolean {
    const { row, col } = position;
    const queen = this.state.board[row][col];

    if (!queen) return false;

    this.state.board[row][col] = null;
    this.state.queens = this.state.queens.filter(q => q.id !== queen.id);
    this.state.moves++;

    this.validateBoard();
    this.updateScore();

    return true;
  }

  private validateBoard(): void {
    const boardSize = this.getBoardSize();
    let isValid = true;

    // Reset all queen validity
    this.state.queens.forEach(queen => {
      queen.isValid = true;
    });

    // Check for conflicts
    for (let i = 0; i < this.state.queens.length; i++) {
      for (let j = i + 1; j < this.state.queens.length; j++) {
        const queen1 = this.state.queens[i];
        const queen2 = this.state.queens[j];

        if (this.isConflict(queen1.position, queen2.position)) {
          queen1.isValid = false;
          queen2.isValid = false;
          isValid = false;
        }
      }
    }

    this.state.isValid = isValid;
  }

  private isConflict(pos1: Position, pos2: Position): boolean {
    // Same row
    if (pos1.row === pos2.row) return true;
    
    // Same column
    if (pos1.col === pos2.col) return true;
    
    // Same diagonal
    const rowDiff = Math.abs(pos1.row - pos2.row);
    const colDiff = Math.abs(pos1.col - pos2.col);
    if (rowDiff === colDiff) return true;

    return false;
  }

  private checkCompletion(): void {
    const boardSize = this.getBoardSize();
    const requiredQueens = boardSize;
    
    if (this.state.queens.length === requiredQueens && this.state.isValid) {
      this.state.isComplete = true;
    }
  }

  private updateScore(): void {
    const baseScore = 1000;
    const difficultyMultiplier = this.getDifficultyMultiplier();
    const timeBonus = Math.max(0, 300 - this.state.timeElapsed) * 2;
    const moveBonus = Math.max(0, this.getOptimalMoves() - this.state.moves) * 10;
    const validityBonus = this.state.isValid ? 100 : 0;

    this.state.score = Math.max(0, 
      (baseScore + timeBonus + moveBonus + validityBonus) * difficultyMultiplier
    );
  }

  private getDifficultyMultiplier(): number {
    switch (this.config.difficulty) {
      case 'easy': return 1;
      case 'medium': return 1.5;
      case 'hard': return 2;
      case 'expert': return 3;
      default: return 1;
    }
  }

  private getOptimalMoves(): number {
    const boardSize = this.getBoardSize();
    return boardSize; // Optimal is placing each queen once
  }

  public getHint(): Position | null {
    if (this.state.isComplete) return null;

    const boardSize = this.getBoardSize();
    const availablePositions: Position[] = [];

    for (let row = 0; row < boardSize; row++) {
      for (let col = 0; col < boardSize; col++) {
        if (this.state.board[row][col] === null) {
          // Check if this position would be valid
          const tempQueen: Queen = {
            id: 'temp',
            position: { row, col },
            isPlaced: true,
            isValid: true,
          };

          let hasConflict = false;
          for (const existingQueen of this.state.queens) {
            if (this.isConflict(tempQueen.position, existingQueen.position)) {
              hasConflict = true;
              break;
            }
          }

          if (!hasConflict) {
            availablePositions.push({ row, col });
          }
        }
      }
    }

    if (availablePositions.length === 0) return null;

    // Return a random valid position
    return availablePositions[Math.floor(Math.random() * availablePositions.length)];
  }

  public solvePuzzle(): void {
    const boardSize = this.getBoardSize();
    const solution = this.findSolution(boardSize);
    
    if (solution) {
      // Clear current board
      this.state.board = Array(boardSize)
        .fill(null)
        .map(() => Array(boardSize).fill(null));
      this.state.queens = [];

      // Place solution queens
      solution.forEach((col, row) => {
        const queen: Queen = {
          id: `solution-${row}`,
          position: { row, col },
          isPlaced: true,
          isValid: true,
        };
        this.state.board[row][col] = queen;
        this.state.queens.push(queen);
      });

      this.state.isComplete = true;
      this.state.isValid = true;
      this.updateScore();
    }
  }

  private findSolution(n: number): number[] | null {
    const board: number[] = new Array(n).fill(-1);
    
    const isSafe = (row: number, col: number): boolean => {
      for (let i = 0; i < row; i++) {
        if (board[i] === col || 
            board[i] === col - (row - i) || 
            board[i] === col + (row - i)) {
          return false;
        }
      }
      return true;
    };

    const solve = (row: number): boolean => {
      if (row === n) return true;

      for (let col = 0; col < n; col++) {
        if (isSafe(row, col)) {
          board[row] = col;
          if (solve(row + 1)) return true;
          board[row] = -1;
        }
      }
      return false;
    };

    return solve(0) ? board : null;
  }

  public reset(): void {
    this.state = this.initializeGame();
  }

  public updateTimeElapsed(time: number): void {
    this.state.timeElapsed = time;
    this.updateScore();
  }
}
