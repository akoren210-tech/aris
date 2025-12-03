import { Component, Entity } from '../../engine/core/Entity';
import { HealthComponent } from './HealthComponent';
import { TransformComponent } from './TransformComponent';

export class CombatComponent implements Component {
  private entity: Entity;
  public attackRange: number;
  public attackDamage: number;
  public attackCooldown: number;
  public attackTimer: number = 0;
  public target: Entity | null = null;
  public teamId: number;

  constructor(entity: Entity, attackRange: number, attackDamage: number, attackCooldown: number, teamId: number = 0) {
    this.entity = entity;
    this.attackRange = attackRange;
    this.attackDamage = attackDamage;
    this.attackCooldown = attackCooldown;
    this.teamId = teamId;
  }

  update(deltaTime: number): void {
    this.attackTimer -= deltaTime;

    // Check if current target is still valid
    if (this.target && (!this.target.active || !this.canAttack(this.target))) {
      this.target = null;
    }

    // Try to attack target if in range
    if (this.target && this.canAttack(this.target) && this.attackTimer <= 0) {
      this.performAttack(this.target);
      this.attackTimer = this.attackCooldown;
    }
  }

  canAttack(target: Entity): boolean {
    if (!target.active) return false;
    
    const targetCombat = target.getComponent<CombatComponent>('combat');
    if (targetCombat && targetCombat.teamId === this.teamId) return false;

    const transform = this.entity.getComponent<TransformComponent>('transform');
    const targetTransform = target.getComponent<TransformComponent>('transform');
    
    if (!transform || !targetTransform) return false;

    const distance = transform.position.distance(targetTransform.position);
    return distance <= this.attackRange;
  }

  performAttack(target: Entity): void {
    const health = target.getComponent<HealthComponent>('health');
    if (health) {
      health.takeDamage(this.attackDamage);
    }
  }

  setTarget(target: Entity | null): void {
    this.target = target;
  }

  getTarget(): Entity | null {
    return this.target;
  }
}
