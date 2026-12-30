import * as THREE from 'three';
import { WATER_LEVEL } from './Terrain';

/** Result of the carrier-beacon approach cue, shown on the HUD on final. */
export interface CarrierApproachCue {
  distanceNm: number; // nautical miles to carrier
  distanceFt: number; // feet to carrier
  headingDiffDeg: number; // abs diff between player heading & carrier heading (0..180)
  cue: 'ON_GLIDESLOPE' | 'TOO_LOW' | 'TOO_HIGH' | 'OFF_AXIS' | null;
  sinkRateFps: number; // positive = descending
  maxSinkRateFps: number;
}

/**
 * Procedural aircraft carrier floating on the lake.
 * Built from a handful of cheap meshes so it stays well inside the 60 FPS budget:
 * flat flight deck, starboard island / control tower, white centerline, yellow
 * landing box, deck lights, and a wake quad astern.
 */
export class Carrier {
  public readonly root = new THREE.Group();
  public readonly position = new THREE.Vector3();
  public readonly heading = new THREE.Vector3(0, 0, -1); // forward along the deck
  public readonly right = new THREE.Vector3(1, 0, 0); // starboard

  public readonly deckHalfLength = 200;
  public readonly deckHalfWidth = 50;
  public readonly deckTopY = WATER_LEVEL + 2;

  private readonly deckLights: { mesh: THREE.Mesh; baseOpacity: number }[] = [];
  private readonly tmpVec = new THREE.Vector3();

  // Beacon / glideslope tuning (forgiving Top Gun-style)
  private readonly beaconRangeNm = 10;
  private readonly glideSlopeDeg = 3;
  private readonly glideSlopeBandDeg = 4;
  private readonly headingAlignDeg = 35;
  public readonly maxSinkRateFps = 12;

  private lightTime = 0;
  private wakeTime = 0;

  constructor() {
    this.position.set(0, WATER_LEVEL, -2500);
    this.root.position.copy(this.position);

    this.buildHull();
    this.buildDeck();
    this.buildMarkings();
    this.buildIsland();
    this.buildDeckLights();
    this.buildWake();
  }

  private buildHull(): void {
    const hullGeo = new THREE.BoxGeometry(
      this.deckHalfWidth * 2 + 22,
      14,
      this.deckHalfLength * 2 + 44
    );
    const hullMat = new THREE.MeshStandardMaterial({ color: '#3d4a59', flatShading: true });
    const hull = new THREE.Mesh(hullGeo, hullMat);
    hull.position.set(0, WATER_LEVEL - 7, 0);
    hull.castShadow = false;
    hull.receiveShadow = false;
    this.root.add(hull);
  }

  private buildDeck(): void {
    const deckGeo = new THREE.BoxGeometry(
      this.deckHalfWidth * 2,
      4,
      this.deckHalfLength * 2
    );
    const deckMat = new THREE.MeshStandardMaterial({ color: '#c9c9c9', flatShading: true });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.set(0, this.deckTopY - 2, 0); // top at deckTopY
    deck.castShadow = false;
    deck.receiveShadow = false;
    this.root.add(deck);

    // Deck edge lip
    const lipGeo = new THREE.BoxGeometry(
      this.deckHalfWidth * 2 + 2,
      1,
      this.deckHalfLength * 2 + 2
    );
    const lipMat = new THREE.MeshStandardMaterial({ color: '#9aa5b1', flatShading: true });
    const lip = new THREE.Mesh(lipGeo, lipMat);
    lip.position.set(0, this.deckTopY - 2.5, 0);
    this.root.add(lip);
  }

  private buildMarkings(): void {
    // White centerline down the middle of the deck
    const lineGeo = new THREE.BoxGeometry(1.5, 0.45, this.deckHalfLength * 2);
    const lineMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const centerline = new THREE.Mesh(lineGeo, lineMat);
    centerline.position.set(0, this.deckTopY + 0.24, 0);
    this.root.add(centerline);

    // Dashed centerline breaks (simple gap effect via a few short segments)
    const dashGeo = new THREE.BoxGeometry(1.5, 0.45, 14);
    for (let z = -this.deckHalfLength + 20; z < this.deckHalfLength; z += 42) {
      const dash = new THREE.Mesh(dashGeo, lineMat);
      dash.position.set(0, this.deckTopY + 0.24, z);
      this.root.add(dash);
    }

    // Yellow landing box near the stern (aft third)
    const boxGeo = new THREE.BoxGeometry(34, 0.45, 56);
    const boxMat = new THREE.MeshBasicMaterial({ color: '#f7e55e' });
    const landingBox = new THREE.Mesh(boxGeo, boxMat);
    landingBox.position.set(0, this.deckTopY + 0.24, 150);
    this.root.add(landingBox);

    // Yellow "barricade" / arresting gear lines across deck near stern
    for (let z = 110; z <= 145; z += 12) {
      const wireGeo = new THREE.BoxGeometry(this.deckHalfWidth * 2 - 6, 0.3, 0.6);
      const wireMat = new THREE.MeshBasicMaterial({ color: '#e8c43c' });
      const wire = new THREE.Mesh(wireGeo, wireMat);
      wire.position.set(0, this.deckTopY + 0.26, z);
      this.root.add(wire);
    }
  }

  private buildIsland(): void {
    const island = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: '#8d99a6', flatShading: true });

    // Main tower block on starboard side, aft third
    const tower = new THREE.Mesh(new THREE.BoxGeometry(32, 26, 44), mat);
    tower.position.set(this.deckHalfWidth + 9, 13, 110);
    island.add(tower);

    // Bridge wing / radar box on top
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 26), mat);
    bridge.position.set(this.deckHalfWidth + 9, 28, 110);
    island.add(bridge);

    // Mast
    const mast = new THREE.Mesh(new THREE.BoxGeometry(2, 14, 2), mat);
    mast.position.set(this.deckHalfWidth + 9, 37, 110);
    island.add(mast);

    island.position.set(0, this.deckTopY - 2, 0);
    this.root.add(island);
  }

  private buildDeckLights(): void {
    const lightCount = 10;
    const spacing = (this.deckHalfLength * 2 - 40) / (lightCount - 1);
    const colors = ['#ffffff', '#f7e55e', '#ffffff'];

    for (const side of [-1, 1]) {
      for (let i = 0; i < lightCount; i++) {
        const z = -this.deckHalfLength + 20 + i * spacing;
        const geo = new THREE.BoxGeometry(1.4, 0.9, 2);
        const mat = new THREE.MeshBasicMaterial({
          color: colors[i % colors.length],
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(side * (this.deckHalfWidth + 1.2), this.deckTopY + 0.6, z);
        this.root.add(mesh);
        this.deckLights.push({ mesh, baseOpacity: 1 });
      }
    }
  }

  private buildWake(): void {
    // Translucent wake quad astern of the carrier (carrier faces -Z, so wake is +Z)
    const wakeGeo = new THREE.PlaneGeometry(70, 160);
    const wakeMat = new THREE.MeshBasicMaterial({
      color: '#e8eef5',
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    this.wakeMesh = new THREE.Mesh(wakeGeo, wakeMat);
    this.wakeMesh.rotation.x = -Math.PI / 2;
    this.wakeMesh.position.set(0, WATER_LEVEL + 0.45, this.deckHalfLength + 70);
    this.root.add(this.wakeMesh);
  }

  private wakeMesh!: THREE.Mesh;

  public update(dt: number): void {
    this.lightTime += dt;
    this.wakeTime += dt;

    // Pulse deck lights gently
    const pulse = 0.55 + 0.45 * Math.sin(this.lightTime * 4.0);
    for (const light of this.deckLights) {
      (light.mesh.material as THREE.MeshBasicMaterial).opacity = pulse;
    }

    // Gentle wake shimmer
    if (this.wakeMesh) {
      (this.wakeMesh.material as THREE.MeshBasicMaterial).opacity =
        0.22 + 0.1 * Math.sin(this.wakeTime * 2.5);
      this.wakeMesh.scale.set(1, 1 + 0.08 * Math.sin(this.wakeTime * 1.7), 1);
    }
  }

  /**
   * Approach beacon cue for the HUD. Returns null when outside beacon range.
   * `verticalSpeedMps` is positive when the player is descending (sinking).
   */
  public getApproachCue(
    playerPos: THREE.Vector3,
    playerFwd: THREE.Vector3,
    verticalSpeedMps: number,
    _gearDown: boolean
  ): CarrierApproachCue | null {
    this.tmpVec.copy(this.position).sub(playerPos);
    const distanceM = this.tmpVec.length();
    const distanceNm = distanceM / 1852;
    const distanceFt = distanceM * 3.28084;

    if (distanceNm > this.beaconRangeNm) return null;

    const headingDiffDeg =
      Math.abs(THREE.MathUtils.radToDeg(playerFwd.angleTo(this.heading)));

    const sinkRateFps = Math.max(0, verticalSpeedMps) * 3.28084;

    let cue: CarrierApproachCue['cue'] = null;

    // Only evaluate the glideslope once the player is out past the deck
    const horizontalDist = Math.hypot(
      playerPos.x - this.position.x,
      playerPos.z - this.position.z
    );
    if (horizontalDist > 100 && headingDiffDeg < this.headingAlignDeg) {
      const heightAboveDeck = playerPos.y - this.deckTopY;
      const glideAngleDeg =
        Math.abs(THREE.MathUtils.radToDeg(Math.atan2(heightAboveDeck, horizontalDist)));
      if (glideAngleDeg > this.glideSlopeDeg + this.glideSlopeBandDeg) {
        cue = 'TOO_HIGH';
      } else if (glideAngleDeg < this.glideSlopeDeg - this.glideSlopeBandDeg) {
        cue = 'TOO_LOW';
      } else {
        cue = 'ON_GLIDESLOPE';
      }
    } else if (headingDiffDeg >= this.headingAlignDeg) {
      cue = 'OFF_AXIS';
    }

    return {
      distanceNm,
      distanceFt,
      headingDiffDeg,
      cue,
      sinkRateFps,
      maxSinkRateFps: this.maxSinkRateFps,
    };
  }

  /**
   * True when a world position is over the flight deck (low enough to be a trap).
   */
  public isTrapZone(worldPos: THREE.Vector3): boolean {
    this.tmpVec.copy(worldPos).sub(this.position);
    const localX = this.tmpVec.dot(this.right);
    const localZ = this.tmpVec.dot(this.heading);
    const overDeck =
      Math.abs(localX) <= this.deckHalfWidth &&
      Math.abs(localZ) <= this.deckHalfLength;
    const lowEnough =
      worldPos.y >= this.deckTopY - 15 &&
      worldPos.y <= this.deckTopY + 110;
    return overDeck && lowEnough;
  }

  public dispose(): void {
    this.root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    });
  }
}
