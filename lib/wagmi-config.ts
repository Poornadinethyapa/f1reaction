import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { base, baseSepolia } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Crypto Queens Puzzle',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id',
  chains: [base, baseSepolia],
  ssr: true,
});

export const chains = [base, baseSepolia];

export const baseChain = base;
export const baseSepoliaChain = baseSepolia;
