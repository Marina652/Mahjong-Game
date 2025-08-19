// Tile types for the Mahjong game
export interface Tile {
  id: string;
  type: TileType;
  x: number;
  y: number;
  layer: number;
  isSelected: boolean;
  isMatched: boolean;
  isRemoved: boolean;
}

// Available tile types
export type TileType = 
  | 'bamboo1' | 'bamboo2' | 'bamboo3' | 'bamboo4' | 'bamboo5' | 'bamboo6' | 'bamboo7' | 'bamboo8' | 'bamboo9'
  | 'characters1' | 'characters2' | 'characters3' | 'characters4' | 'characters5' | 'characters6' | 'characters7' | 'characters8' | 'characters9'
  | 'dots1' | 'dots2' | 'dots3' | 'dots4' | 'dots5' | 'dots6' | 'dots7' | 'dots8' | 'dots9'
  | 'dragon_red' | 'dragon_green' | 'dragon_white'
  | 'wind_east' | 'wind_south' | 'wind_west' | 'wind_north'
  | 'flower_plum' | 'flower_orchid' | 'flower_chrysanthemum' | 'flower_bamboo'
  | 'season_spring' | 'season_summer' | 'season_autumn' | 'season_winter';

// Game state interface
export interface GameState {
  tiles: Tile[];
  selectedTiles: Tile[];
  remainingTiles: number;
  isGameComplete: boolean;
  isGameWon: boolean;
}

// Position interface for tile placement
export interface Position {
  x: number;
  y: number;
  layer: number;
}
