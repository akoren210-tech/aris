import { Component } from '../../engine/core/Entity';
import { Vector2 } from '../../engine/core/Vector2';

export class TransformComponent implements Component {
  public position: Vector2;
  public rotation: number = 0;
  public scale: Vector2 = new Vector2(1, 1);

  constructor(position: Vector2 = new Vector2()) {
    this.position = position.clone();
  }

  update(): void {
    // Transform updates are handled externally
  }

  getForward(): Vector2 {
    return new Vector2(Math.cos(this.rotation), Math.sin(this.rotation));
  }
}
