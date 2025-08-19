import React from 'react';
import { Tile } from '../types';
import { getTileDisplayName } from '../utils/gameLogic';
import '../styles/TileComponent.css';

interface TileComponentProps {
  tile: Tile;
  isAvailable: boolean;
  onClick: () => void;
}

const TileComponent: React.FC<TileComponentProps> = ({ tile, isAvailable, onClick }) => {
  if (tile.isRemoved) {
    return null;
  }

  const handleClick = () => {
    if (isAvailable) {
      onClick();
    }
  };

  const getTileColor = (type: string): string => {
    if (type.startsWith('bamboo')) return '#4CAF50';
    if (type.startsWith('characters')) return '#2196F3';
    if (type.startsWith('dots')) return '#FF9800';
    if (type.startsWith('dragon')) return '#9C27B0';
    if (type.startsWith('wind')) return '#607D8B';
    if (type.startsWith('flower') || type.startsWith('season')) return '#E91E63';
    return '#757575';
  };

  const getTileSymbol = (type: string): string => {
    if (type.startsWith('bamboo')) return '🎋';
    if (type.startsWith('characters')) return '🀇';
    if (type.startsWith('dots')) return '●';
    if (type.startsWith('dragon_red')) return '🀄';
    if (type.startsWith('dragon_green')) return '🀅';
    if (type.startsWith('dragon_white')) return '🀆';
    if (type.startsWith('wind_east')) return '🀀';
    if (type.startsWith('wind_south')) return '🀁';
    if (type.startsWith('wind_west')) return '🀂';
    if (type.startsWith('wind_north')) return '🀃';
    if (type.startsWith('flower')) return '🌸';
    if (type.startsWith('season')) return '🍃';
    return '?';
  };

  const getTileNumber = (type: string): string => {
    const match = type.match(/\d+/);
    return match ? match[0] : '';
  };

  const tileStyle = {
    left: `${tile.x * 60}px`,
    top: `${tile.y * 40}px`,
    zIndex: tile.layer,
    backgroundColor: getTileColor(tile.type),
    opacity: isAvailable ? 1 : 0.6,
    cursor: isAvailable ? 'pointer' : 'not-allowed',
    transform: `translateZ(${tile.layer * 2}px)`,
  };

  const className = `tile ${tile.isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''}`;

  return (
    <div
      className={className}
      style={tileStyle}
      onClick={handleClick}
      title={getTileDisplayName(tile.type)}
    >
      <div className="tile-content">
        <div className="tile-symbol">{getTileSymbol(tile.type)}</div>
        {getTileNumber(tile.type) && (
          <div className="tile-number">{getTileNumber(tile.type)}</div>
        )}
      </div>
    </div>
  );
};

export default TileComponent;
