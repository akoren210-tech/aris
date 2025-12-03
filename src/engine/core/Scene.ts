import { Entity } from './Entity';

export class Scene {
  private entities: Map<string, Entity> = new Map();
  private entityList: Entity[] = [];
  public name: string;

  constructor(name: string = 'Scene') {
    this.name = name;
  }

  addEntity(entity: Entity): Entity {
    this.entities.set(entity.id, entity);
    this.entityList.push(entity);
    return entity;
  }

  removeEntity(id: string): boolean {
    const entity = this.entities.get(id);
    if (entity) {
      entity.destroy();
      this.entities.delete(id);
      const index = this.entityList.indexOf(entity);
      if (index > -1) {
        this.entityList.splice(index, 1);
      }
      return true;
    }
    return false;
  }

  getEntity(id: string): Entity | undefined {
    return this.entities.get(id);
  }

  getEntities(): Entity[] {
    return [...this.entityList];
  }

  getEntitiesByTag(tag: string): Entity[] {
    return this.entityList.filter(e => (e as any).tags?.includes(tag));
  }

  update(deltaTime: number): void {
    for (const entity of this.entityList) {
      entity.update(deltaTime);
    }
  }

  clear(): void {
    this.entityList.forEach(entity => entity.destroy());
    this.entities.clear();
    this.entityList = [];
  }
}
