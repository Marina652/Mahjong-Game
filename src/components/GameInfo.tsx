import React from 'react';
import '../styles/GameInfo.css';

interface GameInfoProps {
  remainingTiles: number;
  isGameComplete: boolean;
  isGameWon: boolean;
  onRestart: () => void;
  hasPossibleMoves?: boolean;
}

const GameInfo: React.FC<GameInfoProps> = ({ 
  remainingTiles, 
  isGameComplete, 
  isGameWon, 
  onRestart,
  hasPossibleMoves = true
}) => {
  const getGameStatus = () => {
    console.log('GameInfo - hasPossibleMoves:', hasPossibleMoves, 'isGameComplete:', isGameComplete, 'remainingTiles:', remainingTiles);
    
    if (!isGameComplete) {
      if (!hasPossibleMoves) {
        return `⚠️ No possible moves available (${remainingTiles} tiles remaining)`;
      }
      return `Remaining tiles: ${remainingTiles}`;
    }
    return isGameWon ? '🎉 Congratulations! You won! 🎉' : '😔 Game Over - No possible moves available';
  };

  const getStatusClass = () => {
    if (!isGameComplete) return 'game-status';
    return isGameWon ? 'game-status won' : 'game-status lost';
  };

  return (
    <div className="game-info">
      <div className={getStatusClass()}>
        {getGameStatus()}
      </div>
      
      <div className="game-controls">
        <button 
          className="restart-button"
          onClick={onRestart}
        >
          {isGameComplete ? 'Play Again' : 'Restart Game'}
        </button>
      </div>
      
      <div className="game-instructions">
        <h3>How to Play:</h3>
        <ul>
          <li>Click on tiles that are not covered by other tiles</li>
          <li>Match identical tiles to remove them</li>
          <li>Clear all tiles to win the game</li>
          <li>If no matches are possible, the game ends</li>
        </ul>
      </div>
    </div>
  );
};

export default GameInfo;
