import { NextRequest, NextResponse } from 'next/server';
import { ImageResponse } from 'next/og';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const difficulty = searchParams.get('difficulty') || 'medium';
  const gameId = searchParams.get('gameId') || 'default';

  const boardSize = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : difficulty === 'hard' ? 10 : 12;
  const difficultyColor = {
    easy: '#10b981',
    medium: '#f59e0b', 
    hard: '#f97316',
    expert: '#ef4444'
  }[difficulty] || '#f59e0b';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a1f',
          backgroundImage: 'linear-gradient(135deg, #0a0a1f 0%, #1a1a3f 50%, #0a0a1f 100%)',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #00f0ff, #b744ff)',
              backgroundClip: 'text',
              color: 'transparent',
              marginBottom: '16px',
            }}
          >
            Crypto Queens Puzzle
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#ffffff',
              opacity: 0.8,
              marginBottom: '8px',
            }}
          >
            Difficulty: {difficulty.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: '18px',
              color: difficultyColor,
              fontWeight: 'bold',
            }}
          >
            {boardSize}x{boardSize} Board
          </div>
        </div>

        {/* Game Board Visualization */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
            gap: '4px',
            padding: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '40px',
          }}
        >
          {Array.from({ length: boardSize * boardSize }, (_, i) => {
            const row = Math.floor(i / boardSize);
            const col = i % boardSize;
            const isEven = (row + col) % 2 === 0;
            
            return (
              <div
                key={i}
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: isEven ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}
              >
                {Math.random() > 0.8 ? '♕' : ''}
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '40px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#00f0ff',
              }}
            >
              {Math.floor(Math.random() * 10000).toLocaleString()}
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#ffffff',
                opacity: 0.7,
              }}
            >
              Players Online
            </div>
          </div>
          
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#b744ff',
              }}
            >
              $100K+
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#ffffff',
                opacity: 0.7,
              }}
            >
              Rewards Pool
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div
          style={{
            fontSize: '18px',
            color: '#ffffff',
            opacity: 0.9,
            textAlign: 'center',
          }}
        >
          Click to start playing and earn crypto rewards!
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
