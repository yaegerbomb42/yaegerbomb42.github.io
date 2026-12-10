// EVERGROVE §5: Water Systems, Downhill River Splines, and Floating Log Drives
export interface RiverPoint {
  x: number;
  y: number; // Downhill elevation
  z: number;
  width: number;
  flowVelocity: number; // 0.5 to 2.0 m/s
  flowDirection: { x: number; z: number };
}

export interface FloatingLog {
  id: string;
  itemId: string; // 'log_oak' or 'plank'
  x: number;
  y: number;
  z: number;
  rotation: number;
}

export class WaterSystem {
  public static readonly SEA_LEVEL = 48.0; // Fixed sea level §5
  public static readonly MAX_FLOATING_OBJECTS = 20; // §5 float cap

  private riverSpline: RiverPoint[] = [];
  public floatingObjects: FloatingLog[] = [];

  constructor() {
    this.generateRiverSpline();
  }

  // Generates river flowing from elevation 80m down to sea level 48m
  private generateRiverSpline(): void {
    const pointsCount = 40;
    for (let i = 0; i < pointsCount; i++) {
      const t = i / (pointsCount - 1);
      const x = Math.sin(t * Math.PI * 2) * 45.0 + 120.0;
      const z = -200.0 + t * 400.0;
      const y = 80.0 - t * (80.0 - WaterSystem.SEA_LEVEL);
      
      const nextX = Math.sin((t + 0.02) * Math.PI * 2) * 45.0 + 120.0;
      const nextZ = -200.0 + (t + 0.02) * 400.0;
      const dx = nextX - x;
      const dz = nextZ - z;
      const len = Math.hypot(dx, dz) || 1;

      this.riverSpline.push({
        x,
        y,
        z,
        width: 6.0 + t * 4.0, // Widens towards delta
        flowVelocity: 1.2,    // 1.2 m/s comfortable drift
        flowDirection: { x: dx / len, z: dz / len }
      });
    }
  }

  // Spawns a floating log upon felling near river (§5)
  public spawnFloatingLog(itemId: string, x: number, y: number, z: number): boolean {
    if (this.floatingObjects.length >= WaterSystem.MAX_FLOATING_OBJECTS) {
      return false; // Respect float cap
    }

    this.floatingObjects.push({
      id: `log_${Date.now()}_${Math.random()}`,
      itemId,
      x,
      y,
      z,
      rotation: Math.random() * Math.PI
    });
    return true;
  }

  // Simulates drift physics down the flow field
  public update(deltaSeconds: number): void {
    for (const log of this.floatingObjects) {
      // Find nearest river point
      let nearestDist = Infinity;
      let nearestPoint: RiverPoint | null = null;

      for (const pt of this.riverSpline) {
        const d = Math.hypot(log.x - pt.x, log.z - pt.z);
        if (d < nearestDist) {
          nearestDist = d;
          nearestPoint = pt;
        }
      }

      if (nearestPoint && nearestDist < nearestPoint.width) {
        // Log is inside water: drift with flow vector
        log.x += nearestPoint.flowDirection.x * nearestPoint.flowVelocity * deltaSeconds;
        log.z += nearestPoint.flowDirection.z * nearestPoint.flowVelocity * deltaSeconds;
        log.y = Math.max(nearestPoint.y, WaterSystem.SEA_LEVEL);
        log.rotation += 0.2 * deltaSeconds;
      }
    }

    // Prune logs that drifted into the ocean
    this.floatingObjects = this.floatingObjects.filter(obj => obj.y > WaterSystem.SEA_LEVEL || obj.z < 250);
  }
}
