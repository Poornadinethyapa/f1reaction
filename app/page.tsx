'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Crown, 
  Trophy, 
  Zap, 
  Users, 
  Target, 
  Play,
  Settings,
  Award,
  TrendingUp,
  Globe
} from 'lucide-react';
import GameContainer from '@/components/game/GameContainer';
import { GameConfig, Difficulty } from '@/types/game';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const [gameConfig, setGameConfig] = useState<GameConfig>({
    difficulty: 'medium',
    mode: 'classic',
    boardSize: 8,
  });
  const [showGame, setShowGame] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  const handleStartGame = (difficulty: Difficulty) => {
    const boardSize = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : difficulty === 'hard' ? 10 : 12;
    setGameConfig({
      difficulty,
      mode: 'classic',
      boardSize,
    });
    setShowGame(true);
  };

  const handleGameComplete = (finalState: any) => {
    console.log('Game completed:', finalState);
    // TODO: Handle game completion (save score, show leaderboard, etc.)
  };

  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score);
  };

  if (showGame) {
    return (
      <div className="min-h-screen">
        <GameContainer
          config={gameConfig}
          onGameComplete={handleGameComplete}
          onScoreUpdate={handleScoreUpdate}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-primary-500/10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        
        <div className="relative container-responsive py-20">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 bg-glass-white/20 backdrop-blur-md rounded-full px-4 py-2 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Crown className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium text-white/90">Crypto Queens Puzzle</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient-neon">Crypto Queens</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
              The ultimate competitive 8-queens puzzle game with Farcaster integration, 
              real-time multiplayer, and crypto rewards on BASE network.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                variant="primary"
                glow="primary"
                icon={<Play className="w-6 h-6" />}
                onClick={() => handleStartGame('medium')}
                className="text-lg px-8 py-4"
              >
                Play Now
              </Button>
              
              <Button
                size="lg"
                variant="glass"
                icon={<Trophy className="w-6 h-6" />}
                className="text-lg px-8 py-4"
              >
                View Leaderboard
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-500">10K+</div>
                <div className="text-sm text-white/60">Players</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-500">50K+</div>
                <div className="text-sm text-white/60">Games Played</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500">$100K+</div>
                <div className="text-sm text-white/60">Rewards Distributed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500">24/7</div>
                <div className="text-sm text-white/60">Active Tournaments</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container-responsive">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-primary">Game Features</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Experience the most advanced 8-queens puzzle game with cutting-edge features
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Crown className="w-8 h-8" />,
                title: 'Multiple Difficulties',
                description: 'Play on 6x6, 8x8, 10x10, and 12x12 boards with increasing complexity',
                color: 'text-primary-500'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Real-time Multiplayer',
                description: 'Compete against players worldwide in live tournaments and challenges',
                color: 'text-secondary-500'
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: 'Global Leaderboards',
                description: 'Climb the ranks and compete for the top spots on daily, weekly, and all-time leaderboards',
                color: 'text-yellow-500'
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Crypto Rewards',
                description: 'Earn tokens and NFTs for your achievements and tournament victories',
                color: 'text-green-500'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Farcaster Integration',
                description: 'Play directly in Farcaster feeds and share your achievements with friends',
                color: 'text-blue-500'
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: 'Achievement System',
                description: 'Unlock badges and collectibles as you progress through the game',
                color: 'text-purple-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="card-hover p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`${feature.color} mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Difficulty Selection */}
      <section className="py-20 bg-glass-white/5">
        <div className="container-responsive">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-secondary">Choose Your Challenge</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Select your difficulty level and start your journey to become the ultimate puzzle master
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              {
                difficulty: 'easy' as Difficulty,
                title: 'Easy',
                description: 'Perfect for beginners',
                boardSize: '6x6',
                color: 'from-green-500 to-green-700',
                textColor: 'text-green-400'
              },
              {
                difficulty: 'medium' as Difficulty,
                title: 'Medium',
                description: 'Balanced challenge',
                boardSize: '8x8',
                color: 'from-yellow-500 to-yellow-700',
                textColor: 'text-yellow-400'
              },
              {
                difficulty: 'hard' as Difficulty,
                title: 'Hard',
                description: 'For experienced players',
                boardSize: '10x10',
                color: 'from-orange-500 to-orange-700',
                textColor: 'text-orange-400'
              },
              {
                difficulty: 'expert' as Difficulty,
                title: 'Expert',
                description: 'Ultimate challenge',
                boardSize: '12x12',
                color: 'from-red-500 to-red-700',
                textColor: 'text-red-400'
              }
            ].map((level, index) => (
              <motion.button
                key={level.difficulty}
                className="card-hover p-6 text-left group"
                onClick={() => handleStartGame(level.difficulty)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${level.color} mb-4 flex items-center justify-center`}>
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{level.title}</h3>
                <p className="text-white/70 mb-3">{level.description}</p>
                <div className={`text-sm font-mono ${level.textColor}`}>
                  {level.boardSize} Board
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-responsive">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="text-gradient-neon">Dominate</span>?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join thousands of players competing for crypto rewards and eternal glory
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="xl"
                variant="primary"
                glow="primary"
                icon={<Play className="w-6 h-6" />}
                onClick={() => handleStartGame('medium')}
                className="text-xl px-8 py-4"
              >
                Start Playing Now
              </Button>
              
              <Button
                size="xl"
                variant="glass"
                icon={<TrendingUp className="w-6 h-6" />}
                className="text-xl px-8 py-4"
              >
                View Leaderboard
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
