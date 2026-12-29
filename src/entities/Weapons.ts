import * as THREE from 'three';

export interface ProjectileEntity {
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  fromPlayer: boolean;
  damage: number;
}

export interface MissileEntity {
  mesh: THREE.Group;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  direction: THREE.Vector3;
  target: { position: THREE.Vector3; velocity: THREE.Vector3; alive: boolean } | null;
  life: number;
  maxLife: number;
  fromPlayer: boolean;
  speed: number;
  turnRate: number;
  flareDistracted: boolean;
}

export interface FlareEntity {
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
}

export interface ParticleEntity {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
}

export interface ShockwaveEntity {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

export const BULLET_SPEED = 780;

/**
 * High-FPS Phase 3 combat VFX & weapons manager:
 * - Rapid glowing autocannon tracers + hit sparks
 * - Homing missiles with fading white smoke contrails
 * - 4 bright white/orange burning decoy flares per launch
 * - Multi-layered fireball + expanding shockwave ring explosions on kills
 */
export class WeaponManager {
  private readonly scene: THREE.Scene;
  public readonly bullets: ProjectileEntity[] = [];
  public readonly missiles: MissileEntity[] = [];
  public readonly flares: FlareEntity[] = [];
  private readonly particles: ParticleEntity[] = [];
  private readonly shockwaves: ShockwaveEntity[] = [];

  private readonly bulletGeo = new THREE.CylinderGeometry(0.14, 0.14, 9.5, 5);
  private readonly playerBulletMat = new THREE.MeshBasicMaterial({ color: '#ffe57a' });
  private readonly enemyBulletMat = new THREE.MeshBasicMaterial({ color: '#ff5d42' });
  private readonly flareGeo = new THREE.SphereGeometry(0.62, 6, 6);
  private readonly particleGeo = new THREE.IcosahedronGeometry(1, 0);
  private readonly smokeGeo = new THREE.IcosahedronGeometry(0.68, 0);
  private readonly shockwaveGeo = new THREE.RingGeometry(0.82, 1.0, 28);
  private readonly missileBodyGeo = new THREE.CylinderGeometry(0.18, 0.2, 3.2, 6);
  private readonly missileBodyMat = new THREE.MeshStandardMaterial({ color: '#e6edf5', metalness: 0.4, roughness: 0.35 });
  private readonly missileFlameGeo = new THREE.ConeGeometry(0.24, 2.3, 6);
  private readonly missileFlameMat = new THREE.MeshBasicMaterial({
    color: '#ff9436',
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  private readonly tmpVec = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private readonly upAxis = new THREE.Vector3(0, 1, 0);
  private smokeTimer = 0;

  private readonly maxBullets = 120;
  private readonly maxFlares = 32;
  private readonly maxParticles = 160;
  private readonly maxShockwaves = 12;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.bulletGeo.rotateX(Math.PI / 2);
    this.missileBodyGeo.rotateX(Math.PI / 2);
    this.missileFlameGeo.rotateX(Math.PI / 2);
    this.missileFlameGeo.translate(0, 0, 2.5);
  }

  public spawnBullet(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    shooterVelocity: THREE.Vector3,
    fromPlayer: boolean
  ): void {
    if (this.bullets.length >= this.maxBullets) {
      const oldest = this.bullets.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }
    const mesh = new THREE.Mesh(
      this.bulletGeo,
      fromPlayer ? this.playerBulletMat : this.enemyBulletMat
    );
    mesh.position.copy(origin);

    const vel = direction.clone().normalize().multiplyScalar(BULLET_SPEED).addScaledVector(shooterVelocity, 0.35);
    this.tmpVec.copy(origin).add(vel);
    mesh.lookAt(this.tmpVec);
    this.scene.add(mesh);

    this.bullets.push({
      mesh,
      position: mesh.position,
      velocity: vel,
      life: 0,
      maxLife: 2.1,
      fromPlayer,
      damage: fromPlayer ? 24 : 7,
    });
  }

  public spawnMissile(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    shooterSpeed: number,
    target: { position: THREE.Vector3; velocity: THREE.Vector3; alive: boolean } | null,
    fromPlayer: boolean
  ): void {
    const group = new THREE.Group();
    const body = new THREE.Mesh(this.missileBodyGeo, this.missileBodyMat);
    const flame = new THREE.Mesh(this.missileFlameGeo, this.missileFlameMat);
    group.add(body);
    group.add(flame);
    group.position.copy(origin);

    const dir = direction.clone().normalize();
    group.lookAt(origin.clone().add(dir));
    this.scene.add(group);

    this.missiles.push({
      mesh: group,
      position: group.position,
      velocity: dir.clone().multiplyScalar(shooterSpeed + 180),
      direction: dir,
      target,
      life: 0,
      maxLife: fromPlayer ? 7.6 : 6.4,
      fromPlayer,
      speed: fromPlayer ? Math.max(shooterSpeed + 350, 635) : Math.max(shooterSpeed + 220, 455),
      turnRate: fromPlayer ? 2.75 : 1.4,
      flareDistracted: false,
    });
  }

  /**
   * Launches 4 bright white/orange burning decoy flares with smoke trails.
   * Player flares decoy nearby enemy missiles; enemy flares have a chance to decoy player missiles.
   */
  public spawnFlares(
    origin: THREE.Vector3,
    right: THREE.Vector3,
    forward: THREE.Vector3,
    shooterVelocity: THREE.Vector3,
    fromPlayer: boolean
  ): void {
    const pattern = [
      { side: -1, spread: 18, drop: 12, color: '#fff9e0' },
      { side: 1, spread: 18, drop: 12, color: '#fff9e0' },
      { side: -1, spread: 34, drop: 20, color: '#ffae42' },
      { side: 1, spread: 34, drop: 20, color: '#ffae42' },
    ];

    for (const p of pattern) {
      const mat = new THREE.MeshBasicMaterial({
        color: p.color,
        transparent: true,
        opacity: 0.98,
      });
      const mesh = new THREE.Mesh(this.flareGeo, mat);
      mesh.position
        .copy(origin)
        .addScaledVector(right, p.side * 1.6)
        .addScaledVector(forward, -3.0);
      this.scene.add(mesh);

      if (this.flares.length >= this.maxFlares) {
        const oldest = this.flares.shift();
        if (oldest) {
          this.scene.remove(oldest.mesh);
          (oldest.mesh.material as THREE.Material).dispose();
        }
      }
      const vel = shooterVelocity
        .clone()
        .multiplyScalar(0.42)
        .addScaledVector(right, p.side * (p.spread + Math.random() * 10))
        .add(new THREE.Vector3(0, -(p.drop + Math.random() * 6), 0));

      this.flares.push({
        mesh,
        position: mesh.position,
        velocity: vel,
        life: 0,
        maxLife: 2.9,
      });
    }

    // Decoy logic
    for (const m of this.missiles) {
      if (fromPlayer && !m.fromPlayer && m.position.distanceTo(origin) < 1200) {
        m.flareDistracted = true;
      } else if (!fromPlayer && m.fromPlayer && m.position.distanceTo(origin) < 760) {
        // Enemy flares give exciting cat-and-mouse evade moments without making missiles feel useless
        if (Math.random() < 0.45) {
          m.flareDistracted = true;
        }
      }
    }
  }

  /**
   * Multi-layered fireball + expanding shockwave ring explosion on kills.
   */
  public spawnExplosion(position: THREE.Vector3, scale = 1.0): void {
    // 1. Bright core flash sphere
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#fff9d6',
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const core = new THREE.Mesh(this.particleGeo, coreMat);
    core.position.copy(position);
    this.scene.add(core);
    this.particles.push({
      mesh: core,
      velocity: new THREE.Vector3(),
      life: 0,
      maxLife: 0.34,
      startScale: 2.4 * scale,
      endScale: 13.5 * scale,
    });

    // 2. Layered fireball & billowing dark smoke particles
    const count = Math.round(18 * scale);
    const colors = ['#fff4c4', '#ff9d3b', '#ff4720', '#2e343d'];
    for (let i = 0; i < count; i++) {
      const isSmoke = i >= count * 0.62;
      const mat = new THREE.MeshBasicMaterial({
        color: isSmoke ? colors[3] : colors[i % 3],
        transparent: true,
        opacity: isSmoke ? 0.72 : 0.96,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(position);
      this.scene.add(mesh);

      const speed = (28 + Math.random() * 105) * scale;
      const vel = new THREE.Vector3(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1
      )
        .normalize()
        .multiplyScalar(speed);

      if (this.particles.length >= this.maxParticles) {
        const oldest = this.particles.shift();
        if (oldest) {
          this.scene.remove(oldest.mesh);
          (oldest.mesh.material as THREE.Material).dispose();
        }
      }
      this.particles.push({
        mesh,
        velocity: vel,
        life: 0,
        maxLife: (isSmoke ? 1.4 : 0.78) + Math.random() * 0.45,
        startScale: (isSmoke ? 2.4 : 1.6) * scale,
        endScale: (isSmoke ? 8.8 : 0.25) * scale,
      });
    }

    // 3. Expanding shockwave ring (dual orthogonal rings for dramatic 3D visibility)
    for (let r = 0; r < 2; r++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: r === 0 ? '#ffe5a3' : '#ff8c42',
        transparent: true,
        opacity: r === 0 ? 0.85 : 0.62,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(this.shockwaveGeo, ringMat);
      ring.position.copy(position);
      if (r === 0) {
        ring.rotation.set(Math.PI / 2, 0, Math.random() * Math.PI);
      } else {
        ring.rotation.set(0.35, Math.random() * Math.PI, 0.2);
      }
      this.scene.add(ring);
      if (this.shockwaves.length >= this.maxShockwaves) {
        const oldest = this.shockwaves.shift();
        if (oldest) {
          this.scene.remove(oldest.mesh);
          (oldest.mesh.material as THREE.Material).dispose();
        }
      }
      this.shockwaves.push({
        mesh: ring,
        life: 0,
        maxLife: r === 0 ? 0.58 : 0.72,
        maxScale: (r === 0 ? 36 : 26) * scale,
      });
    }
  }

  public spawnHitSpark(position: THREE.Vector3): void {
    for (let i = 0; i < 5; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i === 0 ? '#ffffff' : '#ffb83b',
        transparent: true,
        opacity: 0.96,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(position);
      this.scene.add(mesh);
      const vel = new THREE.Vector3(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1
      )
        .normalize()
        .multiplyScalar(36 + Math.random() * 52);
      this.particles.push({
        mesh,
        velocity: vel,
        life: 0,
        maxLife: 0.28 + Math.random() * 0.14,
        startScale: 1.15,
        endScale: 0.12,
      });
    }
  }

  public update(dt: number): void {
    this.smokeTimer += dt;
    const emitSmoke = this.smokeTimer >= 0.032;
    if (emitSmoke) this.smokeTimer = 0;

    // Bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.life += dt;
      b.position.addScaledVector(b.velocity, dt);
      if (b.life >= b.maxLife || b.position.y < 0) {
        this.scene.remove(b.mesh);
        this.bullets.splice(i, 1);
      }
    }

    // Missiles + crisp fading white contrails
    for (let i = this.missiles.length - 1; i >= 0; i--) {
      const m = this.missiles[i];
      m.life += dt;

      if (m.target && m.target.alive && !m.flareDistracted) {
        this.tmpVec.copy(m.target.position).sub(m.position);
        const dist = this.tmpVec.length();
        const tGo = Math.min(dist / Math.max(m.speed, 1), 1.4);
        this.tmpVec2.copy(m.target.position).addScaledVector(m.target.velocity, tGo * 0.65).sub(m.position).normalize();
        m.direction.lerp(this.tmpVec2, Math.min(1, dt * m.turnRate * 1.45)).normalize();
      } else if (m.flareDistracted) {
        m.direction.y -= dt * 0.38;
        m.direction.normalize();
      }

      m.velocity.copy(m.direction).multiplyScalar(m.speed);
      m.position.addScaledVector(m.velocity, dt);
      m.mesh.lookAt(this.tmpVec.copy(m.position).add(m.direction));

      if (emitSmoke && this.particles.length < this.maxParticles) {
        const sMat = new THREE.MeshBasicMaterial({
          color: m.fromPlayer ? '#f0f7ff' : '#ffe2d6',
          transparent: true,
          opacity: 0.62,
        });
        const puff = new THREE.Mesh(this.smokeGeo, sMat);
        puff.position.copy(m.position).addScaledVector(m.direction, -2.5);
        this.scene.add(puff);
        this.particles.push({
          mesh: puff,
          velocity: this.upAxis.clone().multiplyScalar(1.8),
          life: 0,
          maxLife: 0.92,
          startScale: 0.85,
          endScale: 3.4,
        });
      }

      if (m.life >= m.maxLife || m.position.y < 2) {
        this.scene.remove(m.mesh);
        this.missiles.splice(i, 1);
      }
    }

    // Flares + dense bright smoke trail
    for (let i = this.flares.length - 1; i >= 0; i--) {
      const f = this.flares[i];
      f.life += dt;
      f.velocity.y -= 10.5 * dt;
      f.velocity.multiplyScalar(Math.pow(0.84, dt));
      f.position.addScaledVector(f.velocity, dt);
      const ratio = 1 - f.life / f.maxLife;
      f.mesh.scale.setScalar(0.85 + ratio * 0.75);
      (f.mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(1, ratio * 1.4);

      if (emitSmoke && this.particles.length < this.maxParticles) {
        const sMat = new THREE.MeshBasicMaterial({
          color: '#fff6e0',
          transparent: true,
          opacity: 0.58 * ratio,
        });
        const puff = new THREE.Mesh(this.smokeGeo, sMat);
        puff.position.copy(f.position);
        this.scene.add(puff);
        this.particles.push({
          mesh: puff,
          velocity: new THREE.Vector3(0, 3.2, 0),
          life: 0,
          maxLife: 0.72,
          startScale: 0.7,
          endScale: 2.9,
        });
      }

      if (f.life >= f.maxLife || f.position.y < 2) {
        this.scene.remove(f.mesh);
        (f.mesh.material as THREE.Material).dispose();
        this.flares.splice(i, 1);
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      const t = Math.min(1, p.life / p.maxLife);
      p.mesh.position.addScaledVector(p.velocity, dt);
      p.velocity.multiplyScalar(Math.pow(0.4, dt));
      const scale = p.startScale + (p.endScale - p.startScale) * t;
      p.mesh.scale.setScalar(scale);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.85;

      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
      }
    }

    // Expanding shockwave rings
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.life += dt;
      const t = Math.min(1, s.life / s.maxLife);
      const eased = 1 - Math.pow(1 - t, 3);
      s.mesh.scale.setScalar(1 + eased * s.maxScale);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.85;

      if (s.life >= s.maxLife) {
        this.scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        this.shockwaves.splice(i, 1);
      }
    }
  }

  public clear(): void {
    for (const b of this.bullets) this.scene.remove(b.mesh);
    for (const m of this.missiles) this.scene.remove(m.mesh);
    for (const f of this.flares) {
      this.scene.remove(f.mesh);
      (f.mesh.material as THREE.Material).dispose();
    }
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    for (const s of this.shockwaves) {
      this.scene.remove(s.mesh);
      (s.mesh.material as THREE.Material).dispose();
    }
    this.bullets.length = 0;
    this.missiles.length = 0;
    this.flares.length = 0;
    this.particles.length = 0;
    this.shockwaves.length = 0;
  }
}
