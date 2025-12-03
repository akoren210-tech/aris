import { Entity } from '../engine/core/Entity';
import { Vector2 } from '../engine/core/Vector2';
import { Renderer } from '../engine/rendering/Renderer';
import { TransformComponent } from './components/TransformComponent';
import { RenderComponent } from './components/RenderComponent';
import { HealthComponent } from './components/HealthComponent';
import { CombatComponent } from './components/CombatComponent';

export class Tower extends Entity {
  public teamId: number;
  public name: string;

  constructor(position: Vector2, name: string, maxHealth: number, attackDamage: number, attackRange: number, renderer: Renderer, teamId: number) {
    super(`tower_${Math.random().toString(36).substr(2, 9)}`);
    this.teamId = teamId;
    this.name = name;

    // Setup components
    this.addComponent('transform', new TransformComponent(position));
    this.addComponent('health', new HealthComponent(this, maxHealth));
    this.addComponent('combat', new CombatComponent(this, attackRange, attackDamage, 1.0, teamId));
    
    const towerColor = teamId === 0 ? '#ff6b6b' : '#4ecdc4';
    this.addComponent('render', new RenderComponent(this, renderer, 20, {
      color: towerColor,
      strokeColor: '#ffffff'
    }));

    this.position = position.clone();
  }

  update(deltaTime: number): void {
    super.update(deltaTime);
  }

  getHealth(): number {
    const health = this.getComponent<HealthComponent>('health');
    return health ? health.current : 0;
  }

  getMaxHealth(): number {
    const health = this.getComponent<HealthComponent>('health');
    return health ? health.max : 100;
  }

  isAlive(): boolean {
    return this.active && this.getHealth() > 0;
  }
}
