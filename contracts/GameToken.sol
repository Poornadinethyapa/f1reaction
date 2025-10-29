// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title GameToken
 * @dev ERC-20 token for Crypto Queens Puzzle game rewards
 * Features: Minting, burning, pausing, and reward distribution
 */
contract GameToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable, ReentrancyGuard {
    // Token configuration
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10**18; // 100M tokens
    uint256 public constant INITIAL_SUPPLY = 10_000_000 * 10**18; // 10M tokens
    
    // Game contracts that can mint tokens
    mapping(address => bool) public gameContracts;
    
    // Reward rates for different difficulties
    mapping(string => uint256) public difficultyRewards;
    
    // Player statistics
    mapping(address => uint256) public playerScores;
    mapping(address => uint256) public playerGamesPlayed;
    mapping(address => uint256) public playerLastPlayed;
    
    // Events
    event GameContractUpdated(address indexed gameContract, bool enabled);
    event DifficultyRewardUpdated(string difficulty, uint256 reward);
    event PlayerRewarded(address indexed player, uint256 amount, string difficulty);
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    
    constructor() ERC20("Crypto Queens Token", "CQT") {
        _mint(msg.sender, INITIAL_SUPPLY);
        
        // Set initial difficulty rewards (in wei)
        difficultyRewards["easy"] = 10 * 10**18;      // 10 CQT
        difficultyRewards["medium"] = 25 * 10**18;    // 25 CQT
        difficultyRewards["hard"] = 50 * 10**18;       // 50 CQT
        difficultyRewards["expert"] = 100 * 10**18;    // 100 CQT
    }
    
    /**
     * @dev Mint tokens to a player based on game performance
     * @param player The address of the player
     * @param difficulty The difficulty level played
     * @param score The player's score
     * @param timeBonus Whether the player completed within time limit
     */
    function rewardPlayer(
        address player,
        string memory difficulty,
        uint256 score,
        bool timeBonus
    ) external onlyGameContract nonReentrant {
        require(player != address(0), "Invalid player address");
        require(bytes(difficulty).length > 0, "Invalid difficulty");
        
        uint256 baseReward = difficultyRewards[difficulty];
        require(baseReward > 0, "Invalid difficulty reward");
        
        // Calculate bonus based on score (up to 2x multiplier)
        uint256 scoreMultiplier = 1e18 + (score * 1e18) / 10000; // 1x to 2x based on score
        if (scoreMultiplier > 2e18) scoreMultiplier = 2e18;
        
        // Time bonus (50% extra)
        if (timeBonus) {
            scoreMultiplier = (scoreMultiplier * 150) / 100;
        }
        
        uint256 totalReward = (baseReward * scoreMultiplier) / 1e18;
        
        // Ensure we don't exceed max supply
        if (totalSupply() + totalReward > MAX_SUPPLY) {
            totalReward = MAX_SUPPLY - totalSupply();
        }
        
        if (totalReward > 0) {
            _mint(player, totalReward);
            
            // Update player statistics
            playerScores[player] += score;
            playerGamesPlayed[player] += 1;
            playerLastPlayed[player] = block.timestamp;
            
            emit PlayerRewarded(player, totalReward, difficulty);
        }
    }
    
    /**
     * @dev Mint tokens for tournament prizes
     * @param winners Array of winner addresses
     * @param amounts Array of prize amounts
     */
    function distributeTournamentPrizes(
        address[] memory winners,
        uint256[] memory amounts
    ) external onlyGameContract nonReentrant {
        require(winners.length == amounts.length, "Arrays length mismatch");
        
        for (uint256 i = 0; i < winners.length; i++) {
            if (amounts[i] > 0 && winners[i] != address(0)) {
                // Ensure we don't exceed max supply
                uint256 amount = amounts[i];
                if (totalSupply() + amount > MAX_SUPPLY) {
                    amount = MAX_SUPPLY - totalSupply();
                }
                
                if (amount > 0) {
                    _mint(winners[i], amount);
                }
            }
        }
    }
    
    /**
     * @dev Set difficulty reward amounts
     * @param difficulty The difficulty level
     * @param reward The reward amount in wei
     */
    function setDifficultyReward(string memory difficulty, uint256 reward) external onlyOwner {
        require(bytes(difficulty).length > 0, "Invalid difficulty");
        require(reward > 0, "Reward must be positive");
        
        difficultyRewards[difficulty] = reward;
        emit DifficultyRewardUpdated(difficulty, reward);
    }
    
    /**
     * @dev Add or remove game contract
     * @param gameContract The game contract address
     * @param enabled Whether the contract can mint tokens
     */
    function setGameContract(address gameContract, bool enabled) external onlyOwner {
        require(gameContract != address(0), "Invalid game contract");
        
        gameContracts[gameContract] = enabled;
        emit GameContractUpdated(gameContract, enabled);
    }
    
    /**
     * @dev Get player statistics
     * @param player The player address
     * @return score Total score
     * @return gamesPlayed Number of games played
     * @return lastPlayed Timestamp of last game
     */
    function getPlayerStats(address player) external view returns (
        uint256 score,
        uint256 gamesPlayed,
        uint256 lastPlayed
    ) {
        return (playerScores[player], playerGamesPlayed[player], playerLastPlayed[player]);
    }
    
    /**
     * @dev Pause token transfers
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause token transfers
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Emergency mint for liquidity or special events
     * @param to The address to mint to
     * @param amount The amount to mint
     */
    function emergencyMint(address to, uint256 amount) external onlyOwner {
        require(to != address(0), "Invalid address");
        require(totalSupply() + amount <= MAX_SUPPLY, "Would exceed max supply");
        
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }
    
    /**
     * @dev Burn tokens from a specific account
     * @param from The account to burn from
     * @param amount The amount to burn
     */
    function burnFrom(address from, uint256 amount) public override {
        super.burnFrom(from, amount);
        emit TokensBurned(from, amount);
    }
    
    // Modifiers
    modifier onlyGameContract() {
        require(gameContracts[msg.sender], "Only game contracts can call this");
        _;
    }
    
    // Override required functions
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal override(ERC20, ERC20Pausable) {
        super._beforeTokenTransfer(from, to, amount);
    }
}
