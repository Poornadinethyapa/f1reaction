import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const difficulty = searchParams.get('difficulty') || 'medium';
  const gameId = searchParams.get('gameId') || Math.random().toString(36).substr(2, 9);

  const boardSize = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : difficulty === 'hard' ? 10 : 12;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/image?difficulty=${difficulty}&gameId=${gameId}" />
        <meta property="fc:frame:button:1" content="Play Easy (6x6)" />
        <meta property="fc:frame:button:2" content="Play Medium (8x8)" />
        <meta property="fc:frame:button:3" content="Play Hard (10x10)" />
        <meta property="fc:frame:button:4" content="View Leaderboard" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/action" />
        <meta property="og:title" content="Crypto Queens Puzzle - Play Now!" />
        <meta property="og:description" content="Challenge yourself with the ultimate 8-queens puzzle game. Earn crypto rewards and compete globally!" />
        <meta property="og:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/image?difficulty=${difficulty}&gameId=${gameId}" />
        <title>Crypto Queens Puzzle</title>
      </head>
      <body>
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: linear-gradient(135deg, #0a0a1f, #1a1a3f); color: white; font-family: 'Inter', sans-serif;">
          <h1 style="font-size: 2rem; margin-bottom: 1rem; background: linear-gradient(45deg, #00f0ff, #b744ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Crypto Queens Puzzle</h1>
          <p style="text-align: center; margin-bottom: 2rem; opacity: 0.8;">Choose your difficulty and start playing!</p>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; max-width: 400px;">
            <button style="padding: 1rem; background: rgba(0, 240, 255, 0.2); border: 1px solid rgba(0, 240, 255, 0.5); border-radius: 8px; color: white; cursor: pointer;">Easy (6x6)</button>
            <button style="padding: 1rem; background: rgba(183, 68, 255, 0.2); border: 1px solid rgba(183, 68, 255, 0.5); border-radius: 8px; color: white; cursor: pointer;">Medium (8x8)</button>
            <button style="padding: 1rem; background: rgba(255, 165, 0, 0.2); border: 1px solid rgba(255, 165, 0, 0.5); border-radius: 8px; color: white; cursor: pointer;">Hard (10x10)</button>
            <button style="padding: 1rem; background: rgba(255, 0, 0, 0.2); border: 1px solid rgba(255, 0, 0, 0.5); border-radius: 8px; color: white; cursor: pointer;">Expert (12x12)</button>
          </div>
        </div>
      </body>
    </html>
  `;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { untrustedData } = body;
  const buttonIndex = untrustedData?.buttonIndex;

  let difficulty = 'medium';
  let redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/?difficulty=${difficulty}`;

  switch (buttonIndex) {
    case 1:
      difficulty = 'easy';
      redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/?difficulty=${difficulty}`;
      break;
    case 2:
      difficulty = 'medium';
      redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/?difficulty=${difficulty}`;
      break;
    case 3:
      difficulty = 'hard';
      redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/?difficulty=${difficulty}`;
      break;
    case 4:
      redirectUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/leaderboard`;
      break;
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/image?difficulty=${difficulty}" />
        <meta property="fc:frame:button:1" content="Start Game" />
        <meta property="fc:frame:button:2" content="View Leaderboard" />
        <meta property="fc:frame:button:3" content="Share Challenge" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/action" />
        <meta property="og:title" content="Crypto Queens Puzzle - ${difficulty.toUpperCase()} Mode" />
        <meta property="og:description" content="Ready to play? Challenge yourself with the ${difficulty} difficulty level!" />
        <meta property="og:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frames/image?difficulty=${difficulty}" />
        <title>Crypto Queens Puzzle - ${difficulty.toUpperCase()}</title>
      </head>
      <body>
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: linear-gradient(135deg, #0a0a1f, #1a1a3f); color: white; font-family: 'Inter', sans-serif;">
          <h1 style="font-size: 2rem; margin-bottom: 1rem; background: linear-gradient(45deg, #00f0ff, #b744ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Crypto Queens Puzzle</h1>
          <p style="text-align: center; margin-bottom: 2rem; opacity: 0.8;">Difficulty: ${difficulty.toUpperCase()}</p>
          <div style="display: flex; gap: 1rem;">
            <button onclick="window.location.href='${redirectUrl}'" style="padding: 1rem 2rem; background: linear-gradient(45deg, #00f0ff, #b744ff); border: none; border-radius: 8px; color: white; cursor: pointer; font-weight: bold;">Start Game</button>
            <button onclick="window.location.href='${process.env.NEXT_PUBLIC_BASE_URL}/leaderboard'" style="padding: 1rem 2rem; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 8px; color: white; cursor: pointer;">Leaderboard</button>
          </div>
        </div>
      </body>
    </html>
  `;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}
