import { Entity } from '../engine/core/Entity';
import { Vector2 } from '../engine/core/Vector2';
import { Renderer } from '../engine/rendering/Renderer';
import { TransformComponent } from './components/TransformComponent';
import { PhysicsComponent } from './components/PhysicsComponent';
import { RenderComponent } from './components/RenderComponent';
import { HealthComponent } from './components/HealthComponent';
import { CombatComponent } from './components/CombatComponent';
import { PathfindingComponent } from './components/PathfindingComponent';

export interface UnitStats {
  name: string;
  maxHealth: number;
  attackDamage: number;
  attackRange: number;
  attackCooldown: number;
  moveSpeed: number;
  color: string;
}

export class Unit extends Entity {
  public stats: UnitStats;
  public teamId: number;

  constructor(position: Vector2, stats: UnitStats, renderer: Renderer, teamId: number) {
    super(`unit_${Math.random().toString(36).substr(2, 9)}`);
    this.stats = stats;
    this.teamId = teamId;

    // Setup components
    this.addComponent('transform', new TransformComponent(position));
    const physics = this.addComponent('physics', new PhysicsComponent(this));
    this.addComponent('health', new HealthComponent(this, stats.maxHealth));
    this.addComponent('combat', new CombatComponent(this, stats.attackRange, stats.attackDamage, stats.attackCooldown, teamId));
    this.addComponent('pathfinding', new PathfindingComponent(this, stats.moveSpeed));
    
    this.addComponent('render', new RenderComponent(this, renderer, 12, {
      color: stats.color,
      strokeColor: '#ffffff'
    }));

    // Update entity position
    this.position = position.clone();

    // Setup physics
    physics.maxSpeed = stats.moveSpeed;
  }

  moveToTarget(targetPosition: Vector2): void {
    const pathfinding = this.getComponent<PathfindingComponent>('pathfinding');
    if (pathfinding) {
      pathfinding.setPath([targetPosition]);
    }
  }

  setTarget(target: Entity): void {
    const combat = this.getComponent<CombatComponent>('combat');
    if (combat) {
      combat.setTarget(target);
    }
  }

  clearTarget(): void {
    const combat = this.getComponent<CombatComponent>('combat');
    if (combat) {
      combat.setTarget(null);
    }
  }

  getHealth(): number {
    const health = this.getComponent<HealthComponent>('health');
    return health ? health.current : 0;
  }

  getMaxHealth(): number {
    return this.stats.maxHealth;
  }

  isAlive(): boolean {
    return this.active && this.getHealth() > 0;
  }
}
