import React, { useState, useEffect, useCallback } from 'react';
import { Tile, GameState } from '../types';
import { generateTiles, isTileAvailable, canMatchTiles } from '../utils/gameLogic';
import TileComponent from './TileComponent';
import GameInfo from './GameInfo';
import '../styles/MahjongGame.css';

const MahjongGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    tiles: [],
    selectedTiles: [],
    remainingTiles: 0,
    isGameComplete: false,
    isGameWon: false
  });
  const [hasPossibleMoves, setHasPossibleMoves] = useState(true);

  // Initialize game
  const initializeGame = useCallback(() => {
    const tiles = generateTiles();
    setGameState({
      tiles,
      selectedTiles: [],
      remainingTiles: tiles.length,
      isGameComplete: false,
      isGameWon: false
    });
    setHasPossibleMoves(true);
  }, []);

  // Initialize game on component mount
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // Handle tile click
  const handleTileClick = useCallback((clickedTile: Tile) => {
    if (clickedTile.isRemoved || !isTileAvailable(clickedTile, gameState.tiles)) {
      return;
    }

    setGameState(prevState => {
      const updatedTiles = prevState.tiles.map(tile =>
        tile.id === clickedTile.id
          ? { ...tile, isSelected: !tile.isSelected }
          : tile
      );

      const selectedTiles = updatedTiles.filter(tile => tile.isSelected);

      // If two tiles are selected, check for match
      if (selectedTiles.length === 2) {
        const [tile1, tile2] = selectedTiles;
        
        if (canMatchTiles(tile1, tile2)) {
          // Match found - remove tiles
          const matchedTiles = updatedTiles.map(tile =>
            tile.id === tile1.id || tile.id === tile2.id
              ? { ...tile, isSelected: false, isMatched: true, isRemoved: true }
              : tile
          );

          const remainingTiles = matchedTiles.filter(tile => !tile.isRemoved).length;
          const isGameComplete = remainingTiles === 0;
          const isGameWon = isGameComplete;

          return {
            ...prevState,
            tiles: matchedTiles,
            selectedTiles: [],
            remainingTiles,
            isGameComplete,
            isGameWon
          };
        } else {
          // No match - deselect tiles
          const deselectedTiles = updatedTiles.map(tile =>
            tile.isSelected ? { ...tile, isSelected: false } : tile
          );

          return {
            ...prevState,
            tiles: deselectedTiles,
            selectedTiles: []
          };
        }
      }

      return {
        ...prevState,
        tiles: updatedTiles,
        selectedTiles
      };
    });
  }, [gameState.tiles]);

  // Restart game
  const handleRestart = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  // Check if game is stuck (no available moves)
  const isGameStuck = useCallback(() => {
    const availableTiles = gameState.tiles.filter(tile => 
      !tile.isRemoved && isTileAvailable(tile, gameState.tiles)
    );

    // If no tiles are available, game is not stuck (might be won)
    if (availableTiles.length === 0) {
      return false;
    }

    // Check if there are any possible matches among available tiles
    for (let i = 0; i < availableTiles.length; i++) {
      for (let j = i + 1; j < availableTiles.length; j++) {
        if (canMatchTiles(availableTiles[i], availableTiles[j])) {
          return false; // Found a possible match
        }
      }
    }

    // Game is stuck if there are available tiles but no possible matches
    return availableTiles.length > 0;
  }, [gameState.tiles]);

  // Update possible moves whenever tiles change
  useEffect(() => {
    const availableTiles = gameState.tiles.filter(tile => 
      !tile.isRemoved && isTileAvailable(tile, gameState.tiles)
    );

    console.log('Available tiles:', availableTiles.length);
    console.log('Available tile types:', availableTiles.map(t => t.type));

    let hasPossibleMoves = false;
    for (let i = 0; i < availableTiles.length; i++) {
      for (let j = i + 1; j < availableTiles.length; j++) {
        if (canMatchTiles(availableTiles[i], availableTiles[j])) {
          console.log('Found possible match:', availableTiles[i].type, availableTiles[j].type);
          hasPossibleMoves = true;
          break;
        }
      }
      if (hasPossibleMoves) break;
    }
    
    if (!hasPossibleMoves) {
      console.log('No possible moves found');
    }
    
    console.log('Setting hasPossibleMoves to:', hasPossibleMoves);
    setHasPossibleMoves(hasPossibleMoves);
  }, [gameState.tiles]);

  // Check for stuck game
  useEffect(() => {
    if (gameState.remainingTiles > 0 && isGameStuck()) {
      setGameState(prevState => ({
        ...prevState,
        isGameComplete: true,
        isGameWon: false
      }));
    }
  }, [gameState.remainingTiles, isGameStuck]);

  return (
    <div className="mahjong-game">
      <GameInfo 
        remainingTiles={gameState.remainingTiles}
        isGameComplete={gameState.isGameComplete}
        isGameWon={gameState.isGameWon}
        onRestart={handleRestart}
        hasPossibleMoves={hasPossibleMoves}
      />
      
      <div className="game-board">
        {gameState.tiles.map(tile => (
          <TileComponent
            key={tile.id}
            tile={tile}
            isAvailable={isTileAvailable(tile, gameState.tiles)}
            onClick={() => handleTileClick(tile)}
          />
        ))}
      </div>
    </div>
  );
};

export default MahjongGame;
