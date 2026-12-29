import * as THREE from 'three';
import { getJetSurfaceMaps } from '../engine/TerrainTextures';
import { JET_SPECS, type JetId, type JetSpec } from './JetSpecs';

export interface JetVisualRig {
  root: THREE.Group;
  airframe: THREE.Group;
  cockpitFrame: THREE.Group;
  leftWingtipAnchor: THREE.Object3D;
  rightWingtipAnchor: THREE.Object3D;
  muzzleAnchor: THREE.Object3D;
  muzzleFlash: THREE.Mesh;
  muzzleLight: THREE.PointLight;
  afterburners: {
    outer: THREE.Mesh;
    inner: THREE.Mesh;
    ring: THREE.Mesh;
    light: THREE.PointLight;
  }[];
  updateEffects: (
    time: number,
    throttle: number,
    afterburner: boolean,
    dt: number,
    mach?: number,
    aoaVapor?: number
  ) => void;
  triggerMuzzleFlash: () => void;
}

interface PaletteOverride {
  primaryColor?: string;
  accentColor?: string;
  trimColor?: string;
  stripeColor?: string;
}

function addAfterburner(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  radius: number,
  nozzleMat: THREE.Material,
  flameLength = 3.6
) {
  const nozzleGeo = new THREE.CylinderGeometry(radius * 0.9, radius * 1.08, 1.15, 10);
  nozzleGeo.rotateX(Math.PI / 2);
  const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
  nozzle.position.set(x, y, z);
  parent.add(nozzle);

  const ringGeo = new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, 0.12, 10);
  ringGeo.rotateX(Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#ff9d3b',
    transparent: true,
    opacity: 0.85,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(x, y, z + 0.52);
  parent.add(ring);

  const outerGeo = new THREE.ConeGeometry(radius * 0.76, flameLength, 10, 1, true);
  outerGeo.rotateX(Math.PI / 2);
  outerGeo.translate(0, 0, flameLength * 0.5);
  const outerMat = new THREE.MeshBasicMaterial({
    color: '#ff7b24',
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const outer = new THREE.Mesh(outerGeo, outerMat);
  outer.position.set(x, y, z + 0.54);
  parent.add(outer);

  const innerGeo = new THREE.ConeGeometry(radius * 0.44, flameLength * 0.62, 8, 1, true);
  innerGeo.rotateX(Math.PI / 2);
  innerGeo.translate(0, 0, flameLength * 0.31);
  const innerMat = new THREE.MeshBasicMaterial({
    color: '#fff1b8',
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.position.set(x, y, z + 0.54);
  parent.add(inner);

  const light = new THREE.PointLight('#ff8f3a', 0, 18, 2);
  light.position.set(x, y, z + 1.15);
  parent.add(light);

  return { outer, inner, ring, light };
}

function buildExtrudedWing(shape: THREE.Shape, mat: THREE.Material, depth: number, posX: number, posY: number, posZ: number): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 1,
  });
  geo.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(posX, posY, posZ);
  return mesh;
}

function buildVerticalFin(
  airframe: THREE.Group,
  mat: THREE.Material,
  stripeMat: THREE.Material,
  shape: THREE.Shape,
  x: number,
  y: number,
  z: number,
  cantZ: number,
  tipY: number,
  tipZ: number,
  tipLen: number
): void {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 1,
  });
  geo.rotateY(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.z = cantZ;
  airframe.add(mesh);

  const tipGeo = new THREE.BoxGeometry(0.18, 0.28, tipLen);
  const tip = new THREE.Mesh(tipGeo, stripeMat);
  tip.position.set(x - Math.sin(cantZ) * tipY, y + Math.cos(cantZ) * tipY, z + tipZ);
  tip.rotation.z = cantZ;
  airframe.add(tip);
}

/**
 * Builds distinct procedural 3D modern fighter models oriented forward along -Z, +Y up, +X right.
 */
export function buildFighterJet(jetId: JetId = 'f22', palette?: PaletteOverride): JetVisualRig {
  const spec: JetSpec = JET_SPECS[jetId];
  const root = new THREE.Group();
  const airframe = new THREE.Group();
  root.add(airframe);

  const jetMaps = getJetSurfaceMaps(256);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: palette?.primaryColor ?? spec.primaryColor,
    metalness: 0.62,
    roughness: 0.32,
    bumpMap: jetMaps.bumpMap,
    bumpScale: 0.035,
    roughnessMap: jetMaps.roughnessMap,
    flatShading: true,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: palette?.accentColor ?? spec.accentColor,
    metalness: 0.66,
    roughness: 0.28,
    bumpMap: jetMaps.bumpMap,
    bumpScale: 0.03,
    roughnessMap: jetMaps.roughnessMap,
    flatShading: true,
  });
  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: palette?.trimColor ?? spec.trimColor,
    metalness: 0.68,
    roughness: 0.4,
    bumpMap: jetMaps.bumpMap,
    bumpScale: 0.025,
    roughnessMap: jetMaps.roughnessMap,
    flatShading: true,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: palette?.stripeColor ?? spec.stripeColor,
    metalness: 0.28,
    roughness: 0.36,
    flatShading: true,
  });
  const nozzleMat = new THREE.MeshStandardMaterial({
    color: '#1f2328',
    metalness: 0.88,
    roughness: 0.3,
    flatShading: true,
  });
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: '#1b2b3a',
    metalness: 0.42,
    roughness: 0.08,
    reflectivity: 0.95,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.86,
  });

  const afterburners: JetVisualRig['afterburners'] = [];
  let wingtipX = 6.6;
  let wingtipZ = 2.6;
  let muzzleZ = -4.2;
  let muzzleX = 0.8;

  // Shared canopy builder
  const addCanopy = (scaleX: number, scaleY: number, scaleZ: number, posY: number, posZ: number) => {
    const cGeo = new THREE.SphereGeometry(0.68, 12, 8);
    cGeo.scale(scaleX, scaleY, scaleZ);
    const canopy = new THREE.Mesh(cGeo, canopyMat);
    canopy.position.set(0, posY, posZ);
    airframe.add(canopy);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(scaleX * 1.68, 0.14, scaleZ * 1.25), darkTrimMat);
    frame.position.set(0, posY - 0.12, posZ + 0.1);
    airframe.add(frame);
  };

  if (jetId === 'f22') {
    // ── F-22 RAPTOR: Balanced stealth diamond, twin canted tails ──
    const fuselageGeo = new THREE.BoxGeometry(2.35, 0.95, 9.6);
    const fPos = fuselageGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      if (fPos.getZ(i) < 0) fPos.setX(i, fPos.getX(i) * 0.62);
    }
    fuselageGeo.computeVertexNormals();
    const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
    fuselage.position.set(0, 0, 0.3);
    airframe.add(fuselage);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.5, 5.2), accentMat);
    spine.position.set(0, 0.56, 1.5);
    airframe.add(spine);

    const noseGeo = new THREE.ConeGeometry(0.76, 4.4, 6);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.1, 0.62, 1.0);
    const nose = new THREE.Mesh(noseGeo, darkTrimMat);
    nose.position.set(0, -0.04, -6.55);
    airframe.add(nose);

    addCanopy(0.84, 0.72, 2.85, 0.56, -2.15);

    for (const side of [-1, 1]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.78, 5.2), bodyMat);
      intake.position.set(side * 1.18, -0.14, -0.25);
      airframe.add(intake);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.12), nozzleMat);
      lip.position.set(side * 1.15, -0.14, -2.86);
      airframe.add(lip);

      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, -2.8);
      wingShape.lineTo(side * 5.65, 1.35);
      wingShape.lineTo(side * 5.65, 2.35);
      wingShape.lineTo(side * 1.35, 3.1);
      wingShape.lineTo(0, 2.55);
      wingShape.closePath();
      airframe.add(buildExtrudedWing(wingShape, bodyMat, 0.16, side * 0.92, 0.06, -0.15));

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.19, 2.5), stripeMat);
      stripe.position.set(side * 3.1, 0.06, 0.72);
      stripe.rotation.y = side * -0.58;
      airframe.add(stripe);

      const tailShape = new THREE.Shape();
      tailShape.moveTo(0, -0.45);
      tailShape.lineTo(side * 2.55, 1.15);
      tailShape.lineTo(side * 2.35, 1.95);
      tailShape.lineTo(0, 1.45);
      tailShape.closePath();
      airframe.add(buildExtrudedWing(tailShape, accentMat, 0.11, side * 0.98, 0.0, 3.6));

      const vShape = new THREE.Shape();
      vShape.moveTo(0, 0);
      vShape.lineTo(1.75, 0);
      vShape.lineTo(2.45, 2.05);
      vShape.lineTo(1.35, 2.05);
      vShape.closePath();
      buildVerticalFin(airframe, bodyMat, stripeMat, vShape, side * 1.18, 0.25, 2.35, side * -0.42, 1.95, 1.85, 1.05);

      afterburners.push(addAfterburner(airframe, side * 0.68, 0.02, 5.25, 0.52, nozzleMat, 3.6));
    }
    wingtipX = 6.6;
    wingtipZ = 2.6;
  } else if (jetId === 'f35') {
    // ── F-35 LIGHTNING II: Chunky stealth fuselage, single big engine ──
    const fuselageGeo = new THREE.BoxGeometry(2.75, 1.18, 9.1);
    const fPos = fuselageGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      if (fPos.getZ(i) < 0) {
        fPos.setX(i, fPos.getX(i) * 0.68);
      } else {
        fPos.setX(i, fPos.getX(i) * 0.85);
      }
    }
    fuselageGeo.computeVertexNormals();
    const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
    fuselage.position.set(0, 0.04, 0.25);
    airframe.add(fuselage);

    // Broad muscular dorsal fairing
    const hump = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.62, 5.8), accentMat);
    hump.position.set(0, 0.66, 1.1);
    airframe.add(hump);

    const noseGeo = new THREE.ConeGeometry(0.84, 3.9, 6);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.18, 0.72, 1.0);
    const nose = new THREE.Mesh(noseGeo, darkTrimMat);
    nose.position.set(0, -0.02, -6.1);
    airframe.add(nose);

    addCanopy(0.88, 0.78, 2.55, 0.68, -2.05);

    for (const side of [-1, 1]) {
      // Chunky diverterless intakes
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.88, 4.4), darkTrimMat);
      intake.position.set(side * 1.28, -0.1, -0.8);
      airframe.add(intake);

      // Wide trapezoidal wings
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, -2.1);
      wingShape.lineTo(side * 4.85, 0.2);
      wingShape.lineTo(side * 4.85, 1.6);
      wingShape.lineTo(side * 0.1, 2.65);
      wingShape.closePath();
      airframe.add(buildExtrudedWing(wingShape, bodyMat, 0.2, side * 1.08, 0.1, -0.25));

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 2.3), stripeMat);
      stripe.position.set(side * 3.1, 0.11, 0.4);
      stripe.rotation.y = side * -0.45;
      airframe.add(stripe);

      const tailShape = new THREE.Shape();
      tailShape.moveTo(0, -0.35);
      tailShape.lineTo(side * 2.3, 0.75);
      tailShape.lineTo(side * 2.15, 1.65);
      tailShape.lineTo(0, 1.25);
      tailShape.closePath();
      airframe.add(buildExtrudedWing(tailShape, accentMat, 0.12, side * 0.9, 0.05, 3.2));

      const vShape = new THREE.Shape();
      vShape.moveTo(0, 0);
      vShape.lineTo(1.65, 0);
      vShape.lineTo(2.25, 1.95);
      vShape.lineTo(1.2, 1.95);
      vShape.closePath();
      buildVerticalFin(airframe, bodyMat, stripeMat, vShape, side * 0.98, 0.35, 2.3, side * -0.38, 1.85, 1.65, 1.0);
    }

    // Single massive F135 vectoring exhaust nozzle
    afterburners.push(addAfterburner(airframe, 0, 0.04, 5.05, 0.88, nozzleMat, 4.1));
    wingtipX = 5.95;
    wingtipZ = 1.6;
  } else if (jetId === 'su57') {
    // ── SU-57 FELON: Wide blended wing-body, twin wide-set engines ──
    const core = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.72, 9.8), bodyMat);
    core.position.set(0, 0, 0.2);
    airframe.add(core);

    // Wide twin engine nacelles spaced apart
    for (const side of [-1, 1]) {
      const nacelle = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.84, 7.6), accentMat);
      nacelle.position.set(side * 1.15, -0.05, 1.25);
      airframe.add(nacelle);

      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.68, 3.2), darkTrimMat);
      intake.position.set(side * 1.15, -0.22, -1.6);
      airframe.add(intake);
    }

    const noseGeo = new THREE.ConeGeometry(0.74, 4.9, 6);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.22, 0.56, 1.0);
    const nose = new THREE.Mesh(noseGeo, darkTrimMat);
    nose.position.set(0, -0.02, -6.9);
    airframe.add(nose);

    // Sleek blended low-profile canopy
    addCanopy(0.78, 0.68, 3.1, 0.54, -2.35);

    for (const side of [-1, 1]) {
      // Aggressive blended main delta-trapezoid wings
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, -3.9);
      wingShape.lineTo(side * 5.95, 1.0);
      wingShape.lineTo(side * 5.95, 2.25);
      wingShape.lineTo(side * 0.2, 3.35);
      wingShape.closePath();
      airframe.add(buildExtrudedWing(wingShape, bodyMat, 0.14, side * 1.35, 0.04, -0.15));

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.17, 3.2), stripeMat);
      stripe.position.set(side * 3.85, 0.05, 0.72);
      stripe.rotation.y = side * -0.62;
      airframe.add(stripe);

      // Large low-set stabilators
      const tailShape = new THREE.Shape();
      tailShape.moveTo(0, -0.5);
      tailShape.lineTo(side * 2.85, 1.0);
      tailShape.lineTo(side * 2.6, 1.85);
      tailShape.lineTo(0, 1.35);
      tailShape.closePath();
      airframe.add(buildExtrudedWing(tailShape, accentMat, 0.1, side * 1.48, -0.02, 3.85));

      // Compact widely canted twin vertical fins
      const vShape = new THREE.Shape();
      vShape.moveTo(0, 0);
      vShape.lineTo(1.55, 0);
      vShape.lineTo(2.1, 1.75);
      vShape.lineTo(1.05, 1.75);
      vShape.closePath();
      buildVerticalFin(airframe, bodyMat, stripeMat, vShape, side * 1.72, 0.22, 2.95, side * -0.48, 1.65, 1.45, 0.95);

      // Wide-set twin AL-41F1 engines
      afterburners.push(addAfterburner(airframe, side * 1.15, -0.02, 5.45, 0.56, nozzleMat, 3.9));
    }
    wingtipX = 7.3;
    wingtipZ = 2.4;
  } else {
    // ── J-20 MIGHTY DRAGON: Forward canards + large delta wing + twin canted tails ──
    const fuselageGeo = new THREE.BoxGeometry(2.15, 0.92, 11.2);
    const fPos = fuselageGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      if (fPos.getZ(i) < -1) fPos.setX(i, fPos.getX(i) * 0.58);
    }
    fuselageGeo.computeVertexNormals();
    const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
    fuselage.position.set(0, 0, -0.2);
    airframe.add(fuselage);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.48, 6.2), accentMat);
    spine.position.set(0, 0.55, 1.0);
    airframe.add(spine);

    const noseGeo = new THREE.ConeGeometry(0.7, 4.9, 6);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.02, 0.6, 1.0);
    const nose = new THREE.Mesh(noseGeo, darkTrimMat);
    nose.position.set(0, -0.03, -8.0);
    airframe.add(nose);

    addCanopy(0.78, 0.72, 2.8, 0.58, -3.15);

    for (const side of [-1, 1]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.74, 4.8), darkTrimMat);
      intake.position.set(side * 1.12, -0.1, -1.2);
      airframe.add(intake);

      // Iconic forward close-coupled CANARDS
      const canardShape = new THREE.Shape();
      canardShape.moveTo(0, -0.5);
      canardShape.lineTo(side * 2.15, 0.55);
      canardShape.lineTo(side * 1.95, 1.25);
      canardShape.lineTo(0, 1.1);
      canardShape.closePath();
      const canard = buildExtrudedWing(canardShape, accentMat, 0.1, side * 0.92, 0.14, -3.3);
      canard.rotation.x = 0.06;
      airframe.add(canard);

      // Large rear DELTA wing
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, -3.2);
      wingShape.lineTo(side * 5.35, 2.35);
      wingShape.lineTo(side * 5.35, 3.0);
      wingShape.lineTo(0, 3.2);
      wingShape.closePath();
      airframe.add(buildExtrudedWing(wingShape, bodyMat, 0.15, side * 0.94, 0.02, 1.1));

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 2.9), stripeMat);
      stripe.position.set(side * 2.9, 0.04, 1.65);
      stripe.rotation.y = side * -0.78;
      airframe.add(stripe);

      // All-moving canted twin vertical tails
      const vShape = new THREE.Shape();
      vShape.moveTo(0, 0);
      vShape.lineTo(1.85, 0);
      vShape.lineTo(2.4, 2.15);
      vShape.lineTo(1.25, 2.15);
      vShape.closePath();
      buildVerticalFin(airframe, bodyMat, stripeMat, vShape, side * 1.05, 0.25, 3.05, side * -0.45, 2.02, 1.75, 1.0);

      afterburners.push(addAfterburner(airframe, side * 0.64, 0.02, 5.55, 0.5, nozzleMat, 4.4));
    }
    wingtipX = 6.32;
    wingtipZ = 4.15;
    muzzleZ = -5.0;
  }

  // Wingtip nav lights & contrail anchors
  const strobeGeo = new THREE.SphereGeometry(0.09, 6, 6);
  const navLeft = new THREE.Mesh(strobeGeo, new THREE.MeshBasicMaterial({ color: '#ff3838' }));
  navLeft.position.set(-wingtipX, 0.04, wingtipZ - 0.5);
  airframe.add(navLeft);
  const navRight = new THREE.Mesh(strobeGeo, new THREE.MeshBasicMaterial({ color: '#38ff88' }));
  navRight.position.set(wingtipX, 0.04, wingtipZ - 0.5);
  airframe.add(navRight);

  const leftWingtipAnchor = new THREE.Object3D();
  leftWingtipAnchor.position.set(-wingtipX, 0.04, wingtipZ);
  airframe.add(leftWingtipAnchor);

  const rightWingtipAnchor = new THREE.Object3D();
  rightWingtipAnchor.position.set(wingtipX, 0.04, wingtipZ);
  airframe.add(rightWingtipAnchor);

  // Cannon muzzle anchor & glowing flash
  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.position.set(muzzleX, 0.05, muzzleZ);
  airframe.add(muzzleAnchor);

  const flashGeo = new THREE.ConeGeometry(0.32, 1.9, 6);
  flashGeo.rotateX(-Math.PI / 2);
  const flashMat = new THREE.MeshBasicMaterial({
    color: '#ffe07d',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const muzzleFlash = new THREE.Mesh(flashGeo, flashMat);
  muzzleFlash.position.set(muzzleX, 0.05, muzzleZ - 0.7);
  airframe.add(muzzleFlash);

  const muzzleLight = new THREE.PointLight('#ffd060', 0, 14, 2);
  muzzleLight.position.set(muzzleX, 0.05, muzzleZ - 0.5);
  airframe.add(muzzleLight);

  // Minimalist 1st-person cockpit canopy frame
  const cockpitFrame = new THREE.Group();
  const strutMat = new THREE.MeshStandardMaterial({
    color: '#1b222a',
    metalness: 0.72,
    roughness: 0.45,
  });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.028, 6, 18, Math.PI), strutMat);
  arch.position.set(0, -0.05, -0.82);
  cockpitFrame.add(arch);

  const bow = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.09, 0.14), strutMat);
  bow.position.set(0, -0.34, -0.9);
  cockpitFrame.add(bow);

  for (const side of [-1, 1]) {
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.2), strutMat);
    sill.position.set(side * 0.78, -0.36, -0.35);
    cockpitFrame.add(sill);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.72, 0.04), strutMat);
    pillar.position.set(side * 0.52, 0.02, -0.82);
    pillar.rotation.z = side * 0.52;
    pillar.rotation.x = 0.25;
    cockpitFrame.add(pillar);
  }

  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.5), strutMat);
  dash.position.set(0, -0.44, -0.86);
  cockpitFrame.add(dash);

  const combiner = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.34),
    new THREE.MeshBasicMaterial({
      color: '#58ffa8',
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  combiner.position.set(0, -0.09, -0.78);
  cockpitFrame.add(combiner);

  cockpitFrame.visible = false;
  root.add(cockpitFrame);

  // Translucent shimmering Prandtl–Glauert transonic vapor cone (Mach 0.96 .. 1.04)
  const coneGeo = new THREE.ConeGeometry(4.8, 7.6, 28, 1, true);
  coneGeo.rotateX(-Math.PI / 2);
  const coneMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalV;
      void main() {
        vUv = uv;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalV;

      void main() {
        if (uIntensity <= 0.005) discard;
        // Soft shimmering leading edge + fade toward rear skirt
        float rim = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float streak = 0.65 + 0.35 * sin(vUv.x * 48.0 + uTime * 22.0) * cos(vUv.y * 18.0 - uTime * 14.0);
        float fresnel = pow(1.0 - abs(vNormalV.z), 1.4);
        float alpha = rim * streak * (0.42 + fresnel * 0.58) * uIntensity;
        vec3 col = mix(vec3(0.84, 0.94, 1.0), vec3(1.0, 1.0, 1.0), fresnel);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
      }
    `,
  });
  const vaporCone = new THREE.Mesh(coneGeo, coneMat);
  vaporCone.position.set(0, 0.08, 1.6);
  vaporCone.visible = false;
  airframe.add(vaporCone);

  // Over-wing condensation vapor sheets (intensify dynamically with high G / AoA / speed)
  const wingVaporMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.005) discard;
        float edge = sin(vUv.x * 3.14159) * smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.1, vUv.y);
        float wisps = 0.65 + 0.35 * sin(vUv.y * 16.0 - uTime * 18.0 + vUv.x * 9.0);
        gl_FragColor = vec4(0.92, 0.97, 1.0, edge * wisps * uIntensity * 0.58);
      }
    `,
  });
  const wingVaporGroup = new THREE.Group();
  for (const side of [-1, 1]) {
    const sheetGeo = new THREE.PlaneGeometry(4.4, 5.2, 1, 1);
    sheetGeo.rotateX(-Math.PI / 2);
    const sheet = new THREE.Mesh(sheetGeo, wingVaporMat);
    sheet.position.set(side * 2.8, 0.38, 0.85);
    sheet.rotation.z = side * -0.06;
    sheet.rotation.y = side * 0.25;
    wingVaporGroup.add(sheet);
  }
  wingVaporGroup.visible = false;
  airframe.add(wingVaporGroup);

  let currentFlame = 0.35;
  let flashTimer = 0;
  let smoothCone = 0;
  let smoothWingVapor = 0;

  const triggerMuzzleFlash = () => {
    flashTimer = 0.05;
  };

  const updateEffects = (
    time: number,
    throttle: number,
    afterburner: boolean,
    dt: number,
    mach = 0.7,
    aoaVapor = 0
  ) => {
    const targetFlame = afterburner ? 1.55 : 0.12 + throttle * 0.58;
    currentFlame += (targetFlame - currentFlame) * Math.min(1, dt * 10);

    const flicker = 0.9 + Math.sin(time * 48) * 0.07 + Math.cos(time * 73) * 0.05;

    for (const ab of afterburners) {
      const lengthScale = currentFlame * flicker;
      const widthScale = afterburner ? 1.18 : 0.65 + throttle * 0.32;

      ab.outer.scale.set(widthScale, widthScale, Math.max(0.05, lengthScale));
      ab.inner.scale.set(widthScale * 0.9, widthScale * 0.9, Math.max(0.05, lengthScale * 0.95));

      const outerMat = ab.outer.material as THREE.MeshBasicMaterial;
      const innerMat = ab.inner.material as THREE.MeshBasicMaterial;
      const ringMat = ab.ring.material as THREE.MeshBasicMaterial;

      outerMat.color.set(afterburner ? '#ff9130' : '#ff6a1a');
      outerMat.opacity = Math.min(0.88, 0.25 + currentFlame * 0.45);
      innerMat.color.set(afterburner ? '#dff4ff' : '#ffe8a8');
      innerMat.opacity = Math.min(0.95, 0.2 + currentFlame * 0.52);
      ringMat.opacity = 0.35 + currentFlame * 0.4;

      ab.light.intensity = afterburner ? 4.5 * flicker : throttle * 1.4;
      ab.light.color.set(afterburner ? '#8bd0ff' : '#ff8f3a');
    }

    // Prandtl–Glauert cone peaks crisply right across Mach 0.96 .. 1.04
    const coneDist = Math.abs(mach - 1.0);
    const targetCone = coneDist < 0.065 ? Math.max(0, 1.0 - coneDist / 0.065) : 0;
    smoothCone = THREE.MathUtils.damp(smoothCone, targetCone, 11.0, dt);
    coneMat.uniforms.uTime.value = time;
    coneMat.uniforms.uIntensity.value = smoothCone;
    vaporCone.visible = smoothCone > 0.015;
    if (vaporCone.visible) {
      const s = 0.85 + smoothCone * 0.38;
      vaporCone.scale.set(s, s, 0.9 + smoothCone * 0.35);
    }

    // Dynamic over-wing condensation vapor sheets
    smoothWingVapor = THREE.MathUtils.damp(smoothWingVapor, Math.max(0, Math.min(1, aoaVapor)), 8.5, dt);
    wingVaporMat.uniforms.uTime.value = time;
    wingVaporMat.uniforms.uIntensity.value = smoothWingVapor;
    wingVaporGroup.visible = smoothWingVapor > 0.02;

    if (flashTimer > 0) {
      flashTimer = Math.max(0, flashTimer - dt);
      const ratio = flashTimer / 0.05;
      flashMat.opacity = ratio * 0.95;
      muzzleFlash.scale.setScalar(0.8 + ratio * 0.65);
      muzzleLight.intensity = ratio * 5.0;
    } else {
      flashMat.opacity = 0;
      muzzleLight.intensity = 0;
    }
  };

  return {
    root,
    airframe,
    cockpitFrame,
    leftWingtipAnchor,
    rightWingtipAnchor,
    muzzleAnchor,
    muzzleFlash,
    muzzleLight,
    afterburners,
    updateEffects,
    triggerMuzzleFlash,
  };
}
