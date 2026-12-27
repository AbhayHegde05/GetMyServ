import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildMiniatureHouse } from './houseBuilder.js';
import { SERVICE_BY_CATEGORY } from '../../data/services.js';
import { MiniatureHouseFallback } from '../illustrations/MiniatureHouseFallback.jsx';

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Interactive orthographic 3D miniature cutaway house.
 * - Gentle pointer parallax (±4.5° yaw / ±2.5° pitch) with smooth return
 * - Raycast hover highlights + room-specific physical micro-animations
 * - Projected HTML tooltip (crisp typography, zero blurry WebGL text)
 * - Automatic IntersectionObserver & visibility pause
 * - Full graceful fallback to bespoke isometric SVG when WebGL is unavailable
 */
export function MiniatureHouse({ activeCategory, onHoverCategory, onSelectCategory }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(() => !supportsWebGL());
  const [tooltipPos, setTooltipPos] = useState(null);
  const activeCategoryRef = useRef(activeCategory);
  const onHoverRef = useRef(onHoverCategory);
  const onSelectRef = useRef(onSelectCategory);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    onHoverRef.current = onHoverCategory;
  }, [onHoverCategory]);

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    if (webglFailed) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let scene;
    let camera;
    let pmrem;
    let envRT;
    let house;
    let rafId = null;
    let isVisible = true;
    let isContextLost = false;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      isContextLost = true;
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    scene = new THREE.Scene();

    // Soft studio global bounce light via RoomEnvironment
    pmrem = new THREE.PMREMGenerator(renderer);
    envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.28;

    // Orthographic camera framed for museum-style isometric cutaway
    const frustumSize = 8.15;
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
    const baseCamPos = new THREE.Vector3(11.4, 6.2, 11.9);
    const lookTarget = new THREE.Vector3(0.1, 1.5, -0.08);
    camera.position.copy(baseCamPos);
    camera.lookAt(lookTarget);

    // Rich architectural daylight studio lighting with crisp soft shadows
    const hemiLight = new THREE.HemisphereLight('#F2F7F5', '#BDA888', 0.56);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF5E2', 1.9);
    keyLight.position.set(10.5, 13.0, 6.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 36;
    keyLight.shadow.camera.left = -6.8;
    keyLight.shadow.camera.right = 6.8;
    keyLight.shadow.camera.top = 6.8;
    keyLight.shadow.camera.bottom = -6.8;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.03;
    keyLight.shadow.radius = 2.4;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#CFE3DC', 0.48);
    rimLight.position.set(-9, 6, -6);
    scene.add(rimLight);

    // Build architectural miniature
    house = buildMiniatureHouse();
    scene.add(house.root);

    // Smooth camera / object state
    const pointer = { x: 0, y: 0, inside: false };
    const tilt = { rx: 0, ry: 0 };
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const projVec = new THREE.Vector3();
    let lastTooltipKey = '';

    function resize() {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const aspect = width / height;
      const effectiveFrustum = aspect < 1.15 ? (frustumSize / aspect) * 1.12 : frustumSize;
      camera.left = (-effectiveFrustum * aspect) / 2;
      camera.right = (effectiveFrustum * aspect) / 2;
      camera.top = effectiveFrustum / 2;
      camera.bottom = -effectiveFrustum / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    function pickCategory(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(house.root.children, true);
      for (let i = 0; i < hits.length; i += 1) {
        const cat = hits[i].object.userData?.category;
        if (cat) return cat;
      }
      return null;
    }

    function onPointerMove(e) {
      const rect = container.getBoundingClientRect();
      pointer.inside = true;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const hitCat = pickCategory(e.clientX, e.clientY);
      if (hitCat !== activeCategoryRef.current) {
        onHoverRef.current?.(hitCat);
      }
    }

    function onPointerLeave() {
      pointer.inside = false;
      pointer.x = 0;
      pointer.y = 0;
      onHoverRef.current?.(null);
    }

    function onPointerClick(e) {
      const hitCat = pickCategory(e.clientX, e.clientY);
      if (hitCat) {
        onSelectRef.current?.(hitCat);
      }
    }

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('click', onPointerClick);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let elapsed = 0;

    function updateTooltipProjection(activeCat) {
      if (!activeCat || !house.hotspots[activeCat]) {
        if (lastTooltipKey !== '') {
          lastTooltipKey = '';
          setTooltipPos(null);
        }
        return;
      }
      const { anchor } = house.hotspots[activeCat];
      anchor.getWorldPosition(projVec);
      projVec.project(camera);
      const rect = container.getBoundingClientRect();
      const x = Math.round((projVec.x * 0.5 + 0.5) * rect.width);
      const y = Math.round((-projVec.y * 0.5 + 0.5) * rect.height);
      const clampedX = Math.max(82, Math.min(rect.width - 82, x));
      const clampedY = Math.max(46, Math.min(rect.height - 20, y));
      const key = `${activeCat}:${clampedX}:${clampedY}`;
      if (key !== lastTooltipKey) {
        lastTooltipKey = key;
        setTooltipPos({ x: clampedX, y: clampedY });
      }
    }

    function animate() {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden || isContextLost) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      const activeCat = activeCategoryRef.current;
      const { animRefs } = house;

      // Subtle parallax tilt (clamped ~4.5° yaw / ~2.6° pitch)
      const targetRy = !prefersReduced && pointer.inside ? pointer.x * 0.078 : 0;
      const targetRx = !prefersReduced && pointer.inside ? pointer.y * 0.045 : 0;
      tilt.ry += (targetRy - tilt.ry) * Math.min(1, dt * 5.2);
      tilt.rx += (targetRx - tilt.rx) * Math.min(1, dt * 5.2);

      // Gentle ambient float disabled on reduced motion
      const floatY = prefersReduced ? 0 : Math.sin(elapsed * 0.85) * 0.04;
      house.root.rotation.y = tilt.ry;
      house.root.rotation.x = tilt.rx;
      house.root.position.y = floatY;

      // Micro-interaction 1: Electrical lamps softly illuminate
      const lampTarget = activeCat === 'Electrical' ? 2.15 : 0.35;
      const emissiveTarget = activeCat === 'Electrical' ? 1.55 : 0.45;
      animRefs.lampLights.forEach((l) => {
        l.intensity += (lampTarget - l.intensity) * Math.min(1, dt * 6);
      });
      animRefs.lampEmissives.forEach((m) => {
        m.emissiveIntensity += (emissiveTarget - m.emissiveIntensity) * Math.min(1, dt * 6);
      });

      // Micro-interaction 2: Plumbing faucet droplet gently falls
      if (animRefs.droplet) {
        const showDrop = activeCat === 'Plumbing';
        animRefs.droplet.visible = showDrop;
        if (showDrop) {
          const cycle = (elapsed * 1.45) % 1;
          animRefs.droplet.position.y = 1.24 - cycle * 0.32;
          const s = 0.6 + Math.sin(cycle * Math.PI) * 0.45;
          animRefs.droplet.scale.set(0.85 * s, 1.25 * s, 0.85 * s);
        }
      }

      // Micro-interaction 3: AC vent swings open & subtle cool breeze ribbons glide
      if (animRefs.acFlap) {
        const flapTarget = activeCat === 'AC Repair' ? -0.95 : -0.1;
        animRefs.acFlap.rotation.x += (flapTarget - animRefs.acFlap.rotation.x) * Math.min(1, dt * 6);
      }
      animRefs.acBreeze.forEach(({ mesh, mat, phase }) => {
        const breezeTarget = activeCat === 'AC Repair' ? 0.38 : 0;
        mat.opacity += (breezeTarget - mat.opacity) * Math.min(1, dt * 5);
        if (mat.opacity > 0.01) {
          const wave = ((elapsed * 0.9 + phase) % 1 + 1) % 1;
          mesh.position.y = -0.32 - wave * 0.38;
          mesh.position.z = 0.18 + wave * 0.24;
        }
      });

      // Micro-interaction 4: Painting roller glides vertically on feature wall
      if (animRefs.paintRollerGroup) {
        const targetY =
          activeCat === 'Painting' && !prefersReduced
            ? 0.68 + Math.sin(elapsed * 3.1) * 0.22
            : activeCat === 'Painting'
              ? 0.82
              : 0.68;
        animRefs.paintRollerGroup.position.y += (targetY - animRefs.paintRollerGroup.position.y) * Math.min(1, dt * 6);
      }

      // Micro-interaction 5: Carpentry drawer slides open & stool nudges up
      if (animRefs.drawerGroup) {
        const targetZ = activeCat === 'Carpentry' ? 0.42 : 0.25;
        animRefs.drawerGroup.position.z += (targetZ - animRefs.drawerGroup.position.z) * Math.min(1, dt * 6);
      }
      if (animRefs.stoolGroup) {
        const targetY = activeCat === 'Carpentry' ? 0.23 : 0.16;
        animRefs.stoolGroup.position.y += (targetY - animRefs.stoolGroup.position.y) * Math.min(1, dt * 6);
      }

      // Micro-interaction 6: Living room slight lift on Cleaning focus
      if (animRefs.cleaningGroup) {
        const targetY = activeCat === 'Cleaning' ? 0.05 : 0;
        animRefs.cleaningGroup.position.y += (targetY - animRefs.cleaningGroup.position.y) * Math.min(1, dt * 6);
      }

      renderer.render(scene, camera);
      updateTooltipProjection(activeCat);
    }

    animate();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onPointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      house.dispose();
      envRT?.dispose();
      pmrem?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglFailed]);

  if (webglFailed) {
    return (
      <div className="house-stage">
        <MiniatureHouseFallback
          activeCategory={activeCategory}
          onHoverCategory={onHoverCategory}
          onSelectCategory={onSelectCategory}
        />
      </div>
    );
  }

  const activeMeta = activeCategory ? SERVICE_BY_CATEGORY[activeCategory] : null;

  return (
    <div
      ref={containerRef}
      className={activeCategory ? 'house-stage is-hovering-hotspot' : 'house-stage'}
      role="img"
      aria-label="Interactive 3D miniature cutaway home showcasing Cleaning, Electrical, Plumbing, Carpentry, AC Repair, and Painting services."
    >
      {activeMeta && tooltipPos && (
        <div
          className="house-tooltip"
          style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
          aria-hidden="true"
        >
          <span className="house-tooltip-dot" />
          <span>{activeMeta.id}</span>
          <span className="house-tooltip-room">· {activeMeta.room}</span>
        </div>
      )}
    </div>
  );
}
export default MiniatureHouse;
