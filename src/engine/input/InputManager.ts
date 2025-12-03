import { Vector2 } from '../core/Vector2';

export type KeyCode = string;

export class InputManager {
  private keysPressed: Set<KeyCode> = new Set();
  private mousePos: Vector2 = new Vector2();
  private mousePressed: boolean = false;
  private mouseClickCallbacks: ((pos: Vector2) => void)[] = [];
  private keyPressCallbacks: Map<KeyCode, (() => void)[]> = new Map();

  constructor(canvas: HTMLCanvasElement) {
    this.setupKeyboardListeners();
    this.setupMouseListeners(canvas);
  }

  private setupKeyboardListeners(): void {
    window.addEventListener('keydown', (e) => {
      this.keysPressed.add(e.code);
      const callbacks = this.keyPressCallbacks.get(e.code);
      if (callbacks) {
        callbacks.forEach(cb => cb());
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysPressed.delete(e.code);
    });
  }

  private setupMouseListeners(canvas: HTMLCanvasElement): void {
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mousePos.x = e.clientX - rect.left;
      this.mousePos.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mousedown', () => {
      this.mousePressed = true;
    });

    canvas.addEventListener('mouseup', () => {
      this.mousePressed = false;
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickPos = new Vector2(e.clientX - rect.left, e.clientY - rect.top);
      this.mouseClickCallbacks.forEach(cb => cb(clickPos));
    });
  }

  isKeyPressed(key: KeyCode): boolean {
    return this.keysPressed.has(key);
  }

  getMousePosition(): Vector2 {
    return this.mousePos.clone();
  }

  isMousePressed(): boolean {
    return this.mousePressed;
  }

  onMouseClick(callback: (pos: Vector2) => void): void {
    this.mouseClickCallbacks.push(callback);
  }

  onKeyPress(key: KeyCode, callback: () => void): void {
    if (!this.keyPressCallbacks.has(key)) {
      this.keyPressCallbacks.set(key, []);
    }
    this.keyPressCallbacks.get(key)!.push(callback);
  }
}
