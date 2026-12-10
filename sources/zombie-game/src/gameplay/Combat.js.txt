/**
 * Combat damage application. Damageable entities implement
 * takeDamage(amount, source, hitPoint, hitNormal). Spawns blood decals.
 */
import * as THREE from 'three';

export function applyDamage(target, amount, source, hitPoint, hitNormal, decals) {
  if (!target || !target.takeDamage) return false;
  target.takeDamage(amount, source, hitPoint, hitNormal);
  if (decals && hitPoint) {
    const scale = amount > 40 ? 0.8 : amount > 20 ? 0.55 : 0.35;
    decals.project(hitPoint, hitNormal, 'blood', scale);
  }
  return true;
}

export const DAMAGE_SOURCE = { PLAYER_MELEE: 'melee', PLAYER_GUN: 'gun', ZOMBIE: 'zombie', BLEED: 'bleed', FALL: 'fall' };
