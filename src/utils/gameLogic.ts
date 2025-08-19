import { Tile, TileType, Position } from '../types';

// Generate a classic "turtle" layout for Mahjong
export const generateTurtleLayout = (): Position[] => {
  const positions: Position[] = [];
  
  // Layer 0 (bottom layer) - 8x8 grid
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (y >= 2 && y <= 5 && x >= 2 && x <= 5) continue; // Skip center
      positions.push({ x, y, layer: 0 });
    }
  }
  
  // Layer 1 - 6x6 grid
  for (let y = 1; y < 7; y++) {
    for (let x = 1; x < 7; x++) {
      if (y >= 2 && y <= 4 && x >= 2 && x <= 4) continue; // Skip center
      positions.push({ x, y, layer: 1 });
    }
  }
  
  // Layer 2 - 4x4 grid
  for (let y = 2; y < 6; y++) {
    for (let x = 2; x < 6; x++) {
      if (y >= 3 && y <= 4 && x >= 3 && x <= 4) continue; // Skip center
      positions.push({ x, y, layer: 2 });
    }
  }
  
  // Layer 3 - 2x2 grid
  for (let y = 3; y < 5; y++) {
    for (let x = 3; x < 5; x++) {
      positions.push({ x, y, layer: 3 });
    }
  }
  
  return positions;
};

// Generate tiles with matching pairs
export const generateTiles = (): Tile[] => {
  const positions = generateTurtleLayout();
  
  // Ensure we have an even number of positions for pairing
  if (positions.length % 2 !== 0) {
    positions.pop(); // Remove one position to make it even
  }
  
  const tileTypes: TileType[] = [
    'bamboo1', 'bamboo2', 'bamboo3', 'bamboo4', 'bamboo5', 'bamboo6', 'bamboo7', 'bamboo8', 'bamboo9',
    'characters1', 'characters2', 'characters3', 'characters4', 'characters5', 'characters6', 'characters7', 'characters8', 'characters9',
    'dots1', 'dots2', 'dots3', 'dots4', 'dots5', 'dots6', 'dots7', 'dots8', 'dots9',
    'dragon_red', 'dragon_green', 'dragon_white',
    'wind_east', 'wind_south', 'wind_west', 'wind_north',
    'flower_plum', 'flower_orchid', 'flower_chrysanthemum', 'flower_bamboo',
    'season_spring', 'season_summer', 'season_autumn', 'season_winter'
  ];
  
  // Generate tiles multiple times until we get a solvable layout
  let tiles: Tile[] = [];
  let attempts = 0;
  const maxAttempts = 10;
  
  while (attempts < maxAttempts) {
    tiles = [];
    const shuffledPositions = [...positions].sort(() => Math.random() - 0.5);
    
    // Create pairs of tiles
    for (let i = 0; i < shuffledPositions.length; i += 2) {
      const tileType = tileTypes[Math.floor(i / 2) % tileTypes.length];
      const pos1 = shuffledPositions[i];
      const pos2 = shuffledPositions[i + 1];
      
      if (pos1 && pos2) {
        tiles.push({
          id: `tile-${i}`,
          type: tileType,
          x: pos1.x,
          y: pos1.y,
          layer: pos1.layer,
          isSelected: false,
          isMatched: false,
          isRemoved: false
        });
        
        tiles.push({
          id: `tile-${i + 1}`,
          type: tileType,
          x: pos2.x,
          y: pos2.y,
          layer: pos2.layer,
          isSelected: false,
          isMatched: false,
          isRemoved: false
        });
      }
    }
    
    // Check if this layout has at least one possible move
    const availableTiles = tiles.filter(tile => isTileAvailable(tile, tiles));
    let hasPossibleMove = false;
    
    for (let i = 0; i < availableTiles.length && !hasPossibleMove; i++) {
      for (let j = i + 1; j < availableTiles.length; j++) {
        if (canMatchTiles(availableTiles[i], availableTiles[j])) {
          hasPossibleMove = true;
          break;
        }
      }
    }
    
    if (hasPossibleMove) {
      break; // Found a solvable layout
    }
    
    attempts++;
  }
  
  return tiles;
};

// Check if a tile is available (not covered by other tiles)
export const isTileAvailable = (tile: Tile, allTiles: Tile[]): boolean => {
  if (tile.isRemoved) return false;
  
  // Check if tile is covered by another tile
  const isCovered = allTiles.some(otherTile => 
    !otherTile.isRemoved &&
    otherTile.layer > tile.layer &&
    Math.abs(otherTile.x - tile.x) <= 1 &&
    Math.abs(otherTile.y - tile.y) <= 1
  );
  
  const isAvailable = !isCovered;
  
  // Debug logging for characters2 tiles
  if (tile.type === 'characters2') {
    console.log(`Tile ${tile.id} (${tile.type}) at (${tile.x}, ${tile.y}, layer ${tile.layer}): isAvailable = ${isAvailable}, isCovered = ${isCovered}`);
    if (isCovered) {
      const coveringTiles = allTiles.filter(otherTile => 
        !otherTile.isRemoved &&
        otherTile.layer > tile.layer &&
        Math.abs(otherTile.x - tile.x) <= 1 &&
        Math.abs(otherTile.y - tile.y) <= 1
      );
      console.log(`Covering tiles for ${tile.id}:`, coveringTiles.map(t => `${t.type} at (${t.x}, ${t.y}, layer ${t.layer})`));
    }
  }
  
  return isAvailable;
};

// Check if two tiles can be matched
export const canMatchTiles = (tile1: Tile, tile2: Tile): boolean => {
  return tile1.type === tile2.type && tile1.id !== tile2.id;
};

// Get tile display name
export const getTileDisplayName = (type: TileType): string => {
  const names: Record<TileType, string> = {
    bamboo1: '1 Bamboo', bamboo2: '2 Bamboo', bamboo3: '3 Bamboo', bamboo4: '4 Bamboo',
    bamboo5: '5 Bamboo', bamboo6: '6 Bamboo', bamboo7: '7 Bamboo', bamboo8: '8 Bamboo', bamboo9: '9 Bamboo',
    characters1: '1 Character', characters2: '2 Character', characters3: '3 Character', characters4: '4 Character',
    characters5: '5 Character', characters6: '6 Character', characters7: '7 Character', characters8: '8 Character', characters9: '9 Character',
    dots1: '1 Dot', dots2: '2 Dot', dots3: '3 Dot', dots4: '4 Dot',
    dots5: '5 Dot', dots6: '6 Dot', dots7: '7 Dot', dots8: '8 Dot', dots9: '9 Dot',
    dragon_red: 'Red Dragon', dragon_green: 'Green Dragon', dragon_white: 'White Dragon',
    wind_east: 'East Wind', wind_south: 'South Wind', wind_west: 'West Wind', wind_north: 'North Wind',
    flower_plum: 'Plum Flower', flower_orchid: 'Orchid Flower', flower_chrysanthemum: 'Chrysanthemum Flower', flower_bamboo: 'Bamboo Flower',
    season_spring: 'Spring Season', season_summer: 'Summer Season', season_autumn: 'Autumn Season', season_winter: 'Winter Season'
  };
  
  return names[type];
};
