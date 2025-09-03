import React from 'react';
import { INVADER_WIDTH, INVADER_HEIGHT } from '@/lib/gameUtils';

interface InvaderProps {
  x: number;
  y: number;
}

const Invader: React.FC<InvaderProps> = ({ x, y }) => {
  return (
    <div
      className="absolute bg-green-500 rounded-sm"
      style={{
        left: x,
        top: y,
        width: INVADER_WIDTH,
        height: INVADER_HEIGHT,
      }}
    ></div>
  );
};

export default Invader;