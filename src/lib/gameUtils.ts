export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;
export const PLAYER_WIDTH = 50;
export const PLAYER_HEIGHT = 30;
export const PLAYER_SPEED = 5;
export const PLAYER_START_Y = GAME_HEIGHT - PLAYER_HEIGHT - 20;
export const PROJECTILE_WIDTH = 5;
export const PROJECTILE_HEIGHT = 15;
export const PROJECTILE_SPEED = 7;
export const INVADER_WIDTH = 40;
export const INVADER_HEIGHT = 30;
export const INVADER_ROWS = 5;
export const INVADER_COLS = 10;
export const INVADER_SPEED = 1; // Initial speed
export const INVADER_DROP_DISTANCE = 20;
export const INVADER_SHOOT_CHANCE = 0.001; // Chance per frame for an invader to shoot

export interface Player {
  x: number;
  y: number;
  lives: number;
}

export interface Invader {
  id: string;
  x: number;
  y: number;
  type: 'basic'; // Could add different types later
}

export interface Projectile {
  id: string;
  x: number;
  y: number;
  isPlayer: boolean;
}

export function checkCollision(
  obj1: { x: number; y: number; width: number; height: number },
  obj2: { x: number; y: number; width: number; height: number }
): boolean {
  return (
    obj1.x < obj2.x + obj2.width &&
    obj1.x + obj1.width > obj2.x &&
    obj1.y < obj2.y + obj2.height &&
    obj1.y + obj1.height > obj2.y
  );
}

export function initializeInvaders(): Invader[] {
  const invaders: Invader[] = [];
  const startX = (GAME_WIDTH - (INVADER_COLS * (INVADER_WIDTH + 10))) / 2;
  const startY = 50;

  for (let row = 0; row < INVADER_ROWS; row++) {
    for (let col = 0; col < INVADER_COLS; col++) {
      invaders.push({
        id: `invader-${row}-${col}`,
        x: startX + col * (INVADER_WIDTH + 10),
        y: startY + row * (INVADER_HEIGHT + 10),
        type: 'basic',
      });
    }
  }
  return invaders;
}