import { Component, Entity } from '../../engine/core/Entity';

export class HealthComponent implements Component {
  public current: number;
  public max: number;
  private entity: Entity;
  private onDeathCallbacks: (() => void)[] = [];

  constructor(entity: Entity, maxHealth: number) {
    this.entity = entity;
    this.max = maxHealth;
    this.current = maxHealth;
  }

  update(): void {
    if (this.current <= 0) {
      this.die();
    }
  }

  takeDamage(amount: number): void {
    this.current = Math.max(0, this.current - amount);
  }

  heal(amount: number): void {
    this.current = Math.min(this.max, this.current + amount);
  }

  private die(): void {
    this.entity.destroy();
    this.onDeathCallbacks.forEach(cb => cb());
  }

  onDeath(callback: () => void): void {
    this.onDeathCallbacks.push(callback);
  }

  isAlive(): boolean {
    return this.current > 0;
  }
}
