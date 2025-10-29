# Crypto Queens Puzzle 🏰

The ultimate competitive 8-queens puzzle game with Farcaster integration, real-time multiplayer, and crypto rewards on BASE network.

![Crypto Queens Puzzle](https://img.shields.io/badge/Game-Crypto%20Queens%20Puzzle-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![BASE Network](https://img.shields.io/badge/Network-BASE-green)
![Farcaster](https://img.shields.io/badge/Social-Farcaster-purple)

## 🎮 Features

### Core Game Mechanics
- **8-Queens Puzzle**: Classic puzzle with multiple difficulty levels (6x6, 8x8, 10x10, 12x12)
- **Real-time Multiplayer**: Compete against players worldwide
- **Daily Challenges**: Global leaderboards with daily resets
- **Achievement System**: NFT badges for milestones and accomplishments
- **Time Attack & Move Optimization**: Multiple game modes for different play styles

### Design & UX
- **Dark Theme**: Deep purple/navy (#0a0a1f) with neon cyan (#00f0ff) and electric purple (#b744ff) accents
- **Glassmorphism UI**: Frosted glass effects with smooth animations
- **PWA Ready**: Mobile installation with offline support
- **Fully Responsive**: Optimized for mobile, tablet, and desktop

### Blockchain Integration (BASE Network)
- **Multi-wallet Support**: MetaMask, Coinbase Wallet, Rainbow, WalletConnect
- **ERC-20 Rewards**: CQT token rewards based on performance
- **Smart Contracts**: Gas-optimized for BASE network
- **Real-time Token Price**: Live price feeds and earnings display

### Farcaster Integration
- **Farcaster Frames**: Play directly in Farcaster feeds
- **Share Achievements**: Cast high scores and achievements
- **Challenge Friends**: Send puzzle challenges via mentions
- **Leaderboard Casts**: Auto-updating leaderboard posts
- **Frame Actions**: Claim rewards without leaving Farcaster

### Competitive Features
- **Global Leaderboards**: Daily, weekly, and all-time rankings
- **Player Profiles**: Stats, achievements, and performance history
- **Challenge System**: Send puzzles to specific users
- **Tournament Mode**: Entry fees and prize pools
- **Spectator Mode**: Watch top players in action
- **Replay System**: Learn from the best solvers

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/crypto-queens-puzzle.git
   cd crypto-queens-puzzle
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in the required environment variables in `.env.local`:
   ```env
   NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-walletconnect-project-id
   NEXT_PUBLIC_GAME_TOKEN_ADDRESS=0x...
   NEXT_PUBLIC_GAME_LOGIC_ADDRESS=0x...
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Smart Contract Deployment

### Prerequisites
- Hardhat installed globally: `npm install -g hardhat`
- BASE network RPC URL
- Private key for deployment account
- Etherscan API key for verification

### Deploy to BASE Network

1. **Configure environment variables**
   ```bash
   # Add to .env.local
   PRIVATE_KEY=your-private-key
   ETHERSCAN_API_KEY=your-etherscan-api-key
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   ```

2. **Deploy contracts**
   ```bash
   npm run deploy:contracts
   ```

3. **Update environment variables**
   Copy the deployed contract addresses to your `.env.local` file.

### Contract Addresses
After deployment, you'll get addresses for:
- `GameToken`: ERC-20 reward token
- `GameLogic`: Core game logic and verification
- `Tournament`: Tournament and prize pool management
- `AchievementNFT`: Achievement badges and collectibles

## 🌐 Deployment

### Vercel Deployment

1. **Connect to Vercel**
   ```bash
   npx vercel
   ```

2. **Set environment variables**
   In your Vercel dashboard, add all the environment variables from `env.example`.

3. **Deploy**
   ```bash
   npx vercel --prod
   ```

### Environment Variables Required

#### Required
- `NEXT_PUBLIC_BASE_URL`: Your deployed app URL
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`: WalletConnect project ID
- `NEXT_PUBLIC_GAME_TOKEN_ADDRESS`: Deployed GameToken contract address
- `NEXT_PUBLIC_GAME_LOGIC_ADDRESS`: Deployed GameLogic contract address

#### Optional
- `NEXT_PUBLIC_FARCASTER_API_KEY`: For enhanced Farcaster integration
- `NEXT_PUBLIC_ALCHEMY_API_KEY`: For better RPC performance
- `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`: For analytics

## 🎯 Farcaster Frame Testing

### Frame URL
Your Farcaster Frame will be available at:
```
https://your-domain.vercel.app/api/frames/play
```

### Testing Steps
1. **Deploy your app** to Vercel
2. **Create a Farcaster cast** with your Frame URL
3. **Test Frame interactions**:
   - Button clicks
   - Image generation
   - Game state management
4. **Verify Frame metadata** using Farcaster's Frame validator

### Frame Features
- **Difficulty Selection**: Choose between Easy, Medium, Hard, Expert
- **Game State**: Persistent game state across Frame interactions
- **Reward Claims**: Direct token rewards without leaving Farcaster
- **Social Sharing**: Share achievements and high scores

## 📱 PWA Features

### Installation
- **Mobile**: Add to home screen from browser
- **Desktop**: Install prompt in supported browsers
- **Offline Mode**: Play practice games without internet

### Offline Capabilities
- **Cached Game Assets**: All game resources cached locally
- **Local Progress**: Game progress saved in IndexedDB
- **Background Sync**: Sync progress when connection restored
- **Push Notifications**: Tournament updates and challenges

## 🏆 Game Modes

### Difficulty Levels
- **Easy (6x6)**: Perfect for beginners
- **Medium (8x8)**: Balanced challenge
- **Hard (10x10)**: For experienced players
- **Expert (12x12)**: Ultimate challenge

### Game Modes
- **Classic**: Standard 8-queens puzzle
- **Time Attack**: Complete within time limit
- **Move Optimization**: Minimize moves to solve
- **Multiplayer**: Real-time competitive matches

## 🔧 Development

### Project Structure
```
├── app/                    # Next.js 14 app directory
│   ├── api/               # API routes
│   │   └── frames/        # Farcaster Frame endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── game/             # Game-specific components
│   ├── providers/        # Context providers
│   └── ui/               # Reusable UI components
├── contracts/            # Smart contracts
│   ├── abis/            # Contract ABIs
│   └── *.sol            # Solidity contracts
├── hooks/               # Custom React hooks
├── lib/                 # Utility libraries
├── types/              # TypeScript type definitions
└── scripts/            # Deployment scripts
```

### Available Scripts
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript checks
npm run deploy:contracts # Deploy smart contracts
npm run test:contracts   # Test smart contracts
```

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Blockchain**: wagmi, viem, RainbowKit
- **Smart Contracts**: Solidity, Hardhat
- **PWA**: next-pwa, Workbox
- **Farcaster**: Farcaster Frames SDK

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Update documentation
- Follow the existing code style
- Test on multiple devices/browsers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Wiki](https://github.com/your-username/crypto-queens-puzzle/wiki)
- **Issues**: [GitHub Issues](https://github.com/your-username/crypto-queens-puzzle/issues)
- **Discord**: [Join our Discord](https://discord.gg/cryptoqueens)
- **Twitter**: [@cryptoqueens](https://twitter.com/cryptoqueens)

## 🙏 Acknowledgments

- **Farcaster** for the social protocol
- **BASE Network** for the L2 infrastructure
- **OpenZeppelin** for smart contract libraries
- **Next.js Team** for the amazing framework
- **Community** for feedback and contributions

---

**Ready to become the ultimate puzzle master? Start playing Crypto Queens Puzzle today!** 🏰✨