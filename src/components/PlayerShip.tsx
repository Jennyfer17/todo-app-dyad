import React from 'react';
import { PLAYER_WIDTH, PLAYER_HEIGHT } from '@/lib/gameUtils';

interface PlayerShipProps {
  x: number;
  y: number;
}

const PlayerShip: React.FC<PlayerShipProps> = ({ x, y }) => {
  return (
    <div
      className="absolute bg-blue-500"
      style={{
        left: x,
        top: y,
        width: PLAYER_WIDTH,
        height: PLAYER_HEIGHT,
        clipPath: 'polygon(0% 100%, 20% 0%, 80% 0%, 100% 100%)', // Simple ship shape
      }}
    ></div>
  );
};

export default PlayerShip;