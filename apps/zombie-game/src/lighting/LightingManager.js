/**
 * Lighting management: practical lights (ceiling fixtures), flicker for
 * damaged/abandoned buildings, emergency (red) lighting, time-of-day tint
 * on daylight, flashlight support.
 */
import * as THREE from 'three';

export class LightingManager {
  constructor(engine, world) {
    this.engine = engine;
    this.world = world;
    this.practicals = []; // {light, flicker, baseIntensity}
    this.emergency = []; // {light, baseIntensity}
    this.daylight = null; // DirectionalLight
    this.ambient = null;
    this.timeOfDay = 0.5; // 0..1 (night <-> day), tweaks dir light
    this.powerOn = true;
  }

  addPractical(light, flicker = false) {
    light.userData.genLight = true;
    light.userData.practical = true;
    this.practicals.push({
      light,
      flicker,
      baseIntensity: light.intensity,
      _offset: Math.random() * 100,
    });
  }

  addEmergency(light) {
    light.color.set(0xff2211);
    light.intensity = 0;
    light.userData.genLight = true;
    light.userData.emergency = true;
    this.emergency.push({ light, baseIntensity: 6 });
  }

  setDaylight(dirLight) {
    this.daylight = dirLight;
  }

  setPower(on) {
    this.powerOn = on;
  }

  setEmergency(on) {
    this.emergency.forEach((e) => {
      e.light.intensity = on ? e.baseIntensity : 0;
    });
  }

  update(dt) {
    // Practical flicker for damaged fixtures
    for (const p of this.practicals) {
      if (!this.powerOn) {
        p.light.intensity = 0;
        continue;
      }
      let target = p.baseIntensity;
      if (p.flicker) {
        const t = this.engine.time + p._offset;
        const flick = Math.sin(t * 23) * Math.sin(t * 77);
        target *= flick > 0.85 ? 0.35 : 1;
        if (this.engine.time - (p._lastFlicker || 0) > 0.05) {
          if (Math.random() < 0.02) target *= 0; // momentary outage
          p._lastFlicker = this.engine.time;
        }
      }
      p.light.intensity = THREE.MathUtils.lerp(p.light.intensity, target, dt * 6);
    }

    // Emergency pulse
    for (const e of this.emergency) {
      const pulse = 0.5 + 0.5 * Math.sin(this.engine.time * 4);
      e.light.intensity = THREE.MathUtils.lerp(e.light.intensity, pulse * e.baseIntensity, dt * 4);
    }

    // Daylight tint by time of day (very subtle overcast default)
    if (this.daylight) {
      const t = this.timeOfDay;
      const cool = new THREE.Color(0xb3d4fc);
      const warm = new THREE.Color(0xffd99b);
      const mix = new THREE.Color().lerpColors(cool, warm, t);
      this.daylight.color.copy(mix);
      this.daylight.intensity = THREE.MathUtils.lerp(0.4, 0.9, t);
    }
  }
}
