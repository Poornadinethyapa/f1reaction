import { useContract, useContractRead, useContractWrite, useAccount } from 'wagmi';
import { gameTokenABI, gameLogicABI } from '@/contracts/abis';
import { formatEther, parseEther } from 'viem';

// Contract addresses (these would be deployed addresses)
const GAME_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_GAME_TOKEN_ADDRESS as `0x${string}`;
const GAME_LOGIC_ADDRESS = process.env.NEXT_PUBLIC_GAME_LOGIC_ADDRESS as `0x${string}`;

export function useGameToken() {
  const { address } = useAccount();
  
  const contract = useContract({
    address: GAME_TOKEN_ADDRESS,
    abi: gameTokenABI,
  });

  const { data: balance, refetch: refetchBalance } = useContractRead({
    address: GAME_TOKEN_ADDRESS,
    abi: gameTokenABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    enabled: !!address,
  });

  const { data: playerStats } = useContractRead({
    address: GAME_TOKEN_ADDRESS,
    abi: gameTokenABI,
    functionName: 'getPlayerStats',
    args: address ? [address] : undefined,
    enabled: !!address,
  });

  const { writeAsync: approve } = useContractWrite({
    address: GAME_TOKEN_ADDRESS,
    abi: gameTokenABI,
    functionName: 'approve',
  });

  const { writeAsync: transfer } = useContractWrite({
    address: GAME_TOKEN_ADDRESS,
    abi: gameTokenABI,
    functionName: 'transfer',
  });

  return {
    contract,
    balance: balance ? formatEther(balance) : '0',
    playerStats,
    approve,
    transfer,
    refetchBalance,
  };
}

export function useGameLogic() {
  const { address } = useAccount();
  
  const contract = useContract({
    address: GAME_LOGIC_ADDRESS,
    abi: gameLogicABI,
  });

  const { data: playerStats } = useContractRead({
    address: GAME_LOGIC_ADDRESS,
    abi: gameLogicABI,
    functionName: 'getPlayerStats',
    args: address ? [address] : undefined,
    enabled: !!address,
  });

  const { data: leaderboard } = useContractRead({
    address: GAME_LOGIC_ADDRESS,
    abi: gameLogicABI,
    functionName: 'getLeaderboard',
    args: ['medium'], // Default to medium difficulty
  });

  const { writeAsync: submitGame } = useContractWrite({
    address: GAME_LOGIC_ADDRESS,
    abi: gameLogicABI,
    functionName: 'submitGame',
  });

  const { writeAsync: verifySolution } = useContractWrite({
    address: GAME_LOGIC_ADDRESS,
    abi: gameLogicABI,
    functionName: 'verifySolution',
  });

  return {
    contract,
    playerStats,
    leaderboard,
    submitGame,
    verifySolution,
  };
}

export function useGameRewards() {
  const { submitGame } = useGameLogic();
  const { refetchBalance } = useGameToken();

  const submitGameForRewards = async (
    gameId: string,
    difficulty: string,
    timeElapsed: number,
    moves: number,
    solution: number[]
  ) => {
    try {
      const hash = await submitGame({
        args: [
          gameId as `0x${string}`,
          difficulty,
          timeElapsed,
          moves,
          solution.map(n => n as unknown as `0x${string}`)
        ],
      });

      // Wait for transaction to be mined
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Refetch balance to show updated rewards
      await refetchBalance();

      return hash;
    } catch (error) {
      console.error('Error submitting game for rewards:', error);
      throw error;
    }
  };

  return {
    submitGameForRewards,
  };
}
