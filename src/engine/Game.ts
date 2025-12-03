import { Renderer } from './rendering/Renderer';
import { InputManager } from './input/InputManager';
import { Scene } from './core/Scene';

export class Game {
  private renderer: Renderer;
  private inputManager: InputManager;
  private scene: Scene;
  private isRunning: boolean = false;
  private lastFrameTime: number = 0;
  private deltaTime: number = 0;
  private fps: number = 0;
  private frameCount: number = 0;
  private fpsUpdateTime: number = 0;
  private updateCallbacks: ((deltaTime: number) => void)[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new Renderer(canvas);
    this.inputManager = new InputManager(canvas);
    this.scene = new Scene('GameScene');

    // Handle window resize
    window.addEventListener('resize', () => this.handleResize(canvas));
    this.handleResize(canvas);
  }

  private handleResize(canvas: HTMLCanvasElement): void {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 120; // Account for UI panel
    this.renderer.setSize(canvas.width, canvas.height);
  }

  getRenderer(): Renderer {
    return this.renderer;
  }

  getInputManager(): InputManager {
    return this.inputManager;
  }

  getScene(): Scene {
    return this.scene;
  }

  loadScene(scene: Scene): void {
    this.scene.clear();
    this.scene = scene;
  }

  registerUpdateCallback(callback: (deltaTime: number) => void): void {
    this.updateCallbacks.push(callback);
  }

  start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastFrameTime = performance.now();
    this.loop();
  }

  stop(): void {
    this.isRunning = false;
  }

  private loop = (): void => {
    if (!this.isRunning) return;

    const now = performance.now();
    this.deltaTime = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;

    // Cap delta time to prevent spiral of death
    if (this.deltaTime > 0.05) {
      this.deltaTime = 0.05;
    }

    this.update();
    this.render();

    // FPS calculation
    this.frameCount++;
    this.fpsUpdateTime += this.deltaTime;
    if (this.fpsUpdateTime >= 1) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.fpsUpdateTime = 0;
    }

    requestAnimationFrame(this.loop);
  };

  private update(): void {
    // Call custom update callbacks first
    for (const callback of this.updateCallbacks) {
      callback(this.deltaTime);
    }
    
    // Then update scene
    this.scene.update(this.deltaTime);
  }

  private render(): void {
    this.renderer.clear();
    
    // Draw all entities
    const entities = this.scene.getEntities();
    for (const entity of entities) {
      if (!entity.active) continue;
      
      const renderComponent = entity.getComponent('render');
      if (renderComponent) {
        (renderComponent as any).draw();
      }
    }
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  getFPS(): number {
    return this.fps;
  }
}
