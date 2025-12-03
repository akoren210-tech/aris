import { Game } from '../engine/Game';
import { Scene } from '../engine/core/Scene';
import { Unit, UnitStats } from './Unit';
import { Tower } from './Tower';
import { Vector2 } from '../engine/core/Vector2';
import { TransformComponent } from './components/TransformComponent';
import { CombatComponent } from './components/CombatComponent';

export class GameManager {
  private game: Game;
  private scene: Scene;
  private mana: number = 0;
  private maxMana: number = 10;
  private manaRegenRate: number = 1; // per second
  private manaRegenTimer: number = 0;
  private selectedUnit: Unit | null = null;

  // Towers
  private kingTower: Tower;
  private princessTowers: Tower[] = [];

  // Units
  private playerUnits: Unit[] = [];
  private enemyUnits: Unit[] = [];

  // Configuration
  private tankStats: UnitStats = {
    name: 'Tank',
    maxHealth: 150,
    attackDamage: 15,
    attackRange: 40,
    attackCooldown: 2.0,
    moveSpeed: 80,
    color: '#4a90e2'
  };

  private skirmisherStats: UnitStats = {
    name: 'Skirmisher',
    maxHealth: 60,
    attackDamage: 20,
    attackRange: 50,
    attackCooldown: 1.2,
    moveSpeed: 150,
    color: '#f39c12'
  };

  private enemyTankStats: UnitStats = {
    name: 'Enemy Tank',
    maxHealth: 150,
    attackDamage: 15,
    attackRange: 40,
    attackCooldown: 2.0,
    moveSpeed: 80,
    color: '#e74c3c'
  };

  private enemySkirmisherStats: UnitStats = {
    name: 'Enemy Skirmisher',
    maxHealth: 60,
    attackDamage: 20,
    attackRange: 50,
    attackCooldown: 1.2,
    moveSpeed: 150,
    color: '#c0392b'
  };

  constructor(game: Game) {
    this.game = game;
    this.scene = new Scene('GameScene');
    game.loadScene(this.scene);

    // Create game objects
    this.kingTower = this.createKingTower();
    this.princessTowers = this.createPrincessTowers();

    // Setup auto-spawning for enemy
    this.setupEnemyAI();
  }

  private createKingTower(): Tower {
    const renderer = this.game.getRenderer();
    const tower = new Tower(
      new Vector2(renderer.getWidth() / 2, 60),
      'King Tower',
      500,
      40,
      100,
      renderer,
      1 // Enemy team
    );
    this.scene.addEntity(tower);
    return tower;
  }

  private createPrincessTowers(): Tower[] {
    const renderer = this.game.getRenderer();
    const width = renderer.getWidth();
    const height = renderer.getHeight();

    const leftTower = new Tower(
      new Vector2(width * 0.2, height - 60),
      'Left Princess',
      300,
      25,
      80,
      renderer,
      0 // Player team
    );
    this.scene.addEntity(leftTower);

    const rightTower = new Tower(
      new Vector2(width * 0.8, height - 60),
      'Right Princess',
      300,
      25,
      80,
      renderer,
      0 // Player team
    );
    this.scene.addEntity(rightTower);

    return [leftTower, rightTower];
  }

  private setupEnemyAI(): void {
    // Enemy AI will be updated in the update() method
  }
  
  private enemySpawnTimer: number = 0;

  private spawnEnemyUnit(): void {
    if (this.mana < 3) return; // Simple AI - spawn when it can
    
    const random = Math.random();
    const stats = random > 0.5 ? this.enemyTankStats : this.enemySkirmisherStats;
    
    const renderer = this.game.getRenderer();
    const spawnX = renderer.getWidth() / 2 + (Math.random() - 0.5) * 100;
    const unit = new Unit(
      new Vector2(spawnX, 20),
      stats,
      renderer,
      1 // Enemy team
    );
    this.scene.addEntity(unit);
    this.enemyUnits.push(unit);

    // Set path to player king tower
    unit.moveToTarget(this.kingTower.position.clone());
  }

  private updateEnemyAI(): void {
    for (const unit of this.enemyUnits) {
      const combat = unit.getComponent<CombatComponent>('combat');
      const pathfinding = unit.getComponent('pathfinding');
      
      if (!combat || !pathfinding) continue;

      // Find nearest enemy
      const nearestEnemy = this.findNearestEnemy(unit, this.playerUnits);
      const nearestTower = this.findNearestEnemy(unit, this.princessTowers);

      if (nearestEnemy && combat.canAttack(nearestEnemy)) {
        unit.setTarget(nearestEnemy);
      } else if (nearestTower && combat.canAttack(nearestTower)) {
        unit.setTarget(nearestTower);
      } else if (!combat.getTarget() || !combat.getTarget()!.active) {
        // Move towards king tower
        if (!pathfinding || (pathfinding as any).isPathComplete?.()) {
          unit.moveToTarget(this.kingTower.position.clone());
        }
      }
    }
  }

  private findNearestEnemy(unit: Unit, targets: (Unit | Tower)[]): Unit | Tower | null {
    const transform = unit.getComponent<TransformComponent>('transform');
    if (!transform) return null;

    let nearest: Unit | Tower | null = null;
    let minDistance = Infinity;

    for (const target of targets) {
      if (!target.active) continue;
      const targetTransform = target.getComponent<TransformComponent>('transform');
      if (!targetTransform) continue;

      const distance = transform.position.distance(targetTransform.position);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = target;
      }
    }

    return nearest;
  }

  private checkGameState(): void {
    if (!this.kingTower.isAlive()) {
      alert('You won! Enemy King Tower destroyed!');
      location.reload();
    }

    const allPlayerTowersDestroyed = this.princessTowers.every(t => !t.isAlive());
    if (allPlayerTowersDestroyed) {
      alert('You lost! All your towers were destroyed!');
      location.reload();
    }
  }

  spawnPlayerUnit(stats: UnitStats): boolean {
    if (this.mana < (stats.maxHealth > 100 ? 5 : 3)) {
      return false;
    }

    const renderer = this.game.getRenderer();
    const spawnX = renderer.getWidth() / 2 + (Math.random() - 0.5) * 150;
    const unit = new Unit(
      new Vector2(spawnX, renderer.getHeight() - 40),
      stats,
      renderer,
      0 // Player team
    );
    this.scene.addEntity(unit);
    this.playerUnits.push(unit);

    this.mana -= (stats.maxHealth > 100 ? 5 : 3);

    // Set path to enemy king tower
    unit.moveToTarget(this.kingTower.position.clone());

    return true;
  }

  selectUnit(position: Vector2): void {
    // Deselect previous
    if (this.selectedUnit) {
      const render = this.selectedUnit.getComponent<any>('render');
      if (render) {
        render.options.strokeColor = '#ffffff';
      }
    }

    // Find unit at position
    const allUnits = [...this.playerUnits, ...this.enemyUnits];
    for (const unit of allUnits) {
      const transform = unit.getComponent<TransformComponent>('transform');
      if (!transform) continue;

      const distance = transform.position.distance(position);
      if (distance < 15) {
        this.selectedUnit = unit;
        const render = unit.getComponent<any>('render');
        if (render) {
          render.options.strokeColor = '#ffaa00';
        }
        return;
      }
    }

    this.selectedUnit = null;
  }

  update(deltaTime: number): void {
    // Update mana
    this.manaRegenTimer += deltaTime;
    if (this.manaRegenTimer >= 1) {
      this.mana = Math.min(this.maxMana, this.mana + this.manaRegenRate);
      this.manaRegenTimer = 0;
      this.updateUI();
    }

    // Enemy AI spawning
    this.enemySpawnTimer += deltaTime;
    if (this.enemySpawnTimer > 5) { // Spawn enemy every 5 seconds
      this.spawnEnemyUnit();
      this.enemySpawnTimer = 0;
    }

    // Update enemy AI
    this.updateEnemyAI();

    // Remove dead units
    this.playerUnits = this.playerUnits.filter(u => u.isAlive());
    this.enemyUnits = this.enemyUnits.filter(u => u.isAlive());

    // Check win/loss conditions
    this.checkGameState();
  }

  updateUI(): void {
    const manaDisplay = document.getElementById('mana-value');
    const fpsDisplay = document.getElementById('fps');
    
    if (manaDisplay) manaDisplay.textContent = Math.floor(this.mana).toString();
    if (fpsDisplay) fpsDisplay.textContent = this.game.getFPS().toString();

    const tankBtn = document.getElementById('spawn-tank') as HTMLButtonElement;
    const skirmisherBtn = document.getElementById('spawn-skirmisher') as HTMLButtonElement;

    if (tankBtn) {
      tankBtn.disabled = this.mana < 5;
    }
    if (skirmisherBtn) {
      skirmisherBtn.disabled = this.mana < 3;
    }
  }

  getMana(): number {
    return this.mana;
  }

  getMaxMana(): number {
    return this.maxMana;
  }

  getTankStats(): UnitStats {
    return this.tankStats;
  }

  getSkirmisherStats(): UnitStats {
    return this.skirmisherStats;
  }
}
