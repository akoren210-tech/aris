import { Component, Entity } from '../../engine/core/Entity';
import { Vector2 } from '../../engine/core/Vector2';
import { TransformComponent } from './TransformComponent';
import { PhysicsComponent } from './PhysicsComponent';

export class PathfindingComponent implements Component {
  private entity: Entity;
  private waypoints: Vector2[] = [];
  private currentWaypointIndex: number = 0;
  public moveSpeed: number;
  private stoppingDistance: number = 15;

  constructor(entity: Entity, moveSpeed: number) {
    this.entity = entity;
    this.moveSpeed = moveSpeed;
  }

  update(): void {
    if (this.waypoints.length === 0 || this.currentWaypointIndex >= this.waypoints.length) {
      return;
    }

    const transform = this.entity.getComponent<TransformComponent>('transform');
    const physics = this.entity.getComponent<PhysicsComponent>('physics');
    
    if (!transform || !physics) return;

    const targetWaypoint = this.waypoints[this.currentWaypointIndex];
    const direction = targetWaypoint.subtract(transform.position);
    const distance = direction.magnitude();

    if (distance < this.stoppingDistance) {
      this.currentWaypointIndex++;
      if (this.currentWaypointIndex >= this.waypoints.length) {
        physics.stop();
        return;
      }
    } else {
      const normalizedDirection = direction.normalize();
      transform.rotation = Math.atan2(normalizedDirection.y, normalizedDirection.x);
      physics.setVelocity(normalizedDirection.multiply(this.moveSpeed));
    }
  }

  setPath(waypoints: Vector2[]): void {
    this.waypoints = waypoints.map(wp => wp.clone());
    this.currentWaypointIndex = 0;
  }

  addWaypoint(waypoint: Vector2): void {
    this.waypoints.push(waypoint.clone());
  }

  clearPath(): void {
    this.waypoints = [];
    this.currentWaypointIndex = 0;
  }

  isPathComplete(): boolean {
    return this.currentWaypointIndex >= this.waypoints.length;
  }

  getCurrentTarget(): Vector2 | null {
    if (this.currentWaypointIndex < this.waypoints.length) {
      return this.waypoints[this.currentWaypointIndex];
    }
    return null;
  }
}
