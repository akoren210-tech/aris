import { Component, Entity } from '../../engine/core/Entity';
import { Renderer } from '../../engine/rendering/Renderer';
import { Vector2 } from '../../engine/core/Vector2';
import { TransformComponent } from './TransformComponent';

export interface RenderOptions {
  color?: string;
  strokeColor?: string;
  lineWidth?: number;
}

export class RenderComponent implements Component {
  private entity: Entity;
  private renderer: Renderer;
  private radius: number;
  public options: RenderOptions;
  private shape: 'circle' | 'rect' | 'triangle' = 'circle';
  private width?: number;
  private height?: number;

  constructor(entity: Entity, renderer: Renderer, radius: number, options: RenderOptions = {}) {
    this.entity = entity;
    this.renderer = renderer;
    this.radius = radius;
    this.options = { color: '#ffffff', ...options };
  }

  setShape(shape: 'circle' | 'rect' | 'triangle', width?: number, height?: number): void {
    this.shape = shape;
    this.width = width;
    this.height = height;
  }

  update(): void {
    // Rendering is done in draw()
  }

  draw(): void {
    const transform = this.entity.getComponent<TransformComponent>('transform');
    if (!transform) return;

    const pos = transform.position;

    switch (this.shape) {
      case 'circle':
        this.renderer.drawCircle(pos, this.radius, this.options.color || '#ffffff', true);
        if (this.options.strokeColor) {
          this.renderer.drawCircle(pos, this.radius, this.options.strokeColor, false);
        }
        break;
      case 'rect':
        if (this.width && this.height) {
          const x = pos.x - this.width / 2;
          const y = pos.y - this.height / 2;
          this.renderer.drawRect(x, y, this.width, this.height, this.options.color || '#ffffff', true);
          if (this.options.strokeColor) {
            this.renderer.drawRect(x, y, this.width, this.height, this.options.strokeColor, false);
          }
        }
        break;
      case 'triangle': {
        const angle = transform.rotation || 0;
        const size = this.radius;
        const p1 = new Vector2(
          pos.x + Math.cos(angle) * size,
          pos.y + Math.sin(angle) * size
        );
        const p2 = new Vector2(
          pos.x + Math.cos(angle + (2 * Math.PI) / 3) * size,
          pos.y + Math.sin(angle + (2 * Math.PI) / 3) * size
        );
        const p3 = new Vector2(
          pos.x + Math.cos(angle + (4 * Math.PI) / 3) * size,
          pos.y + Math.sin(angle + (4 * Math.PI) / 3) * size
        );
        this.renderer.drawTriangle(p1, p2, p3, this.options.color || '#ffffff', true);
        break;
      }
    }

    // Draw health bar if applicable
    const healthComponent = this.entity.getComponent('health');
    if (healthComponent) {
      const health = (healthComponent as any).current;
      const maxHealth = (healthComponent as any).max;
      const barWidth = this.radius * 2;
      const barHeight = 3;
      const barX = pos.x - barWidth / 2;
      const barY = pos.y - this.radius - 8;
      
      // Background
      this.renderer.drawRect(barX, barY, barWidth, barHeight, '#333333', true);
      
      // Health
      const healthWidth = (health / maxHealth) * barWidth;
      const healthColor = health > maxHealth * 0.5 ? '#00ff00' : health > maxHealth * 0.25 ? '#ffaa00' : '#ff0000';
      this.renderer.drawRect(barX, barY, healthWidth, barHeight, healthColor, true);
    }
  }
}
