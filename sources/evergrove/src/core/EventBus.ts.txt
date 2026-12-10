// EventBus: decoupled message bus for all EVERGROVE subsystems (§15)
export type EventCallback<T = any> = (payload: T) => void;

export class EventBus {
  private static listeners: Map<string, Set<EventCallback>> = new Map();

  public static on<T = any>(event: string, callback: EventCallback<T>): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  public static off<T = any>(event: string, callback: EventCallback<T>): void {
    const subs = this.listeners.get(event);
    if (subs) {
      subs.delete(callback);
    }
  }

  public static emit<T = any>(event: string, payload: T): void {
    const subs = this.listeners.get(event);
    if (subs) {
      for (const cb of subs) {
        cb(payload);
      }
    }
  }

  public static clear(): void {
    this.listeners.clear();
  }
}
