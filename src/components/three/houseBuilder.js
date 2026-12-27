import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Generates subtle procedural canvas textures for tactile matte architectural surfaces
 * (oak planks, woven rug, ceramic tile backsplash, plaster grain).
 */
function createWoodTexture(base = '#DFC3A0', line = '#C7A680') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);

  const plankH = 32;
  for (let i = 0; i < 8; i += 1) {
    const y = i * plankH;
    const shade = (i % 3 === 0 ? 5 : i % 2 === 0 ? -4 : 0);
    ctx.fillStyle = shiftHex(base, shade);
    ctx.fillRect(0, y, 256, plankH - 1);
    ctx.fillStyle = line;
    ctx.fillRect(0, y + plankH - 1.5, 256, 1.5);
    const joint = ((i * 73) % 200) + 28;
    ctx.fillRect(joint, y, 1.2, plankH);

    // Subtle wood grain strokes
    ctx.strokeStyle = 'rgba(130, 92, 58, 0.08)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 4; g += 1) {
      ctx.beginPath();
      const gy = y + 5 + g * 6.5;
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(85, gy + (g % 2 === 0 ? 1.5 : -1.5), 170, gy - 1.2, 256, gy);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.6, 1.6);
  return tex;
}

function createTileTexture(base = '#E4ECEF', grout = '#C8D6DA') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = grout;
  ctx.fillRect(0, 0, 256, 256);

  const size = 64;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const shade = ((row + col) % 2 === 0 ? 3 : -3);
      ctx.fillStyle = shiftHex(base, shade);
      ctx.fillRect(col * size + 2, row * size + 2, size - 4, size - 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.8, 1.8);
  return tex;
}

function createRugTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#EFE9DD';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle woven border frame
  ctx.strokeStyle = '#D7CEBC';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 220, 220);

  // Fine woven stripes
  ctx.fillStyle = 'rgba(138, 128, 108, 0.08)';
  for (let y = 0; y < 256; y += 6) {
    ctx.fillRect(0, y, 256, 2);
  }
  ctx.strokeStyle = '#B9CBB5';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, 68);
  ctx.lineTo(214, 68);
  ctx.moveTo(42, 188);
  ctx.lineTo(214, 188);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function shiftHex(hex, delta) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + delta));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + delta));
  const b = Math.min(255, Math.max(0, (num & 255) + delta));
  return `rgb(${r},${g},${b})`;
}

function setShadow(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

/**
 * Builds an original, two-story cutaway miniature architectural house representing
 * all six GetMyServ service categories. Returns the root group plus animated refs
 * and hotspot anchors for interactive raycasting & HTML tooltip projection.
 */
export function buildMiniatureHouse() {
  const root = new THREE.Group();
  const disposables = [];
  const hotspots = {};
  const animRefs = {
    lampLights: [],
    lampEmissives: [],
    droplet: null,
    acFlap: null,
    acBreeze: [],
    paintRollerGroup: null,
    drawerGroup: null,
    stoolGroup: null,
    cleaningGroup: null,
    baseHighlights: new Map()
  };

  function trackGeo(geo) {
    disposables.push(geo);
    return geo;
  }

  function trackMat(mat) {
    disposables.push(mat);
    return mat;
  }

  function trackTex(tex) {
    disposables.push(tex);
    return tex;
  }

  // Textures
  const oakTex = trackTex(createWoodTexture('#DFC4A1', '#C8A882'));
  const tileTex = trackTex(createTileTexture('#E7EFF1', '#CBD7DA'));
  const rugTex = trackTex(createRugTexture());

  // Materials — soft architectural matte clay & natural finishes
  const mats = {
    plinthTop: trackMat(new THREE.MeshStandardMaterial({ color: '#E6DFD0', roughness: 0.9, metalness: 0.02 })),
    plinthTrim: trackMat(new THREE.MeshStandardMaterial({ color: '#BF9F79', roughness: 0.8, metalness: 0.03 })),
    grass: trackMat(new THREE.MeshStandardMaterial({ color: '#B7C9AF', roughness: 0.95, metalness: 0 })),
    stone: trackMat(new THREE.MeshStandardMaterial({ color: '#D7D2C6', roughness: 0.9, metalness: 0 })),
    wallCream: trackMat(new THREE.MeshStandardMaterial({ color: '#F1ECE2', roughness: 0.92, metalness: 0 })),
    wallWarm: trackMat(new THREE.MeshStandardMaterial({ color: '#E6DEC9', roughness: 0.9, metalness: 0 })),
    wallTerracotta: trackMat(new THREE.MeshStandardMaterial({ color: '#C67451', roughness: 0.82, metalness: 0.02 })),
    roofTerracotta: trackMat(new THREE.MeshStandardMaterial({ color: '#BC6C49', roughness: 0.76, metalness: 0.04 })),
    roofEdge: trackMat(new THREE.MeshStandardMaterial({ color: '#995034', roughness: 0.82, metalness: 0.03 })),
    oakFloor: trackMat(new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.72, metalness: 0.02 })),
    oak: trackMat(new THREE.MeshStandardMaterial({ color: '#C19668', roughness: 0.66, metalness: 0.03 })),
    oakDark: trackMat(new THREE.MeshStandardMaterial({ color: '#8E6945', roughness: 0.68, metalness: 0.04 })),
    tileFloor: trackMat(new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.55, metalness: 0.05 })),
    rug: trackMat(new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.98, metalness: 0 })),
    forest: trackMat(new THREE.MeshStandardMaterial({ color: '#173D34', roughness: 0.74, metalness: 0.04 })),
    sage: trackMat(new THREE.MeshStandardMaterial({ color: '#5E8068', roughness: 0.84, metalness: 0.01 })),
    sageLight: trackMat(new THREE.MeshStandardMaterial({ color: '#84A38A', roughness: 0.86, metalness: 0.01 })),
    sageDark: trackMat(new THREE.MeshStandardMaterial({ color: '#3F6450', roughness: 0.84, metalness: 0.01 })),
    terracotta: trackMat(new THREE.MeshStandardMaterial({ color: '#C87A57', roughness: 0.78, metalness: 0.02 })),
    linen: trackMat(new THREE.MeshStandardMaterial({ color: '#EFE9DE', roughness: 0.92, metalness: 0 })),
    creamFabric: trackMat(new THREE.MeshStandardMaterial({ color: '#F6F2E9', roughness: 0.94, metalness: 0 })),
    brass: trackMat(new THREE.MeshStandardMaterial({ color: '#C8A15A', roughness: 0.32, metalness: 0.82 })),
    chrome: trackMat(new THREE.MeshStandardMaterial({ color: '#D3D9DB', roughness: 0.2, metalness: 0.9 })),
    copper: trackMat(new THREE.MeshStandardMaterial({ color: '#C17A58', roughness: 0.34, metalness: 0.78 })),
    glass: trackMat(new THREE.MeshPhysicalMaterial({ color: '#DCE9EC', roughness: 0.1, metalness: 0.05, transparent: true, opacity: 0.45 })),
    water: trackMat(new THREE.MeshPhysicalMaterial({ color: '#6FB5C8', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.88 })),
    acWhite: trackMat(new THREE.MeshStandardMaterial({ color: '#F7F8F6', roughness: 0.45, metalness: 0.06 })),
    acVent: trackMat(new THREE.MeshStandardMaterial({ color: '#5D6A66', roughness: 0.6, metalness: 0.2 })),
    breeze: trackMat(new THREE.MeshStandardMaterial({ color: '#8DC6D4', roughness: 0.4, transparent: true, opacity: 0.0, side: THREE.DoubleSide })),
    lampGlobe: trackMat(new THREE.MeshStandardMaterial({ color: '#FFF6DF', emissive: '#FFCC73', emissiveIntensity: 0.45, roughness: 0.25 })),
    cabinetSage: trackMat(new THREE.MeshStandardMaterial({ color: '#618271', roughness: 0.72, metalness: 0.03 })),
    whiteMatte: trackMat(new THREE.MeshStandardMaterial({ color: '#FCFBF7', roughness: 0.6, metalness: 0.02 })),
    darkSlate: trackMat(new THREE.MeshStandardMaterial({ color: '#2F3A35', roughness: 0.62, metalness: 0.12 })),
    ceramic: trackMat(new THREE.MeshStandardMaterial({ color: '#E8E2D5', roughness: 0.42, metalness: 0.04 })),
    sprayBlue: trackMat(new THREE.MeshStandardMaterial({ color: '#89B0B8', roughness: 0.45, metalness: 0.05 }))
  };

  function makeRoundedBox(w, h, d, r = 0.06, seg = 3) {
    return trackGeo(new RoundedBoxGeometry(w, h, d, seg, r));
  }

  function tagHotspot(group, category, anchorLocal) {
    group.traverse((child) => {
      if (child.isMesh) {
        child.userData.category = category;
      }
    });
    const anchor = new THREE.Object3D();
    anchor.position.copy(anchorLocal);
    group.add(anchor);
    hotspots[category] = { group, anchor };
  }

  // Helper: architectural model tree with layered matte foliage spheres
  function addTree(x, z, scale = 1) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);

    const trunk = setShadow(
      new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.065 * scale, 0.095 * scale, 0.9 * scale, 10)), mats.oakDark)
    );
    trunk.position.y = 0.45 * scale;
    tree.add(trunk);

    const puffs = [
      { pos: [0, 1.05, 0], r: 0.46, mat: mats.sage },
      { pos: [0.24, 0.94, 0.18], r: 0.34, mat: mats.sageLight },
      { pos: [-0.22, 1.0, -0.14], r: 0.36, mat: mats.sageDark },
      { pos: [0.05, 1.32, -0.05], r: 0.32, mat: mats.sageLight }
    ];
    puffs.forEach(({ pos, r, mat }) => {
      const puff = setShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(r * scale, 18, 14)), mat));
      puff.position.set(pos[0] * scale, pos[1] * scale, pos[2] * scale);
      puff.scale.y = 0.92;
      tree.add(puff);
    });

    root.add(tree);
  }

  // Helper: indoor potted plant
  function addPottedPlant(parent, x, y, z, scale = 1, potColor = 'terracotta') {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const potPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.16 * scale, 0),
      new THREE.Vector2(0.22 * scale, 0.32 * scale),
      new THREE.Vector2(0.24 * scale, 0.35 * scale),
      new THREE.Vector2(0.2 * scale, 0.35 * scale)
    ];
    const pot = setShadow(new THREE.Mesh(trackGeo(new THREE.LatheGeometry(potPts, 18)), mats[potColor] || mats.terracotta));
    g.add(pot);

    const soil = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.19 * scale, 0.19 * scale, 0.03 * scale, 16)), mats.oakDark);
    soil.position.y = 0.31 * scale;
    g.add(soil);

    const leafMat = mats.sageDark;
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2 + 0.3;
      const h = (0.34 + (i % 3) * 0.12) * scale;
      const stem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.01 * scale, 0.014 * scale, h, 6)), mats.sageDark);
      stem.position.set(Math.cos(ang) * 0.06 * scale, 0.31 * scale + h / 2, Math.sin(ang) * 0.06 * scale);
      stem.rotation.z = -Math.cos(ang) * 0.25;
      stem.rotation.x = Math.sin(ang) * 0.25;
      g.add(stem);

      const leaf = setShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.12 * scale, 12, 10)), i % 2 === 0 ? leafMat : mats.sage));
      leaf.scale.set(1.25, 0.22, 0.78);
      leaf.position.set(Math.cos(ang) * 0.18 * scale, 0.32 * scale + h * 0.96, Math.sin(ang) * 0.18 * scale);
      leaf.rotation.y = -ang;
      leaf.rotation.z = -0.35;
      g.add(leaf);
    }

    parent.add(g);
    return g;
  }

  // ============================================================
  // 1. ARCHITECTURAL PLINTH & LANDSCAPING
  // ============================================================
  const plinth = setShadow(new THREE.Mesh(makeRoundedBox(7.8, 0.34, 6.2, 0.12, 3), mats.plinthTop), false, true);
  plinth.position.y = -0.17;
  root.add(plinth);

  const plinthBase = setShadow(new THREE.Mesh(makeRoundedBox(7.46, 0.24, 5.86, 0.08, 2), mats.plinthTrim), true, true);
  plinthBase.position.y = -0.45;
  root.add(plinthBase);

  // Subtle garden lawn strips around front-left and rear-right
  const lawnLeft = setShadow(new THREE.Mesh(makeRoundedBox(7.35, 0.035, 5.75, 0.1, 2), mats.grass), false, true);
  lawnLeft.position.y = 0.015;
  root.add(lawnLeft);

  // Curved stepping stone walkway leading to front entry
  const stones = [
    { x: -1.15, z: 2.52, r: 0.26, sy: 0.045 },
    { x: -0.45, z: 2.58, r: 0.22, sy: 0.045 },
    { x: 0.22, z: 2.48, r: 0.24, sy: 0.045 },
    { x: 0.9, z: 2.38, r: 0.2, sy: 0.045 }
  ];
  stones.forEach((s) => {
    const stone = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(s.r, s.r * 1.04, s.sy, 16)), mats.stone), false, true);
    stone.scale.set(1.15, 1, 0.85);
    stone.position.set(s.x, 0.032, s.z);
    root.add(stone);
  });

  // Entry step platform
  const step = setShadow(new THREE.Mesh(makeRoundedBox(1.5, 0.09, 0.56, 0.03, 2), mats.stone), true, true);
  step.position.set(-0.9, 0.06, 2.08);
  root.add(step);

  // Exterior architectural trees & low shrubs
  addTree(-3.28, -2.35, 1.08);
  addTree(3.22, -2.2, 0.92);
  addTree(-3.25, 1.65, 0.72);

  // Low rounded hedges
  const hedgePositions = [
    { x: -3.22, z: -0.35, r: 0.26 },
    { x: -3.22, z: 0.12, r: 0.22 },
    { x: -3.2, z: 0.55, r: 0.24 },
    { x: 3.16, z: -0.65, r: 0.25 },
    { x: 3.18, z: -0.18, r: 0.2 }
  ];
  hedgePositions.forEach((h, i) => {
    const bush = setShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(h.r, 14, 12)), i % 2 === 0 ? mats.sage : mats.sageDark));
    bush.scale.set(1.05, 0.78, 1.1);
    bush.position.set(h.x, h.r * 0.56, h.z);
    root.add(bush);
  });

  // Warm architectural garden bollard light near walkway
  const bollard = new THREE.Group();
  bollard.position.set(-2.05, 0.03, 2.38);
  const bPost = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.068, 0.08, 0.42, 14)), mats.forest));
  bPost.position.y = 0.21;
  bollard.add(bPost);
  const bLens = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.058, 0.058, 0.1, 14)), mats.lampGlobe);
  bLens.position.y = 0.45;
  bollard.add(bLens);
  const bTop = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.088, 0.082, 0.04, 14)), mats.brass));
  bTop.position.y = 0.51;
  bollard.add(bTop);
  root.add(bollard);

  // ============================================================
  // 2. STRUCTURAL SHELL (Cutaway Walls, Floors, Roof & Pergola)
  // ============================================================
  // Ground floor structural slab
  const groundSlab = setShadow(new THREE.Mesh(makeRoundedBox(5.85, 0.12, 4.15, 0.04, 2), mats.wallWarm), true, true);
  groundSlab.position.set(0, 0.08, 0);
  root.add(groundSlab);

  // Left Living Room oak floor overlay
  const livingFloor = setShadow(new THREE.Mesh(makeRoundedBox(3.15, 0.03, 3.85, 0.01, 1), mats.oakFloor), false, true);
  livingFloor.position.set(-1.26, 0.145, 0.02);
  root.add(livingFloor);

  // Right Kitchen tile floor overlay
  const kitchenFloor = setShadow(new THREE.Mesh(makeRoundedBox(2.48, 0.03, 3.85, 0.01, 1), mats.tileFloor), false, true);
  kitchenFloor.position.set(1.56, 0.145, 0.02);
  root.add(kitchenFloor);

  // Back wall — cleanly stepped below the roof eave (zero clipping!)
  const backWallLeft = setShadow(new THREE.Mesh(makeRoundedBox(3.46, 4.18, 0.24, 0.03, 2), mats.wallCream), true, true);
  backWallLeft.position.set(-1.22, 2.21, -1.96);
  root.add(backWallLeft);

  const backWallRight = setShadow(new THREE.Mesh(makeRoundedBox(2.42, 2.32, 0.24, 0.03, 2), mats.wallCream), true, true);
  backWallRight.position.set(1.66, 1.28, -1.96);
  root.add(backWallRight);

  // Upper right terrace low parapet wall
  const terraceParapetBack = setShadow(new THREE.Mesh(makeRoundedBox(2.42, 0.56, 0.2, 0.03, 2), mats.wallWarm), true, true);
  terraceParapetBack.position.set(1.66, 2.7, -1.96);
  root.add(terraceParapetBack);

  // Left cutaway exterior side wall — cleanly beneath sloped roof
  const leftWallLower = setShadow(new THREE.Mesh(makeRoundedBox(0.24, 4.18, 4.14, 0.03, 2), mats.wallCream), true, true);
  leftWallLower.position.set(-2.82, 2.21, 0);
  root.add(leftWallLower);

  // Recessed warm exterior window on left wall (upper bedroom)
  const winFrame = new THREE.Group();
  winFrame.position.set(-2.95, 3.35, 0.15);
  winFrame.add(setShadow(new THREE.Mesh(makeRoundedBox(0.06, 1.12, 1.48, 0.02, 2), mats.oakDark)));
  const winGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.96, 1.32)), mats.glass);
  winFrame.add(winGlass);
  const winMullion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.98, 0.045)), mats.whiteMatte);
  winFrame.add(winMullion);
  root.add(winFrame);

  // Ground floor recessed exterior window on left wall
  const winFrameLow = new THREE.Group();
  winFrameLow.position.set(-2.95, 1.28, 0.35);
  winFrameLow.add(setShadow(new THREE.Mesh(makeRoundedBox(0.06, 1.02, 1.28, 0.02, 2), mats.oakDark)));
  winFrameLow.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.86, 1.12)), mats.glass));
  winFrameLow.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.88, 0.04)), mats.whiteMatte));
  root.add(winFrameLow);

  // Subtle floor divider slab (second floor bedroom deck)
  const secondFloorSlab = setShadow(new THREE.Mesh(makeRoundedBox(3.42, 0.18, 4.02, 0.03, 2), mats.wallWarm), true, true);
  secondFloorSlab.position.set(-1.14, 2.32, -0.02);
  root.add(secondFloorSlab);

  const bedroomFloor = setShadow(new THREE.Mesh(makeRoundedBox(3.22, 0.03, 3.84, 0.01, 1), mats.oakFloor), false, true);
  bedroomFloor.position.set(-1.14, 2.42, -0.02);
  root.add(bedroomFloor);

  // Right terrace floor deck (above kitchen)
  const terraceSlab = setShadow(new THREE.Mesh(makeRoundedBox(2.44, 0.18, 4.02, 0.03, 2), mats.plinthTop), true, true);
  terraceSlab.position.set(1.66, 2.32, -0.02);
  root.add(terraceSlab);

  // Architectural glass balustrade on terrace front edge
  const glassRail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.26, 0.42, 0.035)), mats.glass);
  glassRail.position.set(1.66, 2.62, 1.88);
  root.add(glassRail);
  const railCap = new THREE.Mesh(makeRoundedBox(2.3, 0.04, 0.07, 0.015, 2), mats.oakDark);
  railCap.position.set(1.66, 2.84, 1.88);
  root.add(railCap);

  // Half-cutaway terracotta architectural roof over back half of upper wing
  // Keeps bedroom, AC unit, bed & lighting richly open to view!
  const roofGroup = new THREE.Group();
  roofGroup.position.set(-1.18, 4.56, -1.08);
  const roofSlab = setShadow(new THREE.Mesh(makeRoundedBox(3.86, 0.16, 2.55, 0.05, 3), mats.roofTerracotta), true, true);
  roofSlab.rotation.z = -0.11;
  roofGroup.add(roofSlab);

  // Architectural standing-seam roof ridges
  for (let i = -2; i <= 2; i += 1) {
    const seam = setShadow(new THREE.Mesh(makeRoundedBox(3.82, 0.055, 0.055, 0.02, 2), mats.roofEdge));
    seam.position.set(0, 0.095, i * 0.5);
    seam.rotation.z = -0.11;
    roofGroup.add(seam);
  }

  // Skylight on cutaway roof
  const skyFrame = setShadow(new THREE.Mesh(makeRoundedBox(1.12, 0.15, 1.05, 0.03, 2), mats.forest));
  skyFrame.position.set(-0.42, 0.14, 0.05);
  skyFrame.rotation.z = -0.11;
  roofGroup.add(skyFrame);
  const skyGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.17, 0.85)), mats.glass);
  skyGlass.position.set(-0.42, 0.15, 0.05);
  skyGlass.rotation.z = -0.11;
  roofGroup.add(skyGlass);

  // Slim timber rafters peeking below eaves
  for (let i = -2; i <= 2; i += 1) {
    const rafter = setShadow(new THREE.Mesh(makeRoundedBox(3.74, 0.065, 0.085, 0.02, 2), mats.oakDark));
    rafter.position.set(0.02, -0.11, i * 0.48);
    rafter.rotation.z = -0.11;
    roofGroup.add(rafter);
  }
  root.add(roofGroup);

  // Airy slatted oak pergola tucked behind terrace opening (unobstructed Painting view!)
  const pergola = new THREE.Group();
  pergola.position.set(1.66, 3.86, -1.28);
  const postR = setShadow(new THREE.Mesh(makeRoundedBox(0.1, 1.48, 0.1, 0.02, 2), mats.oakDark));
  postR.position.set(1.1, -0.74, 0.62);
  pergola.add(postR);
  const beamFront = setShadow(new THREE.Mesh(makeRoundedBox(2.34, 0.1, 0.1, 0.02, 2), mats.oakDark));
  beamFront.position.set(0, 0.02, 0.62);
  pergola.add(beamFront);
  for (let i = 0; i < 6; i += 1) {
    const slat = setShadow(new THREE.Mesh(makeRoundedBox(0.085, 0.065, 1.45, 0.02, 2), mats.oak));
    slat.position.set(-1.02 + i * 0.41, 0.08, -0.02);
    pergola.add(slat);
  }
  root.add(pergola);

  // Floating oak interior staircase cleanly anchored along back-center wall
  const stairGroup = new THREE.Group();
  for (let i = 0; i < 8; i += 1) {
    const tread = setShadow(new THREE.Mesh(makeRoundedBox(0.58, 0.06, 0.24, 0.015, 2), mats.oak));
    tread.position.set(0.06, 0.36 + i * 0.255, -0.35 - i * 0.19);
    stairGroup.add(tread);
  }
  const railCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.32, 0.92, -0.35),
    new THREE.Vector3(0.32, 2.72, -1.68)
  ]);
  const stairRail = setShadow(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(railCurve, 8, 0.022, 8, false)), mats.forest));
  stairGroup.add(stairRail);
  const railPostLow = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.58, 8)), mats.forest));
  railPostLow.position.set(0.32, 0.63, -0.35);
  stairGroup.add(railPostLow);
  const railPostHigh = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.58, 8)), mats.forest));
  railPostHigh.position.set(0.32, 2.43, -1.68);
  stairGroup.add(railPostHigh);
  root.add(stairGroup);

  // Kitchen backsplash ceramic tile wall panel
  const backsplash = new THREE.Mesh(makeRoundedBox(2.32, 0.96, 0.04, 0.01, 1), mats.tileFloor);
  backsplash.position.set(1.64, 1.32, -1.82);
  root.add(backsplash);

  // Framed botanical wall art in living room
  const artFrame = new THREE.Group();
  artFrame.position.set(-1.42, 1.48, -1.82);
  artFrame.add(setShadow(new THREE.Mesh(makeRoundedBox(0.86, 0.66, 0.05, 0.015, 2), mats.oakDark)));
  const artCanvas = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.56, 0.06)), mats.linen);
  artFrame.add(artCanvas);
  const artCircle = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.14, 24)), mats.sage);
  artCircle.position.set(-0.14, 0.03, 0.035);
  artFrame.add(artCircle);
  const artArch = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.12, 24, 0, Math.PI)), mats.terracotta);
  artArch.position.set(0.13, -0.1, 0.036);
  artFrame.add(artArch);
  root.add(artFrame);

  // ============================================================
  // 3. INTERACTIVE ROOM 1 — LIVING ROOM ("Cleaning")
  // ============================================================
  const cleaningGroup = new THREE.Group();
  animRefs.cleaningGroup = cleaningGroup;

  // Woven area rug
  const rug = new THREE.Mesh(makeRoundedBox(2.25, 0.025, 1.9, 0.015, 1), mats.rug);
  rug.receiveShadow = true;
  rug.position.set(-1.35, 0.172, 0.45);
  cleaningGroup.add(rug);

  // Plush sage-green modern sofa
  const sofa = new THREE.Group();
  sofa.position.set(-1.45, 0.17, -0.82);
  // Base plinth
  sofa.add(setShadow(new THREE.Mesh(makeRoundedBox(1.88, 0.24, 0.78, 0.06, 3), mats.sage)));
  sofa.children[0].position.y = 0.14;
  // Two seat cushions
  [-0.44, 0.44].forEach((cx) => {
    const c = setShadow(new THREE.Mesh(makeRoundedBox(0.84, 0.16, 0.66, 0.07, 3), mats.sageLight));
    c.position.set(cx, 0.31, 0.04);
    sofa.add(c);
  });
  // Backrest
  const back = setShadow(new THREE.Mesh(makeRoundedBox(1.88, 0.5, 0.22, 0.08, 3), mats.sage));
  back.position.set(0, 0.52, -0.28);
  sofa.add(back);
  // Armrests
  [-0.86, 0.86].forEach((ax) => {
    const arm = setShadow(new THREE.Mesh(makeRoundedBox(0.18, 0.4, 0.76, 0.07, 3), mats.sage));
    arm.position.set(ax, 0.36, 0);
    sofa.add(arm);
  });
  // Accent pillows (terracotta & cream)
  const pillow1 = setShadow(new THREE.Mesh(makeRoundedBox(0.32, 0.3, 0.12, 0.05, 3), mats.terracotta));
  pillow1.position.set(-0.56, 0.52, -0.09);
  pillow1.rotation.z = 0.16;
  pillow1.rotation.x = -0.2;
  sofa.add(pillow1);

  const pillow2 = setShadow(new THREE.Mesh(makeRoundedBox(0.3, 0.28, 0.12, 0.05, 3), mats.creamFabric));
  pillow2.position.set(0.58, 0.51, -0.08);
  pillow2.rotation.z = -0.14;
  pillow2.rotation.x = -0.22;
  sofa.add(pillow2);

  cleaningGroup.add(sofa);

  // Fluted round oak coffee table
  const table = new THREE.Group();
  table.position.set(-1.38, 0.18, 0.46);
  const tTop = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 28)), mats.oak));
  tTop.position.y = 0.34;
  table.add(tTop);
  const tBase = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.32, 20)), mats.oakDark));
  tBase.position.y = 0.16;
  table.add(tBase);
  // Tiny ceramic cup on tray
  const cup = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.05, 0.085, 14)), mats.ceramic));
  cup.position.set(-0.1, 0.41, 0.06);
  table.add(cup);
  cleaningGroup.add(table);

  // Living room indoor plant
  addPottedPlant(cleaningGroup, -2.42, 0.16, 1.38, 1.15, 'terracotta');

  // Signature Cleaning Props (front corner of living room)
  const cleanKit = new THREE.Group();
  cleanKit.position.set(-0.75, 0.18, 1.25);

  // Cream bucket
  const bPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.14, 0),
    new THREE.Vector2(0.185, 0.28),
    new THREE.Vector2(0.165, 0.28),
    new THREE.Vector2(0.13, 0.03)
  ];
  const bucket = setShadow(new THREE.Mesh(trackGeo(new THREE.LatheGeometry(bPts, 18)), mats.creamFabric));
  cleanKit.add(bucket);
  const bucketBand = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.175, 0.014, 8, 22)), mats.sageDark);
  bucketBand.rotation.x = Math.PI / 2;
  bucketBand.position.y = 0.24;
  cleanKit.add(bucketBand);

  // Spray bottle
  const bottle = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 0.22, 12)), mats.sprayBlue));
  bottle.position.set(0.24, 0.11, 0.06);
  cleanKit.add(bottle);
  const nozzle = setShadow(new THREE.Mesh(makeRoundedBox(0.09, 0.05, 0.04, 0.015, 2), mats.whiteMatte));
  nozzle.position.set(0.26, 0.25, 0.06);
  cleanKit.add(nozzle);

  // Folded cloth
  const cloth = setShadow(new THREE.Mesh(makeRoundedBox(0.22, 0.06, 0.16, 0.025, 2), mats.sageLight));
  cloth.position.set(0.14, 0.03, -0.18);
  cloth.rotation.y = 0.3;
  cleanKit.add(cloth);

  // Wooden broom leaning slightly
  const broom = new THREE.Group();
  broom.position.set(-0.24, 0, -0.05);
  broom.rotation.z = -0.22;
  const bHandle = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.016, 0.018, 0.92, 10)), mats.oak));
  bHandle.position.y = 0.48;
  broom.add(bHandle);
  const bHead = setShadow(new THREE.Mesh(makeRoundedBox(0.26, 0.08, 0.075, 0.02, 2), mats.oakDark));
  bHead.position.y = 0.09;
  broom.add(bHead);
  const bristles = setShadow(new THREE.Mesh(makeRoundedBox(0.24, 0.11, 0.065, 0.015, 2), mats.linen));
  bristles.position.y = 0.025;
  broom.add(bristles);
  cleanKit.add(broom);

  cleaningGroup.add(cleanKit);
  root.add(cleaningGroup);
  tagHotspot(cleaningGroup, 'Cleaning', new THREE.Vector3(-1.35, 1.35, 0.55));

  // ============================================================
  // 4. INTERACTIVE ROOM 2 — LIGHTING ("Electrical")
  // ============================================================
  const electricalGroup = new THREE.Group();

  // Arched brass floor lamp in living corner
  const floorLamp = new THREE.Group();
  floorLamp.position.set(-2.38, 0.16, -1.22);
  const lBase = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.24, 0.06, 20)), mats.darkSlate));
  lBase.position.y = 0.03;
  floorLamp.add(lBase);
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.06, 0),
    new THREE.Vector3(0, 1.35, 0),
    new THREE.Vector3(0.25, 1.72, 0.22),
    new THREE.Vector3(0.55, 1.62, 0.36)
  ]);
  const archPole = setShadow(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(archCurve, 22, 0.022, 10, false)), mats.brass));
  floorLamp.add(archPole);
  const globeMat = trackMat(mats.lampGlobe.clone());
  const globe = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.14, 18, 16)), globeMat);
  globe.position.set(0.55, 1.48, 0.36);
  floorLamp.add(globe);
  animRefs.lampEmissives.push(globeMat);

  const lampPoint = new THREE.PointLight('#FFD27D', 0.35, 4.5, 1.8);
  lampPoint.position.set(0.55, 1.38, 0.36);
  floorLamp.add(lampPoint);
  animRefs.lampLights.push(lampPoint);

  electricalGroup.add(floorLamp);

  // Brass pendant dome lamp above kitchen counter
  const pendant = new THREE.Group();
  pendant.position.set(1.55, 2.22, -0.75);
  const cord = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.01, 0.01, 0.48, 8)), mats.darkSlate);
  cord.position.y = -0.24;
  pendant.add(cord);
  const shadePts = [
    new THREE.Vector2(0.02, 0),
    new THREE.Vector2(0.18, -0.06),
    new THREE.Vector2(0.28, -0.22),
    new THREE.Vector2(0.25, -0.22)
  ];
  const shade = setShadow(new THREE.Mesh(trackGeo(new THREE.LatheGeometry(shadePts, 22)), mats.brass));
  shade.position.y = -0.44;
  pendant.add(shade);
  const bulbMat = trackMat(mats.lampGlobe.clone());
  const bulb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 14, 12)), bulbMat);
  bulb.position.y = -0.62;
  pendant.add(bulb);
  animRefs.lampEmissives.push(bulbMat);

  const pendantLight = new THREE.PointLight('#FFD48A', 0.25, 3.8, 1.8);
  pendantLight.position.set(0, -0.75, 0);
  pendant.add(pendantLight);
  animRefs.lampLights.push(pendantLight);

  electricalGroup.add(pendant);

  // Wall brass toggle switch plate near living room entry
  const switchPlate = setShadow(new THREE.Mesh(makeRoundedBox(0.18, 0.24, 0.035, 0.015, 2), mats.brass));
  switchPlate.position.set(-2.68, 1.18, -0.22);
  switchPlate.rotation.y = Math.PI / 2;
  electricalGroup.add(switchPlate);

  root.add(electricalGroup);
  tagHotspot(electricalGroup, 'Electrical', new THREE.Vector3(-2.0, 1.48, -0.55));

  // ============================================================
  // 5. INTERACTIVE ROOM 3 — KITCHEN ("Plumbing")
  // ============================================================
  const plumbingGroup = new THREE.Group();

  // Lower sage cabinetry run
  const cabinets = new THREE.Group();
  cabinets.position.set(1.56, 0.16, -1.35);
  const cabBody = setShadow(new THREE.Mesh(makeRoundedBox(2.22, 0.84, 0.86, 0.04, 2), mats.cabinetSage));
  cabBody.position.y = 0.42;
  cabinets.add(cabBody);

  // Cabinet doors & brass knobs
  [-0.72, 0, 0.72].forEach((dx) => {
    const door = new THREE.Mesh(makeRoundedBox(0.64, 0.7, 0.03, 0.015, 2), mats.sageDark);
    door.position.set(dx, 0.42, 0.435);
    cabinets.add(door);
    const knob = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.025, 10, 8)), mats.brass);
    knob.position.set(dx + 0.2, 0.56, 0.47);
    cabinets.add(knob);
  });

  // Oak butcher-block countertop
  const counter = setShadow(new THREE.Mesh(makeRoundedBox(2.3, 0.08, 0.94, 0.025, 2), mats.oak));
  counter.position.y = 0.87;
  cabinets.add(counter);

  // Recessed stainless sink rim + basin
  const sinkRim = setShadow(new THREE.Mesh(makeRoundedBox(0.68, 0.035, 0.52, 0.02, 2), mats.chrome));
  sinkRim.position.set(0.28, 0.915, 0.02);
  cabinets.add(sinkRim);
  const sinkInner = new THREE.Mesh(makeRoundedBox(0.56, 0.04, 0.4, 0.015, 2), mats.darkSlate);
  sinkInner.position.set(0.28, 0.918, 0.02);
  cabinets.add(sinkInner);

  // Curved gooseneck chrome faucet
  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.28, 0.92, -0.2),
    new THREE.Vector3(0.28, 1.32, -0.2),
    new THREE.Vector3(0.28, 1.4, -0.05),
    new THREE.Vector3(0.28, 1.3, 0.05)
  ]);
  const faucet = setShadow(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(faucetCurve, 18, 0.026, 10, false)), mats.chrome));
  cabinets.add(faucet);

  // Animated water droplet (shown when Plumbing is hovered/active)
  const droplet = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.036, 12, 10)), mats.water);
  droplet.scale.set(0.85, 1.25, 0.85);
  droplet.position.set(0.28, 1.18, 0.05);
  droplet.visible = false;
  cabinets.add(droplet);
  animRefs.droplet = droplet;

  // Soap bottle beside sink
  const soap = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.05, 0.16, 12)), mats.ceramic));
  soap.position.set(-0.18, 0.99, -0.14);
  cabinets.add(soap);

  // Upper floating wood shelf with bowls
  const shelf = setShadow(new THREE.Mesh(makeRoundedBox(1.5, 0.06, 0.28, 0.02, 2), mats.oak));
  shelf.position.set(-0.28, 1.62, -0.32);
  cabinets.add(shelf);
  const bowl1 = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.07, 0.09, 14)), mats.ceramic));
  bowl1.position.set(-0.62, 1.7, -0.32);
  cabinets.add(bowl1);
  const bowl2 = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 14)), mats.terracotta));
  bowl2.position.set(-0.25, 1.73, -0.32);
  cabinets.add(bowl2);

  // Exposed neat copper plumbing pipe & valve along the right cutaway side!
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.16, 0.05, -0.15),
    new THREE.Vector3(1.16, 0.56, -0.15),
    new THREE.Vector3(1.16, 0.58, 0.15),
    new THREE.Vector3(0.95, 0.58, 0.15)
  ]);
  const copperPipe = setShadow(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(pipeCurve, 18, 0.036, 10, false)), mats.copper));
  cabinets.add(copperPipe);
  const valveWheel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.075, 0.016, 8, 16)), mats.terracotta);
  valveWheel.position.set(1.23, 0.52, -0.15);
  valveWheel.rotation.y = Math.PI / 2;
  cabinets.add(valveWheel);

  plumbingGroup.add(cabinets);
  root.add(plumbingGroup);
  tagHotspot(plumbingGroup, 'Plumbing', new THREE.Vector3(1.88, 1.65, -1.1));

  // ============================================================
  // 6. INTERACTIVE NOOK — CARPENTRY (Cabinet, Drawer, Stool & Toolbox)
  // ============================================================
  const carpentryGroup = new THREE.Group();

  // Warm natural oak credenza/cabinet on right-front floor
  const credenza = new THREE.Group();
  credenza.position.set(1.66, 0.16, 0.92);
  credenza.rotation.y = -0.02;

  const credBody = setShadow(new THREE.Mesh(makeRoundedBox(1.38, 0.62, 0.52, 0.03, 2), mats.oak));
  credBody.position.y = 0.44;
  credenza.add(credBody);

  // Tapered oak legs
  [[-0.56, -0.18], [0.56, -0.18], [-0.56, 0.18], [0.56, 0.18]].forEach(([lx, lz]) => {
    const leg = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.03, 0.02, 0.2, 8)), mats.oakDark));
    leg.position.set(lx, 0.1, lz);
    credenza.add(leg);
  });

  // Animated sliding drawer
  const drawerGroup = new THREE.Group();
  drawerGroup.position.set(-0.32, 0.56, 0.25);
  const dFront = setShadow(new THREE.Mesh(makeRoundedBox(0.6, 0.22, 0.04, 0.015, 2), mats.oakDark));
  drawerGroup.add(dFront);
  const dPull = new THREE.Mesh(makeRoundedBox(0.16, 0.03, 0.04, 0.01, 2), mats.brass);
  dPull.position.set(0, 0, 0.035);
  drawerGroup.add(dPull);
  credenza.add(drawerGroup);
  animRefs.drawerGroup = drawerGroup;

  // Static right door
  const staticDoor = new THREE.Mesh(makeRoundedBox(0.6, 0.46, 0.035, 0.015, 2), mats.oakDark);
  staticDoor.position.set(0.32, 0.44, 0.255);
  credenza.add(staticDoor);
  const dKnob = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.022, 10, 8)), mats.brass);
  dKnob.position.set(0.12, 0.44, 0.29);
  credenza.add(dKnob);

  // Wooden miniature toolbox sitting on the credenza
  const toolbox = new THREE.Group();
  toolbox.position.set(0.28, 0.75, -0.02);
  const tbBase = setShadow(new THREE.Mesh(makeRoundedBox(0.42, 0.16, 0.24, 0.02, 2), mats.forest));
  tbBase.position.y = 0.08;
  toolbox.add(tbBase);
  const tbHandle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8)), mats.oak);
  tbHandle.rotation.z = Math.PI / 2;
  tbHandle.position.y = 0.25;
  toolbox.add(tbHandle);
  // Hammer peeking out
  const hStick = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8)), mats.oakDark);
  hStick.position.set(-0.08, 0.2, 0);
  hStick.rotation.z = 0.45;
  toolbox.add(hStick);
  const hHead = new THREE.Mesh(makeRoundedBox(0.11, 0.045, 0.045, 0.01, 2), mats.brass);
  hHead.position.set(-0.14, 0.31, 0);
  hHead.rotation.z = 0.45;
  toolbox.add(hHead);
  credenza.add(toolbox);

  // Tiny stacked books
  const book1 = setShadow(new THREE.Mesh(makeRoundedBox(0.28, 0.045, 0.2, 0.01, 2), mats.terracotta));
  book1.position.set(-0.36, 0.775, -0.02);
  credenza.add(book1);
  const book2 = setShadow(new THREE.Mesh(makeRoundedBox(0.24, 0.04, 0.17, 0.01, 2), mats.linen));
  book2.position.set(-0.36, 0.818, -0.02);
  book2.rotation.y = 0.12;
  credenza.add(book2);

  carpentryGroup.add(credenza);

  // Handcrafted oak stool in front of kitchen/credenza
  const stool = new THREE.Group();
  stool.position.set(0.7, 0.16, 0.32);
  const seat = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.055, 20)), mats.oak));
  seat.position.y = 0.42;
  stool.add(seat);
  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const sLeg = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.022, 0.018, 0.44, 8)), mats.oakDark));
    sLeg.position.set(Math.cos(a) * 0.12, 0.21, Math.sin(a) * 0.12);
    sLeg.rotation.z = Math.cos(a) * 0.12;
    sLeg.rotation.x = -Math.sin(a) * 0.12;
    stool.add(sLeg);
  }
  carpentryGroup.add(stool);
  animRefs.stoolGroup = stool;

  root.add(carpentryGroup);
  tagHotspot(carpentryGroup, 'Carpentry', new THREE.Vector3(1.58, 1.05, 1.15));

  // ============================================================
  // 7. INTERACTIVE ROOM 4 — UPPER BEDROOM ("AC Repair")
  // ============================================================
  const acGroup = new THREE.Group();

  // Cozy oak platform bed
  const bed = new THREE.Group();
  bed.position.set(-1.35, 2.43, -0.58);
  const frame = setShadow(new THREE.Mesh(makeRoundedBox(1.82, 0.22, 1.98, 0.05, 3), mats.oak));
  frame.position.y = 0.12;
  bed.add(frame);
  const headboard = setShadow(new THREE.Mesh(makeRoundedBox(1.86, 0.72, 0.12, 0.05, 3), mats.oakDark));
  headboard.position.set(0, 0.44, -0.94);
  bed.add(headboard);
  const mattress = setShadow(new THREE.Mesh(makeRoundedBox(1.68, 0.24, 1.84, 0.07, 3), mats.creamFabric));
  mattress.position.y = 0.3;
  bed.add(mattress);
  const duvet = setShadow(new THREE.Mesh(makeRoundedBox(1.74, 0.2, 1.24, 0.08, 3), mats.sageLight));
  duvet.position.set(0, 0.36, 0.32);
  bed.add(duvet);
  const throwBlanket = setShadow(new THREE.Mesh(makeRoundedBox(1.76, 0.12, 0.46, 0.05, 3), mats.terracotta));
  throwBlanket.position.set(0, 0.44, 0.74);
  bed.add(throwBlanket);
  [-0.42, 0.42].forEach((px) => {
    const pil = setShadow(new THREE.Mesh(makeRoundedBox(0.64, 0.18, 0.36, 0.07, 3), mats.linen));
    pil.position.set(px, 0.49, -0.62);
    pil.rotation.x = 0.22;
    bed.add(pil);
  });
  acGroup.add(bed);

  // Nightstand & small ceramic lamp
  const stand = new THREE.Group();
  stand.position.set(-0.18, 2.43, -1.25);
  stand.add(setShadow(new THREE.Mesh(makeRoundedBox(0.42, 0.42, 0.38, 0.03, 2), mats.oak)));
  stand.children[0].position.y = 0.21;
  const nLampBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.085, 0.18, 12)), mats.ceramic);
  nLampBase.position.y = 0.5;
  stand.add(nLampBase);
  const nLampShade = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.14, 0.16, 14)), mats.linen);
  nLampShade.position.y = 0.65;
  stand.add(nLampShade);
  acGroup.add(stand);

  // Linen curtains flanking left bedroom window
  [-0.64, 0.94].forEach((cz) => {
    const curtain = setShadow(new THREE.Mesh(makeRoundedBox(0.08, 1.32, 0.28, 0.03, 2), mats.linen));
    curtain.position.set(-2.64, 3.32, cz);
    acGroup.add(curtain);
  });

  // Signature Wall-Mounted Split AC Unit (clearly visible on upper back wall!)
  const acUnit = new THREE.Group();
  acUnit.position.set(-1.25, 3.68, -1.68);
  const acBody = setShadow(new THREE.Mesh(makeRoundedBox(1.26, 0.36, 0.28, 0.07, 3), mats.acWhite));
  acUnit.add(acBody);
  // Subtle dark vent slot
  const ventSlot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.0, 0.055, 0.04)), mats.acVent);
  ventSlot.position.set(0, -0.11, 0.125);
  acUnit.add(ventSlot);
  // Hinged louver flap (rotates open on hover!)
  const acFlapPivot = new THREE.Group();
  acFlapPivot.position.set(0, -0.09, 0.14);
  const acFlap = new THREE.Mesh(makeRoundedBox(1.0, 0.025, 0.06, 0.01, 2), mats.acWhite);
  acFlap.position.set(0, -0.025, 0.02);
  acFlapPivot.add(acFlap);
  acUnit.add(acFlapPivot);
  animRefs.acFlap = acFlapPivot;

  // Tiny sage status dot
  const statusDot = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.018, 8, 8)), mats.sageDark);
  statusDot.position.set(0.45, 0.05, 0.142);
  acUnit.add(statusDot);

  // Subtle curved airflow ribbons (only visible when AC Repair hovered)
  for (let i = -1; i <= 1; i += 1) {
    const breezeMat = trackMat(mats.breeze.clone());
    const ribbon = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.11, 0.56)), breezeMat);
    ribbon.position.set(i * 0.28, -0.45, 0.22);
    ribbon.rotation.x = -0.38;
    acUnit.add(ribbon);
    animRefs.acBreeze.push({ mesh: ribbon, mat: breezeMat, phase: i * 0.8 });
  }

  acGroup.add(acUnit);
  root.add(acGroup);
  tagHotspot(acGroup, 'AC Repair', new THREE.Vector3(-1.35, 4.18, -1.5));

  // ============================================================
  // 8. INTERACTIVE TERRACE — FEATURE WALL ("Painting")
  // ============================================================
  const paintingGroup = new THREE.Group();
  paintingGroup.position.set(1.56, 2.42, -0.4);

  // Sculptural terracotta painted feature panel standing on the terrace
  const featurePanel = setShadow(new THREE.Mesh(makeRoundedBox(1.55, 1.28, 0.14, 0.03, 2), mats.wallCream));
  featurePanel.position.set(-0.18, 0.64, -1.32);
  paintingGroup.add(featurePanel);

  const paintedSwatch = new THREE.Mesh(makeRoundedBox(1.18, 0.92, 0.04, 0.015, 2), mats.wallTerracotta);
  paintedSwatch.position.set(-0.18, 0.64, -1.23);
  paintingGroup.add(paintedSwatch);

  // Paint bucket
  const pBucketPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.16, 0),
    new THREE.Vector2(0.2, 0.34),
    new THREE.Vector2(0.18, 0.34),
    new THREE.Vector2(0.145, 0.03)
  ];
  const pBucket = setShadow(new THREE.Mesh(trackGeo(new THREE.LatheGeometry(pBucketPts, 18)), mats.whiteMatte));
  pBucket.position.set(0.35, 0, -0.62);
  paintingGroup.add(pBucket);
  const paintFill = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.178, 0.178, 0.04, 18)), mats.terracotta);
  paintFill.position.set(0.35, 0.31, -0.62);
  paintingGroup.add(paintFill);
  const pHandle = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.19, 0.012, 8, 22, Math.PI)), mats.chrome);
  pHandle.position.set(0.35, 0.31, -0.62);
  pHandle.rotation.z = 0.28;
  paintingGroup.add(pHandle);

  // Slanted paint tray
  const tray = setShadow(new THREE.Mesh(makeRoundedBox(0.46, 0.07, 0.56, 0.02, 2), mats.darkSlate));
  tray.position.set(-0.42, 0.04, -0.58);
  tray.rotation.y = 0.25;
  paintingGroup.add(tray);

  // Animated paint roller resting against painted feature wall
  const rollerGroup = new THREE.Group();
  rollerGroup.position.set(-0.14, 0.68, -1.16);
  const rollerDrum = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.068, 0.068, 0.34, 16)), mats.terracotta));
  rollerDrum.rotation.z = Math.PI / 2;
  rollerGroup.add(rollerDrum);
  const rArm = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 8)), mats.chrome);
  rArm.position.set(0.2, -0.1, 0.04);
  rArm.rotation.z = 0.25;
  rollerGroup.add(rArm);
  const rGrip = setShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.028, 0.024, 0.24, 10)), mats.oak));
  rGrip.position.set(0.24, -0.32, 0.06);
  rollerGroup.add(rGrip);
  paintingGroup.add(rollerGroup);
  animRefs.paintRollerGroup = rollerGroup;

  // Terrace planter box with greenery
  addPottedPlant(paintingGroup, 0.78, 0, 0.92, 0.95, 'terracotta');

  root.add(paintingGroup);
  tagHotspot(paintingGroup, 'Painting', new THREE.Vector3(1.56, 3.65, -1.25));

  // Add subtle ground contact shadow plane
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(18, 18));
  const shadowMat = trackMat(new THREE.ShadowMaterial({ opacity: 0.2 }));
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.575;
  shadowPlane.receiveShadow = true;
  root.add(shadowPlane);

  // Store original emissive values for subtle hover highlight without neon glow
  Object.entries(hotspots).forEach(([cat, { group }]) => {
    const meshes = [];
    group.traverse((child) => {
      if (child.isMesh && child.material && 'emissive' in child.material) {
        meshes.push({
          mesh: child,
          baseIntensity: child.material.emissiveIntensity || 0
        });
      }
    });
    animRefs.baseHighlights.set(cat, meshes);
  });

  function dispose() {
    disposables.forEach((item) => {
      if (item && typeof item.dispose === 'function') item.dispose();
    });
  }

  return { root, hotspots, animRefs, dispose };
}
