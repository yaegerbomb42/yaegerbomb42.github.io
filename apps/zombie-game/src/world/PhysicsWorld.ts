/**
 * Thin wrapper around cannon-es. Fixed-step simulation, ray queries,
 * and body management for the generated world.
 */
import * as CANNON from 'cannon-es';

export interface RaycastResult {
    body: CANNON.Body | null;
    distance: number;
    point: CANNON.Vec3 | null;
    normal: CANNON.Vec3 | null;
  }

export class PhysicsWorld {
  public world: CANNON.World;
  public bodies: CANNON.Body[];
  private _fixedDt: number;
  private _accumulator: number;

  constructor() {
        this.world = new CANNON.World({
          gravity: new CANNON.Vec3(0, -28, 0), // slightly strong for snappy movement
          broadphase: new CANNON.NaiveBroadphase(),
          solver: new CANNON.GSSolver(),
        });
        this.world.defaultContactMaterial.friction = 0.4;
        this.world.defaultContactMaterial.restitution = 0.05;
        (this.world.solver as CANNON.GSSolver).iterations = 10;
        this.bodies = [];
        this._fixedDt = 1 / 60;
        this._accumulator = 0;
      }

  addBody(body: CANNON.Body): void {
    this.world.addBody(body);
    this.bodies.push(body);
  }

  removeBody(body: CANNON.Body): void {
    this.world.removeBody(body);
    const i = this.bodies.indexOf(body);
    if (i >= 0) this.bodies.splice(i, 1);
  }

  // Raycast from origin toward direction; returns first hit or null.
  raycast(
    origin: CANNON.Vec3,
    direction: CANNON.Vec3,
    maxDistance = 10,
    skipBody: CANNON.Body | null = null
  ): RaycastResult | null {
    const result = new CANNON.RaycastResult();
    const rayFrom = new CANNON.Vec3(origin.x, origin.y, origin.z);
    const rayTo = new CANNON.Vec3(
      origin.x + direction.x * maxDistance,
      origin.y + direction.y * maxDistance,
      origin.z + direction.z * maxDistance
    );
    this.world.raycastClosest(rayFrom, rayTo, {
      collisionFilterMask: -1,
      collisionFilterGroup: -1,
      skipBackfaces: true,
    }, result);
    if (!result.hasHit) return null;
    if (skipBody && result.body === skipBody) return null;
    return {
      body: result.body,
      distance: result.distance,
      point: result.hitPointWorld ? result.hitPointWorld.clone() : null,
      normal: result.hitNormalWorld ? result.hitNormalWorld.clone() : null,
    };
  }

  // Closest hit with point/normal (cannon-es World.raycastClosest).
  raycastClosest(
    origin: CANNON.Vec3,
    direction: CANNON.Vec3,
    maxDistance = 10,
    skipBody: CANNON.Body | null = null
  ): RaycastResult | null {
    return this.raycast(origin, direction, maxDistance, skipBody);
  }

  step(dt: number, maxSubSteps = 3): void {
    this._accumulator += dt;
    while (this._accumulator >= this._fixedDt) {
      this.world.step(this._fixedDt);
      this._accumulator -= this._fixedDt;
    }
  }

  dispose(): void {
    while (this.bodies.length) this.removeBody(this.bodies[0]);
  }
}