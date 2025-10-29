export interface Position {
  row: number;
  col: number;
}

export interface Queen {
  id: string;
  position: Position;
  isPlaced: boolean;
  isValid: boolean;
}

export interface GameState {
  board: (Queen | null)[][];
  queens: Queen[];
  difficulty: Difficulty;
  moves: number;
  timeElapsed: number;
  isComplete: boolean;
  isValid: boolean;
  score: number;
}

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';
export type GameMode = 'classic' | 'time-attack' | 'move-optimization' | 'multiplayer';

export interface GameConfig {
  difficulty: Difficulty;
  mode: GameMode;
  boardSize: number;
  timeLimit?: number;
  moveLimit?: number;
}

export interface Player {
  id: string;
  username: string;
  avatar?: string;
  score: number;
  level: number;
  achievements: Achievement[];
  stats: PlayerStats;
}

export interface PlayerStats {
  gamesPlayed: number;
  gamesWon: number;
  bestTime: number;
  bestMoves: number;
  totalScore: number;
  streak: number;
  longestStreak: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
  progress: number;
  maxProgress: number;
}

export interface LeaderboardEntry {
  rank: number;
  player: Player;
  score: number;
  time: number;
  moves: number;
  difficulty: Difficulty;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  entryFee: number;
  prizePool: number;
  maxParticipants: number;
  participants: string[];
  startTime: Date;
  endTime: Date;
  status: 'upcoming' | 'active' | 'finished';
  winner?: string;
}

export interface Challenge {
  id: string;
  from: string;
  to: string;
  puzzle: GameConfig;
  status: 'pending' | 'accepted' | 'completed' | 'expired';
  createdAt: Date;
  expiresAt: Date;
  winner?: string;
}
