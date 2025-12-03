import { Component, Entity } from '../../engine/core/Entity';
import { Vector2 } from '../../engine/core/Vector2';
import { TransformComponent } from './TransformComponent';

export class PhysicsComponent implements Component {
  private entity: Entity;
  public velocity: Vector2 = new Vector2();
  public acceleration: Vector2 = new Vector2();
  public maxSpeed: number = 100;
  public friction: number = 0.95;

  constructor(entity: Entity) {
    this.entity = entity;
  }

  update(deltaTime: number): void {
    const transform = this.entity.getComponent<TransformComponent>('transform');
    if (!transform) return;

    // Apply acceleration
    this.velocity = this.velocity.add(this.acceleration.multiply(deltaTime));

    // Apply friction
    this.velocity = this.velocity.multiply(this.friction);

    // Cap speed
    const speed = this.velocity.magnitude();
    if (speed > this.maxSpeed) {
      this.velocity = this.velocity.normalize().multiply(this.maxSpeed);
    }

    // Apply velocity
    transform.position = transform.position.add(this.velocity.multiply(deltaTime));

    // Update entity position
    this.entity.position = transform.position;

    // Reset acceleration
    this.acceleration = new Vector2();
  }

  addForce(force: Vector2): void {
    this.acceleration = this.acceleration.add(force);
  }

  setVelocity(velocity: Vector2): void {
    this.velocity = velocity.clone();
  }

  stop(): void {
    this.velocity = new Vector2();
    this.acceleration = new Vector2();
  }
}
