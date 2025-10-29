// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "./GameToken.sol";

/**
 * @title GameLogic
 * @dev Core game logic contract for Crypto Queens Puzzle
 * Handles game verification, scoring, and reward distribution
 */
contract GameLogic is Ownable, ReentrancyGuard, Pausable {
    // Game configuration
    struct GameConfig {
        uint8 boardSize;
        uint256 timeLimit;
        uint256 moveLimit;
        string difficulty;
        uint256 entryFee;
    }
    
    struct GameResult {
        address player;
        uint256 score;
        uint256 timeElapsed;
        uint256 moves;
        bool completed;
        bool valid;
        uint256 timestamp;
    }
    
    // Game contracts
    GameToken public gameToken;
    
    // Game configurations
    mapping(string => GameConfig) public difficultyConfigs;
    
    // Game results storage
    mapping(bytes32 => GameResult) public gameResults;
    mapping(address => bytes32[]) public playerGames;
    
    // Leaderboards
    mapping(string => address[]) public difficultyLeaderboards;
    mapping(address => mapping(string => uint256)) public playerBestScores;
    
    // Statistics
    mapping(address => uint256) public playerTotalGames;
    mapping(address => uint256) public playerTotalScore;
    mapping(address => uint256) public playerWinStreak;
    mapping(address => uint256) public playerLongestStreak;
    
    // Events
    event GameCompleted(
        bytes32 indexed gameId,
        address indexed player,
        uint256 score,
        string difficulty,
        bool valid
    );
    event LeaderboardUpdated(string difficulty, address player, uint256 score);
    event PlayerStatsUpdated(address player, uint256 totalGames, uint256 totalScore);
    
    constructor(address _gameToken) {
        gameToken = GameToken(_gameToken);
        
        // Initialize difficulty configurations
        difficultyConfigs["easy"] = GameConfig({
            boardSize: 6,
            timeLimit: 300, // 5 minutes
            moveLimit: 20,
            difficulty: "easy",
            entryFee: 0
        });
        
        difficultyConfigs["medium"] = GameConfig({
            boardSize: 8,
            timeLimit: 600, // 10 minutes
            moveLimit: 30,
            difficulty: "medium",
            entryFee: 0
        });
        
        difficultyConfigs["hard"] = GameConfig({
            boardSize: 10,
            timeLimit: 900, // 15 minutes
            moveLimit: 40,
            difficulty: "hard",
            entryFee: 0
        });
        
        difficultyConfigs["expert"] = GameConfig({
            boardSize: 12,
            timeLimit: 1200, // 20 minutes
            moveLimit: 50,
            difficulty: "expert",
            entryFee: 0
        });
    }
    
    /**
     * @dev Submit a completed game for verification and scoring
     * @param gameId Unique game identifier
     * @param difficulty Game difficulty level
     * @param timeElapsed Time taken to complete (in seconds)
     * @param moves Number of moves made
     * @param solution Board solution (flattened array)
     */
    function submitGame(
        bytes32 gameId,
        string memory difficulty,
        uint256 timeElapsed,
        uint256 moves,
        uint8[] memory solution
    ) external whenNotPaused nonReentrant {
        require(gameResults[gameId].player == address(0), "Game already submitted");
        require(bytes(difficulty).length > 0, "Invalid difficulty");
        require(timeElapsed > 0, "Invalid time");
        require(moves > 0, "Invalid moves");
        require(solution.length > 0, "Invalid solution");
        
        GameConfig memory config = difficultyConfigs[difficulty];
        require(config.boardSize > 0, "Invalid difficulty config");
        
        // Verify solution
        bool isValid = verifySolution(solution, config.boardSize);
        
        // Calculate score
        uint256 score = calculateScore(
            difficulty,
            timeElapsed,
            moves,
            config,
            isValid
        );
        
        // Create game result
        GameResult memory result = GameResult({
            player: msg.sender,
            score: score,
            timeElapsed: timeElapsed,
            moves: moves,
            completed: true,
            valid: isValid,
            timestamp: block.timestamp
        });
        
        gameResults[gameId] = result;
        playerGames[msg.sender].push(gameId);
        
        // Update player statistics
        updatePlayerStats(msg.sender, score, isValid);
        
        // Update leaderboard
        updateLeaderboard(msg.sender, difficulty, score);
        
        // Distribute rewards
        if (isValid && score > 0) {
            bool timeBonus = timeElapsed <= config.timeLimit;
            gameToken.rewardPlayer(msg.sender, difficulty, score, timeBonus);
        }
        
        emit GameCompleted(gameId, msg.sender, score, difficulty, isValid);
    }
    
    /**
     * @dev Verify if a solution is valid for the 8-queens problem
     * @param solution Flattened board solution
     * @param boardSize Size of the board
     * @return isValid Whether the solution is valid
     */
    function verifySolution(
        uint8[] memory solution,
        uint8 boardSize
    ) public pure returns (bool isValid) {
        if (solution.length != boardSize) {
            return false;
        }
        
        // Check that each queen is in a valid position
        for (uint8 i = 0; i < boardSize; i++) {
            if (solution[i] >= boardSize) {
                return false;
            }
        }
        
        // Check for conflicts
        for (uint8 i = 0; i < boardSize; i++) {
            for (uint8 j = i + 1; j < boardSize; j++) {
                // Same row
                if (solution[i] == solution[j]) {
                    return false;
                }
                
                // Same diagonal
                int8 rowDiff = int8(i) - int8(j);
                int8 colDiff = int8(solution[i]) - int8(solution[j]);
                if (rowDiff == colDiff || rowDiff == -colDiff) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    /**
     * @dev Calculate player score based on performance
     * @param difficulty Game difficulty
     * @param timeElapsed Time taken
     * @param moves Number of moves
     * @param config Game configuration
     * @param isValid Whether solution is valid
     * @return score Calculated score
     */
    function calculateScore(
        string memory difficulty,
        uint256 timeElapsed,
        uint256 moves,
        GameConfig memory config,
        bool isValid
    ) public pure returns (uint256 score) {
        if (!isValid) {
            return 0;
        }
        
        // Base score by difficulty
        uint256 baseScore = 1000;
        if (keccak256(bytes(difficulty)) == keccak256(bytes("easy"))) {
            baseScore = 1000;
        } else if (keccak256(bytes(difficulty)) == keccak256(bytes("medium"))) {
            baseScore = 2500;
        } else if (keccak256(bytes(difficulty)) == keccak256(bytes("hard"))) {
            baseScore = 5000;
        } else if (keccak256(bytes(difficulty)) == keccak256(bytes("expert"))) {
            baseScore = 10000;
        }
        
        // Time bonus (faster = higher score)
        uint256 timeBonus = 0;
        if (timeElapsed <= config.timeLimit) {
            timeBonus = ((config.timeLimit - timeElapsed) * baseScore) / config.timeLimit;
        }
        
        // Move efficiency bonus
        uint256 moveBonus = 0;
        if (moves <= config.moveLimit) {
            moveBonus = ((config.moveLimit - moves) * baseScore) / config.moveLimit;
        }
        
        // Perfect game bonus (optimal moves)
        uint256 perfectBonus = 0;
        if (moves == config.boardSize) {
            perfectBonus = baseScore / 2;
        }
        
        score = baseScore + timeBonus + moveBonus + perfectBonus;
        
        // Cap score at 10x base score
        uint256 maxScore = baseScore * 10;
        if (score > maxScore) {
            score = maxScore;
        }
    }
    
    /**
     * @dev Update player statistics
     * @param player Player address
     * @param score Game score
     * @param isValid Whether game was valid
     */
    function updatePlayerStats(
        address player,
        uint256 score,
        bool isValid
    ) internal {
        playerTotalGames[player] += 1;
        
        if (isValid) {
            playerTotalScore[player] += score;
            playerWinStreak[player] += 1;
            
            if (playerWinStreak[player] > playerLongestStreak[player]) {
                playerLongestStreak[player] = playerWinStreak[player];
            }
        } else {
            playerWinStreak[player] = 0;
        }
        
        emit PlayerStatsUpdated(player, playerTotalGames[player], playerTotalScore[player]);
    }
    
    /**
     * @dev Update leaderboard for a difficulty
     * @param player Player address
     * @param difficulty Game difficulty
     * @param score Player score
     */
    function updateLeaderboard(
        address player,
        string memory difficulty,
        uint256 score
    ) internal {
        // Update best score
        if (score > playerBestScores[player][difficulty]) {
            playerBestScores[player][difficulty] = score;
        }
        
        // Add to leaderboard (simplified - in production, use a more efficient data structure)
        address[] storage leaderboard = difficultyLeaderboards[difficulty];
        
        // Check if player already in leaderboard
        bool found = false;
        for (uint256 i = 0; i < leaderboard.length; i++) {
            if (leaderboard[i] == player) {
                found = true;
                break;
            }
        }
        
        if (!found) {
            leaderboard.push(player);
        }
        
        emit LeaderboardUpdated(difficulty, player, score);
    }
    
    /**
     * @dev Get player statistics
     * @param player Player address
     * @return totalGames Total games played
     * @return totalScore Total score accumulated
     * @return winStreak Current win streak
     * @return longestStreak Longest win streak
     */
    function getPlayerStats(address player) external view returns (
        uint256 totalGames,
        uint256 totalScore,
        uint256 winStreak,
        uint256 longestStreak
    ) {
        return (
            playerTotalGames[player],
            playerTotalScore[player],
            playerWinStreak[player],
            playerLongestStreak[player]
        );
    }
    
    /**
     * @dev Get leaderboard for a difficulty
     * @param difficulty Game difficulty
     * @return players Array of player addresses
     */
    function getLeaderboard(string memory difficulty) external view returns (address[] memory players) {
        return difficultyLeaderboards[difficulty];
    }
    
    /**
     * @dev Get game result
     * @param gameId Game identifier
     * @return result Game result data
     */
    function getGameResult(bytes32 gameId) external view returns (GameResult memory result) {
        return gameResults[gameId];
    }
    
    /**
     * @dev Get player's games
     * @param player Player address
     * @return games Array of game IDs
     */
    function getPlayerGames(address player) external view returns (bytes32[] memory games) {
        return playerGames[player];
    }
    
    /**
     * @dev Pause the contract
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause the contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Update game configuration
     * @param difficulty Difficulty level
     * @param config New configuration
     */
    function updateDifficultyConfig(
        string memory difficulty,
        GameConfig memory config
    ) external onlyOwner {
        require(bytes(difficulty).length > 0, "Invalid difficulty");
        require(config.boardSize > 0, "Invalid board size");
        
        difficultyConfigs[difficulty] = config;
    }
}
