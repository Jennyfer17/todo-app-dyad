import React from 'react';
import { PROJECTILE_WIDTH, PROJECTILE_HEIGHT } from '@/lib/gameUtils';

interface ProjectileProps {
  x: number;
  y: number;
  isPlayer: boolean;
}

const Projectile: React.FC<ProjectileProps> = ({ x, y, isPlayer }) => {
  return (
    <div
      className={`absolute ${isPlayer ? 'bg-yellow-400' : 'bg-red-500'}`}
      style={{
        left: x,
        top: y,
        width: PROJECTILE_WIDTH,
        height: PROJECTILE_HEIGHT,
      }}
    ></div>
  );
};

export default Projectile;