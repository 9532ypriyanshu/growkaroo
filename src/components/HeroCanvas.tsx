import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js background for the homepage hero — one smooth, professional,
 * technology-style animation only: a slowly drifting constellation network
 * (dim brand-blue / light-blue / mint points gently connected by faint
 * lines), like modern tech-company hero backgrounds. No objects, charts
 * or icons. Kept very subtle (and dimmed further by the hero's dark
 * veils) so the headline text stays crisp and readable. Pauses
 * off-screen, renders one static frame for reduced-motion users, and is
 * fully disposed on unmount.
 */
export const HeroCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.032);
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 120);
    camera.position.set(0, 4.2, 13.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.className = "block h-full w-full";
    mount.appendChild(renderer.domElement);

    const brandBlue = new THREE.Color("#237ff5");
    const lightBlue = new THREE.Color("#87c5ff");
    const mint = new THREE.Color("#29c7a6");
    const tmpColor = new THREE.Color();

    // ---- Constellation points (slowly drifting) ----
    const COUNT = 110;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const seeds: { x: number; y: number; z: number; ph: number; sp: number }[] = [];
    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * 34;
      const y = Math.random() * 12 - 2;
      const z = (Math.random() - 0.5) * 12 - 3;
      seeds.push({ x, y, z, ph: Math.random() * Math.PI * 2, sp: 0.25 + Math.random() * 0.45 });
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      const pick = Math.random();
      tmpColor.copy(pick < 0.62 ? brandBlue : pick < 0.88 ? lightBlue : mint);
      // Dimmer on the left where the headline sits, so text stays crisp.
      tmpColor.multiplyScalar((x < 0 ? 0.34 : 0.62) + Math.random() * 0.35);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    const pointsGeo = new THREE.BufferGeometry();
    const posAttr = new THREE.Float32BufferAttribute(positions, 3);
    pointsGeo.setAttribute("position", posAttr);
    pointsGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // ---- Faint connections between nearby points ----
    const MAX_SEGMENTS = 420;
    const linePositions = new Float32Array(MAX_SEGMENTS * 2 * 3);
    const linesGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.Float32BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    linesGeo.setAttribute("position", linePosAttr);
    linesGeo.setDrawRange(0, 0);
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x237ff5,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(linesGeo, linesMat);
    scene.add(lines);

    // ---- Very dim flowing dot-wave along the bottom ----
    const COLS = 100;
    const ROWS = 30;
    const waveCount = COLS * ROWS;
    const wavePos = new Float32Array(waveCount * 3);
    const waveCol = new Float32Array(waveCount * 3);
    const waveBase: { x: number; z: number }[] = [];
    let wi = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = (c / (COLS - 1) - 0.5) * 36;
        const z = (r / (ROWS - 1) - 0.5) * 17 - 1;
        waveBase.push({ x, z });
        wavePos[wi * 3] = x;
        wavePos[wi * 3 + 1] = -2.4;
        wavePos[wi * 3 + 2] = z;
        const pick = Math.random();
        tmpColor.copy(pick < 0.62 ? brandBlue : pick < 0.86 ? lightBlue : mint);
        tmpColor.multiplyScalar((x < 0 ? 0.22 : 0.34) + Math.random() * 0.25);
        waveCol[wi * 3] = tmpColor.r;
        waveCol[wi * 3 + 1] = tmpColor.g;
        waveCol[wi * 3 + 2] = tmpColor.b;
        wi++;
      }
    }
    const waveGeo = new THREE.BufferGeometry();
    const wavePosAttr = new THREE.Float32BufferAttribute(wavePos, 3);
    waveGeo.setAttribute("position", wavePosAttr);
    waveGeo.setAttribute("color", new THREE.Float32BufferAttribute(waveCol, 3));
    const waveMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(waveGeo, waveMat));

    const mouse = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const LINK_DIST = 4.8;
    const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
    const pose = (t: number) => {
      const wArr = wavePosAttr.array as Float32Array;
      for (let i = 0; i < waveBase.length; i++) {
        const { x, z } = waveBase[i];
        wArr[i * 3 + 1] = -2.4 + Math.sin(x * 0.32 + t * 1.05) * 0.28 + Math.cos(z * 0.42 + t * 0.7) * 0.22;
      }
      wavePosAttr.needsUpdate = true;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < COUNT; i++) {
        const s = seeds[i];
        arr[i * 3] = s.x + Math.sin(t * s.sp + s.ph) * 0.55;
        arr[i * 3 + 1] = s.y + Math.cos(t * s.sp * 0.8 + s.ph * 1.7) * 0.4;
        arr[i * 3 + 2] = s.z;
      }
      posAttr.needsUpdate = true;

      let seg = 0;
      for (let i = 0; i < COUNT && seg < MAX_SEGMENTS; i++) {
        const ax = arr[i * 3];
        const ay = arr[i * 3 + 1];
        const az = arr[i * 3 + 2];
        for (let j = i + 1; j < COUNT && seg < MAX_SEGMENTS; j++) {
          const dx = arr[j * 3] - ax;
          const dy = arr[j * 3 + 1] - ay;
          const dz = arr[j * 3 + 2] - az;
          if (dx * dx + dy * dy + dz * dz < LINK_DIST_SQ) {
            const o = seg * 6;
            linePositions[o] = ax;
            linePositions[o + 1] = ay;
            linePositions[o + 2] = az;
            linePositions[o + 3] = arr[j * 3];
            linePositions[o + 4] = arr[j * 3 + 1];
            linePositions[o + 5] = arr[j * 3 + 2];
            seg++;
          }
        }
      }
      linesGeo.setDrawRange(0, seg * 2);
      linePosAttr.needsUpdate = true;

      camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.045;
      camera.position.y += (4.2 - mouse.y * 0.6 - camera.position.y) * 0.045;
      camera.lookAt(0, 3.2, 0);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 1 ? 19.5 : 13.5;
      camera.updateProjectionMatrix();
      if (reduced) pose(1.4);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let visible = true;
    let observer: IntersectionObserver | undefined;
    if (reduced) {
      pose(1.4);
    } else {
      const clock = new THREE.Clock();
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (visible) pose(clock.getElapsedTime());
      };
      loop();
      observer = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.03 });
      observer.observe(mount);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      waveGeo.dispose();
      waveMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true" />;
};
