import { Vector2 } from './Vector2';

export interface Component {
  update(deltaTime: number): void;
}

export class Entity {
  private components: Map<string, Component> = new Map();
  public position: Vector2 = new Vector2();
  public rotation: number = 0;
  public active: boolean = true;
  public id: string;

  constructor(id?: string) {
    this.id = id || `entity_${Math.random().toString(36).substr(2, 9)}`;
  }

  addComponent<T extends Component>(name: string, component: T): T {
    this.components.set(name, component);
    return component;
  }

  getComponent<T extends Component>(name: string): T | undefined {
    return this.components.get(name) as T | undefined;
  }

  hasComponent(name: string): boolean {
    return this.components.has(name);
  }

  removeComponent(name: string): boolean {
    return this.components.delete(name);
  }

  update(deltaTime: number): void {
    if (!this.active) return;
    
    this.components.forEach(component => {
      component.update(deltaTime);
    });
  }

  destroy(): void {
    this.components.clear();
    this.active = false;
  }
}
