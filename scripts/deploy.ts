import { ethers } from "hardhat";
import { Contract } from "ethers";

async function main() {
  console.log("🚀 Starting deployment of Crypto Queens contracts...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // Deploy GameToken contract
  console.log("\n📦 Deploying GameToken contract...");
  const GameToken = await ethers.getContractFactory("GameToken");
  const gameToken = await GameToken.deploy();
  await gameToken.waitForDeployment();
  const gameTokenAddress = await gameToken.getAddress();
  console.log("✅ GameToken deployed to:", gameTokenAddress);

  // Deploy GameLogic contract
  console.log("\n🎮 Deploying GameLogic contract...");
  const GameLogic = await ethers.getContractFactory("GameLogic");
  const gameLogic = await GameLogic.deploy(gameTokenAddress);
  await gameLogic.waitForDeployment();
  const gameLogicAddress = await gameLogic.getAddress();
  console.log("✅ GameLogic deployed to:", gameLogicAddress);

  // Set GameLogic as a game contract in GameToken
  console.log("\n🔗 Setting up contract permissions...");
  await gameToken.setGameContract(gameLogicAddress, true);
  console.log("✅ GameLogic authorized to mint tokens");

  // Deploy Tournament contract
  console.log("\n🏆 Deploying Tournament contract...");
  const Tournament = await ethers.getContractFactory("Tournament");
  const tournament = await Tournament.deploy(gameTokenAddress);
  await tournament.waitForDeployment();
  const tournamentAddress = await tournament.getAddress();
  console.log("✅ Tournament deployed to:", tournamentAddress);

  // Deploy AchievementNFT contract
  console.log("\n🏅 Deploying AchievementNFT contract...");
  const AchievementNFT = await ethers.getContractFactory("AchievementNFT");
  const achievementNFT = await AchievementNFT.deploy();
  await achievementNFT.waitForDeployment();
  const achievementNFTAddress = await achievementNFT.getAddress();
  console.log("✅ AchievementNFT deployed to:", achievementNFTAddress);

  // Set up initial difficulty rewards
  console.log("\n⚙️ Configuring initial settings...");
  await gameToken.setDifficultyReward("easy", ethers.parseEther("10"));
  await gameToken.setDifficultyReward("medium", ethers.parseEther("25"));
  await gameToken.setDifficultyReward("hard", ethers.parseEther("50"));
  await gameToken.setDifficultyReward("expert", ethers.parseEther("100"));
  console.log("✅ Difficulty rewards configured");

  // Transfer ownership to a multisig or governance contract (optional)
  // await gameToken.transferOwnership("0x...");
  // await gameLogic.transferOwnership("0x...");

  console.log("\n🎉 Deployment completed successfully!");
  console.log("\n📋 Contract Addresses:");
  console.log("GameToken:", gameTokenAddress);
  console.log("GameLogic:", gameLogicAddress);
  console.log("Tournament:", tournamentAddress);
  console.log("AchievementNFT:", achievementNFTAddress);

  console.log("\n🔧 Environment Variables to set:");
  console.log(`NEXT_PUBLIC_GAME_TOKEN_ADDRESS=${gameTokenAddress}`);
  console.log(`NEXT_PUBLIC_GAME_LOGIC_ADDRESS=${gameLogicAddress}`);
  console.log(`NEXT_PUBLIC_TOURNAMENT_CONTRACT_ADDRESS=${tournamentAddress}`);
  console.log(`NEXT_PUBLIC_ACHIEVEMENT_NFT_ADDRESS=${achievementNFTAddress}`);

  // Verify contracts on BaseScan (if on mainnet/testnet)
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("\n🔍 Verifying contracts on BaseScan...");
    try {
      await new Promise(resolve => setTimeout(resolve, 30000)); // Wait 30 seconds
      
      await hre.run("verify:verify", {
        address: gameTokenAddress,
        constructorArguments: [],
      });
      console.log("✅ GameToken verified");

      await hre.run("verify:verify", {
        address: gameLogicAddress,
        constructorArguments: [gameTokenAddress],
      });
      console.log("✅ GameLogic verified");

      await hre.run("verify:verify", {
        address: tournamentAddress,
        constructorArguments: [gameTokenAddress],
      });
      console.log("✅ Tournament verified");

      await hre.run("verify:verify", {
        address: achievementNFTAddress,
        constructorArguments: [],
      });
      console.log("✅ AchievementNFT verified");
    } catch (error) {
      console.log("⚠️ Verification failed:", error);
    }
  }

  console.log("\n🚀 Ready to launch Crypto Queens Puzzle!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
