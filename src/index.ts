import { Game } from './engine/Game';
import { GameManager } from './game/GameManager';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
if (!canvas) {
  throw new Error('Canvas element not found');
}

// Initialize custom game engine
const game = new Game(canvas);

// Initialize game manager
const gameManager = new GameManager(game);

// Setup UI event listeners
const spawnTankBtn = document.getElementById('spawn-tank');
const spawnSkirmisherBtn = document.getElementById('spawn-skirmisher');

spawnTankBtn?.addEventListener('click', () => {
  const success = gameManager.spawnPlayerUnit(gameManager.getTankStats());
  if (!success) {
    console.log('Not enough mana!');
  }
});

spawnSkirmisherBtn?.addEventListener('click', () => {
  const success = gameManager.spawnPlayerUnit(gameManager.getSkirmisherStats());
  if (!success) {
    console.log('Not enough mana!');
  }
});

// Click to select units
game.getInputManager().onMouseClick((pos) => {
  gameManager.selectUnit(pos);
});

// Register game manager update with game loop
game.registerUpdateCallback((deltaTime) => {
  gameManager.update(deltaTime);
});

// Start the game
game.start();

// Initial UI update
gameManager.updateUI();

// Update UI every frame
setInterval(() => {
  gameManager.updateUI();
}, 50);

console.log('Game initialized successfully with custom in-house engine!');
