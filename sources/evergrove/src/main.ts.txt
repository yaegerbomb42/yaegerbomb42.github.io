import * as THREE from 'three';
import { WorldGenerator } from './world/WorldGenerator';
import { Inventory } from './player/Inventory';

// EVERGROVE Phase 1 Vertical Slice Bootstrapper
class Game {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private worldGen: WorldGenerator;
  private inventory: Inventory;

  // Player physics state (§3)
  private playerPos = new THREE.Vector3(0, 54, 0);
  private playerVelocity = new THREE.Vector3();
  private keys: Record<string, boolean> = {};
  private isFirstPerson: boolean = false;
  private cameraDistance: number = 4.0;
  private cameraPitch: number = 0.2;
  private cameraYaw: number = 0.0;

  constructor() {
    this.worldGen = new WorldGenerator(42);
    this.inventory = new Inventory();
    this.inventory.loadStarterSatchel();

    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xd6e8d2);
    this.scene.fog = new THREE.FogExp2(0xd6e8d2, 0.015);

    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;

    this.setupLighting();
    this.generateStarterClearing();
    this.bindEvents();
    this.animate();
  }

  private setupLighting(): void {
    // 15:00 Golden Hour Warm Light (§1.2)
    const ambientLight = new THREE.HemisphereLight(0xfff0c0, 0x4f805d, 0.8);
    this.scene.add(ambientLight);

    const sun = new THREE.DirectionalLight(0xffd59a, 1.4);
    sun.position.set(40, 30, -30);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    this.scene.add(sun);
  }

  private generateStarterClearing(): void {
    // 1. Terrain Mesh (Sunflower Meadows)
    const geo = new THREE.PlaneGeometry(160, 160, 64, 64);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      pos.setY(i, this.worldGen.getHeight(vx, vz));
    }
    geo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x8db63c, // Sunflower Meadows foliage tint §11
      roughness: 0.85,
      metalness: 0.05,
      flatShading: true
    });
    const terrain = new THREE.Mesh(geo, terrainMat);
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // 2. Hearth Circle standing stones (Spawn contract §1.1)
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6e756c, roughness: 0.9, flatShading: true });
    const stoneCount = 7;
    const circleRadius = 5.0;

    for (let i = 0; i < stoneCount; i++) {
      const angle = (i / stoneCount) * Math.PI * 2;
      const sx = Math.cos(angle) * circleRadius;
      const sz = Math.sin(angle) * circleRadius;
      const sy = this.worldGen.getHeight(sx, sz);

      const stoneGeo = new THREE.BoxGeometry(0.8, 2.2, 0.6);
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      stone.position.set(sx, sy + 1.1, sz);
      stone.rotation.y = angle + 0.3;
      stone.castShadow = true;
      stone.receiveShadow = true;
      this.scene.add(stone);
    }

    // 3. Central Dormant Hearthstone
    const hearthGeo = new THREE.CylinderGeometry(0.9, 1.2, 0.5, 8);
    const hearthMat = new THREE.MeshStandardMaterial({ color: 0x3d423c, roughness: 0.7 });
    const hearth = new THREE.Mesh(hearthGeo, hearthMat);
    hearth.position.set(0, this.worldGen.getHeight(0, 0) + 0.25, 0);
    hearth.receiveShadow = true;
    this.scene.add(hearth);

    // 4. Lone Oak 25m away (First beat §1.2)
    this.spawnOakTree(16, -18);
    this.spawnOakTree(-22, 14);
    this.spawnOakTree(28, 20);
  }

  private spawnOakTree(x: number, z: number): void {
    const y = this.worldGen.getHeight(x, z);
    const group = new THREE.Group();

    // Trunk
    const trunkGeo = new THREE.CylinderGeometry(0.5, 0.8, 4.5, 7);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a3e28, roughness: 0.9 });
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 2.25;
    trunk.castShadow = true;
    group.add(trunk);

    // Foliage (Low-poly faceted crowns §14.4)
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x2e6f3e, roughness: 0.8, flatShading: true });
    const crownA = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6), crownMat);
    crownA.position.y = 5.2;
    crownA.castShadow = true;
    group.add(crownA);

    const crownB = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8), crownMat);
    crownB.position.set(0.8, 6.4, -0.6);
    crownB.castShadow = true;
    group.add(crownB);

    group.position.set(x, y, z);
    this.scene.add(group);
  }

  private bindEvents(): void {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'KeyV') {
        this.isFirstPerson = !this.isFirstPerson;
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Pointer lock for immersive look
    const canvas = document.getElementById('game-canvas')!;
    canvas.addEventListener('click', () => {
      canvas.requestPointerLock();
    });

    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas) {
        this.cameraYaw -= e.movementX * 0.0025;
        this.cameraPitch = Math.max(-1.0, Math.min(1.2, this.cameraPitch - e.movementY * 0.0025));
      }
    });
  }

  private updatePlayer(delta: number): void {
    // Movement values from §3 (Walk: 3.5m/s, Sprint: 6.5m/s)
    const isSprint = this.keys['ShiftLeft'] || this.keys['ShiftRight'];
    const speed = isSprint ? 6.5 : 3.5;

    const moveX = (this.keys['KeyD'] ? 1 : 0) - (this.keys['KeyA'] ? 1 : 0);
    const moveZ = (this.keys['KeyS'] ? 1 : 0) - (this.keys['KeyW'] ? 1 : 0);

    if (moveX !== 0 || moveZ !== 0) {
      const dir = new THREE.Vector3(moveX, 0, moveZ).normalize();
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraYaw);
      this.playerPos.addScaledVector(dir, speed * delta);
    }

    // Keep grounded on heightfield
    const targetY = this.worldGen.getHeight(this.playerPos.x, this.playerPos.z) + 1.8;
    this.playerPos.y = targetY;

    // Update Camera (§3)
    if (this.isFirstPerson) {
      this.camera.position.copy(this.playerPos);
      const lookDir = new THREE.Vector3(
        -Math.sin(this.cameraYaw) * Math.cos(this.cameraPitch),
        Math.sin(this.cameraPitch),
        -Math.cos(this.cameraYaw) * Math.cos(this.cameraPitch)
      );
      this.camera.lookAt(this.playerPos.clone().add(lookDir));
    } else {
      const camOffset = new THREE.Vector3(
        Math.sin(this.cameraYaw) * Math.cos(this.cameraPitch),
        Math.sin(this.cameraPitch),
        Math.cos(this.cameraYaw) * Math.cos(this.cameraPitch)
      ).multiplyScalar(this.cameraDistance);

      this.camera.position.copy(this.playerPos).add(camOffset);
      this.camera.lookAt(this.playerPos.clone().add(new THREE.Vector3(0, 0.4, 0)));
    }
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    this.updatePlayer(0.016);
    this.renderer.render(this.scene, this.camera);
  };
}

new Game();
