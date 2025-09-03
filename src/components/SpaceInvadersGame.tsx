import React, { useState, useEffect, useRef, useCallback } from 'react';
import PlayerShip from './PlayerShip';
import Invader from './Invader';
import Projectile from './Projectile';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_SPEED,
  PLAYER_START_Y,
  PROJECTILE_WIDTH,
  PROJECTILE_HEIGHT,
  PROJECTILE_SPEED,
  INVADER_WIDTH,
  INVADER_HEIGHT,
  INVADER_SPEED,
  INVADER_DROP_DISTANCE,
  INVADER_SHOOT_CHANCE,
  Player,
  Invader as InvaderType,
  Projectile as ProjectileType,
  checkCollision,
  initializeInvaders,
} from '@/lib/gameUtils';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const SpaceInvadersGame: React.FC = () => {
  const [player, setPlayer] = useState<Player>({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: PLAYER_START_Y, lives: 3 });
  const [invaders, setInvaders] = useState<InvaderType[]>(initializeInvaders());
  const [playerProjectiles, setPlayerProjectiles] = useState<ProjectileType[]>([]);
  const [invaderProjectiles, setInvaderProjectiles] = useState<ProjectileType[]>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [invaderDirection, setInvaderDirection] = useState(1); // 1 for right, -1 for left
  const [invaderMoveTimer, setInvaderMoveTimer] = useState(0);
  const invaderMoveInterval = 60; // frames per invader move

  const keysPressed = useRef<Set<string>>(new Set());
  const lastPlayerShotTime = useRef(0);
  const playerShotCooldown = 300; // milliseconds

  const startGame = () => {
    setPlayer({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: PLAYER_START_Y, lives: 3 });
    setInvaders(initializeInvaders());
    setPlayerProjectiles([]);
    setInvaderProjectiles([]);
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
    setInvaderDirection(1);
    setInvaderMoveTimer(0);
    keysPressed.current.clear();
    lastPlayerShotTime.current = 0;
    toast.success("Jogo iniciado!");
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setPlayer({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: PLAYER_START_Y, lives: 3 });
    setInvaders(initializeInvaders());
    setPlayerProjectiles([]);
    setInvaderProjectiles([]);
    setScore(0);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressed.current.add(e.key);
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressed.current.delete(e.key);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    let animationFrameId: number;

    const gameLoop = () => {
      // Player movement
      setPlayer(prevPlayer => {
        let newX = prevPlayer.x;
        if (keysPressed.current.has('ArrowLeft')) {
          newX = Math.max(0, prevPlayer.x - PLAYER_SPEED);
        }
        if (keysPressed.current.has('ArrowRight')) {
          newX = Math.min(GAME_WIDTH - PLAYER_WIDTH, prevPlayer.x + PLAYER_SPEED);
        }
        return { ...prevPlayer, x: newX };
      });

      // Player shooting
      if (keysPressed.current.has(' ') && Date.now() - lastPlayerShotTime.current > playerShotCooldown) {
        setPlayerProjectiles(prev => [
          ...prev,
          { id: `pp-${Date.now()}`, x: player.x + PLAYER_WIDTH / 2 - PROJECTILE_WIDTH / 2, y: player.y, isPlayer: true },
        ]);
        lastPlayerShotTime.current = Date.now();
      }

      // Update player projectiles
      setPlayerProjectiles(prev =>
        prev.map(p => ({ ...p, y: p.y - PROJECTILE_SPEED })).filter(p => p.y > 0)
      );

      // Update invader projectiles
      setInvaderProjectiles(prev =>
        prev.map(p => ({ ...p, y: p.y + PROJECTILE_SPEED })).filter(p => p.y < GAME_HEIGHT)
      );

      // Invader movement
      setInvaderMoveTimer(prev => prev + 1);
      if (invaderMoveTimer >= invaderMoveInterval) {
        setInvaderMoveTimer(0);
        setInvaders(prevInvaders => {
          let newInvaders = [...prevInvaders];
          let shouldDrop = false;

          // Check if invaders hit walls
          const minX = Math.min(...newInvaders.map(i => i.x));
          const maxX = Math.max(...newInvaders.map(i => i.x + INVADER_WIDTH));

          if (invaderDirection === 1 && maxX >= GAME_WIDTH) {
            shouldDrop = true;
            setInvaderDirection(-1);
          } else if (invaderDirection === -1 && minX <= 0) {
            shouldDrop = true;
            setInvaderDirection(1);
          }

          newInvaders = newInvaders.map(invader => ({
            ...invader,
            x: invader.x + invaderDirection * INVADER_SPEED * 10, // Move faster horizontally
            y: shouldDrop ? invader.y + INVADER_DROP_DISTANCE : invader.y,
          }));

          // Check if invaders reached player
          if (newInvaders.some(invader => invader.y + INVADER_HEIGHT >= player.y)) {
            setGameOver(true);
            toast.error("Game Over! Os invasores chegaram.");
          }

          return newInvaders;
        });
      }

      // Invader shooting
      invaders.forEach(invader => {
        if (Math.random() < INVADER_SHOOT_CHANCE) {
          setInvaderProjectiles(prev => [
            ...prev,
            { id: `ip-${Date.now()}-${invader.id}`, x: invader.x + INVADER_WIDTH / 2 - PROJECTILE_WIDTH / 2, y: invader.y + INVADER_HEIGHT, isPlayer: false },
          ]);
        }
      });

      // Collision detection: Player projectiles vs Invaders
      setPlayerProjectiles(prevProjectiles => {
        const remainingProjectiles: ProjectileType[] = [];
        const hitInvaderIds: Set<string> = new Set();

        for (const p of prevProjectiles) {
          let hit = false;
          for (const invader of invaders) {
            if (
              !hitInvaderIds.has(invader.id) &&
              checkCollision(
                { x: p.x, y: p.y, width: PROJECTILE_WIDTH, height: PROJECTILE_HEIGHT },
                { x: invader.x, y: invader.y, width: INVADER_WIDTH, height: INVADER_HEIGHT }
              )
            ) {
              hit = true;
              hitInvaderIds.add(invader.id);
              setScore(prevScore => prevScore + 10);
              break;
            }
          }
          if (!hit) {
            remainingProjectiles.push(p);
          }
        }

        setInvaders(prevInvaders => prevInvaders.filter(invader => !hitInvaderIds.has(invader.id)));
        return remainingProjectiles;
      });

      // Collision detection: Invader projectiles vs Player
      setInvaderProjectiles(prevProjectiles => {
        const remainingProjectiles: ProjectileType[] = [];
        let playerHit = false;

        for (const p of prevProjectiles) {
          if (
            checkCollision(
              { x: p.x, y: p.y, width: PROJECTILE_WIDTH, height: PROJECTILE_HEIGHT },
              { x: player.x, y: player.y, width: PLAYER_WIDTH, height: PLAYER_HEIGHT }
            )
          ) {
            playerHit = true;
          } else {
            remainingProjectiles.push(p);
          }
        }

        if (playerHit) {
          setPlayer(prevPlayer => {
            const newLives = prevPlayer.lives - 1;
            if (newLives <= 0) {
              setGameOver(true);
              toast.error("Game Over! Você ficou sem vidas.");
            } else {
              toast.warning(`Você foi atingido! Vidas restantes: ${newLives}`);
            }
            return { ...prevPlayer, lives: newLives };
          });
        }
        return remainingProjectiles;
      });

      // Check win condition
      if (invaders.length === 0 && gameStarted && !gameOver) {
        setGameOver(true);
        toast.success("Parabéns! Você destruiu todos os invasores!");
      }

      if (!gameOver) {
        animationFrameId = requestAnimationFrame(gameLoop);
      }
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => cancelAnimationFrame(animationFrameId);
  }, [gameStarted, gameOver, player.x, player.y, player.lives, invaders, invaderDirection, invaderMoveTimer]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-6">Space Invaders</h1>
      <div
        className="relative border-2 border-white bg-black overflow-hidden"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        {!gameStarted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-75">
            <h2 className="text-3xl mb-4">Bem-vindo ao Space Invaders!</h2>
            <Button onClick={startGame} className="px-8 py-4 text-lg">
              Iniciar Jogo
            </Button>
          </div>
        )}

        {gameStarted && !gameOver && (
          <>
            <PlayerShip x={player.x} y={player.y} />
            {invaders.map(inv => (
              <Invader key={inv.id} x={inv.x} y={inv.y} />
            ))}
            {playerProjectiles.map(p => (
              <Projectile key={p.id} x={p.x} y={p.y} isPlayer={p.isPlayer} />
            ))}
            {invaderProjectiles.map(p => (
              <Projectile key={p.id} x={p.x} y={p.y} isPlayer={p.isPlayer} />
            ))}
          </>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-75">
            <h2 className="text-3xl mb-4">Game Over!</h2>
            <p className="text-xl mb-2">Pontuação Final: {score}</p>
            <p className="text-xl mb-4">
              {invaders.length === 0 ? "Você venceu!" : "Você perdeu!"}
            </p>
            <Button onClick={resetGame} className="px-8 py-4 text-lg">
              Jogar Novamente
            </Button>
          </div>
        )}
      </div>
      {gameStarted && (
        <div className="mt-4 text-xl">
          Pontuação: {score} | Vidas: {player.lives}
        </div>
      )}
      <div className="mt-4 text-sm text-gray-400">
        Use as setas esquerda/direita para mover e a barra de espaço para atirar.
      </div>
    </div>
  );
};

export default SpaceInvadersGame;