/**
 * PBR material library. All materials are physically based (metalness/roughness)
 * and exposed as MeshStandardMaterial instances so they can be reused across
 * generated geometry with variation via color/roughness offsets.
 */
import * as THREE from 'three';

const PALETTE = {
  drywall: 0xd8d6d2,
  drywallDirty: 0xbdb9b1,
  concrete: 0x9a9690,
  concreteDirty: 0x7e7b75,
  plaster: 0xe8e6e0,
  brick: 0xa86d52,
  brickDirty: 0x8f5a44,
  woodLight: 0xc9b18e,
  woodDark: 0x8a5a3b,
  laminate: 0xf2efe7,
  carpet: 0x5a555d,
  carpetStained: 0x444048,
  tile: 0xf5f5f2,
  tileDirty: 0xd9d6cd,
  steel: 0x7f8488,
  steelRust: 0x8f6b4f,
  aluminum: 0xb9bcbf,
  glass: 0xffffff,
  plastic: 0x3a3a3f,
  rubber: 0x232326,
  leather: 0x4a2f24,
  fabric: 0x786f64,
  wallpaper: 0xead9c8,
  ceiling: 0xf2f1ee,
  blood: 0x3d0b0f,
  bloodDried: 0x2a0608,
};

export class MaterialLibrary {
  constructor() {
    this._cache = new Map();
    this._default = MaterialLibrary.create('default', {
      color: 0x888888, roughness: 0.8, metalness: 0.0,
    });
  }

  /**
   * Get a material by name and variant.
   * @param {string} name - The material name (e.g., 'drywall', 'concrete', 'steel')
   * @param {string} [variant='base'] - The variant name (e.g., 'base', 'dirty', 'dark', 'rust')
   * @returns {THREE.MeshStandardMaterial} The material instance
   */
  get(name, variant = 'base') {
    const key = `${name}:${variant}`;
    if (this._cache.has(key)) return this._cache.get(key);
    const mat = MaterialLibrary.build(name, variant);
    this._cache.set(key, mat);
    return mat;
  }

  /**
   * Get the default fallback material.
   * @returns {THREE.MeshStandardMaterial} The default material
   */
  get default() {
    return this._default;
  }

  /**
   * Create a new MeshStandardMaterial with the given options.
   * Exported as static for testability.
   * @param {string} name - The material name
   * @param {Object} opts - Material options
   * @param {number} [opts.color] - Hex color value
   * @param {number} [opts.roughness=0.7] - Roughness value (0-1)
   * @param {number} [opts.metalness=0.0] - Metalness value (0-1)
   * @param {number} [opts.opacity=1] - Opacity value (0-1)
   * @param {boolean} [opts.transparent=false] - Whether the material is transparent
   * @param {number} [opts.side=THREE.FrontSide] - Which side to render
   * @param {boolean} [opts.flatShading=false] - Whether to use flat shading
   * @returns {THREE.MeshStandardMaterial} The created material
   */
  static create(name, opts) {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(opts.color ?? 0x888888),
      roughness: opts.roughness ?? 0.7,
      metalness: opts.metalness ?? 0.0,
      opacity: opts.opacity ?? 1,
      transparent: opts.transparent ?? false,
      side: opts.side ?? THREE.FrontSide,
      flatShading: opts.flatShading ?? false,
    });
    m.name = name;
    return m;
  }

  /**
   * Build a material specification from the palette.
   * Exported as static for testability.
   * @param {string} name - The material name
   * @param {string} variant - The variant name
   * @returns {Object} The material specification object
   */
  static build(name, variant) {
    const base = PALETTE[name] ?? 0x888888;
    const variation = (() => {
      const h = Math.abs((name + variant).split('').reduce((a, c) => a + c.charCodeAt(0), 0));
      return ((h * 31) % 100) / 1000; // subtle deterministic color drift
    })();

    const tint = new THREE.Color(base);
    if (variation) {
      tint.offsetHSL(0, 0, (variation - 0.05) * 0.4);
    }

    const specs = {
      drywall: { color: tint, roughness: 0.92, metalness: 0 },
      'drywall:dirty': { color: tint, roughness: 0.97, metalness: 0 },
      concrete: { color: 0x93908b, roughness: 0.96, metalness: 0.02 },
      'concrete:dirty': { color: 0x76736e, roughness: 1.0, metalness: 0.02 },
      plaster: { color: 0xe4e2dc, roughness: 0.85, metalness: 0 },
      brick: { color: 0xa56a4f, roughness: 0.9, metalness: 0 },
      'brick:dirty': { color: 0x8c5842, roughness: 0.95, metalness: 0 },
      wood: { color: 0xbd9c77, roughness: 0.75, metalness: 0 },
      'wood:dark': { color: 0x7f5434, roughness: 0.8, metalness: 0 },
      laminate: { color: 0xeae7dc, roughness: 0.45, metalness: 0.02 },
      carpet: { color: 0x524d55, roughness: 1.0, metalness: 0 },
      'carpet:stained': { color: 0x3e3a42, roughness: 1.0, metalness: 0 },
      tile: { color: 0xf2f2ee, roughness: 0.2, metalness: 0 },
      'tile:dirty': { color: 0xd4d1c8, roughness: 0.35, metalness: 0 },
      steel: { color: 0x7c8185, roughness: 0.35, metalness: 0.85 },
      'steel:rust': { color: 0x8c6542, roughness: 0.7, metalness: 0.4 },
      aluminum: { color: 0xb4b8bb, roughness: 0.3, metalness: 0.82 },
      glass: { color: 0xffffff, roughness: 0.0, metalness: 0.0, transparent: true, opacity: 0.6 },
      plastic: { color: 0x38383e, roughness: 0.5, metalness: 0.1 },
      rubber: { color: 0x212124, roughness: 0.9, metalness: 0.05 },
      leather: { color: 0x482d22, roughness: 0.6, metalness: 0 },
      fabric: { color: 0x746c61, roughness: 0.95, metalness: 0 },
      wallpaper: { color: 0xe8d6c2, roughness: 0.8, metalness: 0 },
      ceiling: { color: 0xeeede8, roughness: 0.95, metalness: 0 },
      blood: { color: 0x3d0b0f, roughness: 0.5, metalness: 0 },
      'blood:dried': { color: 0x2a0608, roughness: 0.8, metalness: 0 },
    };

    const spec = specs[`${name}:${variant}`] ?? specs[name] ?? { color: tint, roughness: 0.7, metalness: 0 };
    return MaterialLibrary.create(`${name}:${variant}`, spec);
  }
}
