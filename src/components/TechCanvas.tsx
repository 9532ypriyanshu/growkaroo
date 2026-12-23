import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js animated 3D background for the Tools & Technology section.
 * Grow Karoo theme only: brand blue (#237ff5), light blue (#87c5ff) and
 * mint (#29c7a6) — a slow drifting starfield plus floating wireframe
 * tech objects (torus knot, icosahedron, octahedron, torus, cube, cone)
 * with mouse parallax. Pauses off-screen, renders one static frame for
 * reduced-motion users, and is fully disposed on unmount.
 */
export const TechCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.03);
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 120);
    camera.position.set(0, 1.2, 14);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.className = "block h-full w-full";
    mount.appendChild(renderer.domElement);

    const brandBlue = new THREE.Color("#237ff5");
    const lightBlue = new THREE.Color("#87c5ff");
    const mint = new THREE.Color("#29c7a6");
    const tmpColor = new THREE.Color();

    // ---- Drifting particle field ----
    const COUNT = 850;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 36;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 3;
      const pick = Math.random();
      tmpColor.copy(pick < 0.6 ? brandBlue : pick < 0.85 ? lightBlue : mint).multiplyScalar(0.35 + Math.random() * 0.55);
      col[i * 3] = tmpColor.r;
      col[i * 3 + 1] = tmpColor.g;
      col[i * 3 + 2] = tmpColor.b;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    pointsGeo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.07,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // ---- Floating 3D tech objects near the edges ----
    const objects: THREE.Mesh[] = [];
    const geos = [
      new THREE.TorusKnotGeometry(0.55, 0.17, 72, 10),
      new THREE.IcosahedronGeometry(0.85, 0),
      new THREE.OctahedronGeometry(0.75, 0),
      new THREE.TorusGeometry(1.05, 0.32, 12, 44),
      new THREE.BoxGeometry(1.05, 1.05, 1.05),
      new THREE.ConeGeometry(0.65, 1.25, 5),
      new THREE.IcosahedronGeometry(0.5, 0),
    ];
    const cols = [0x237ff5, 0x29c7a6, 0x87c5ff];
    const spots: [number, number, number][] = [
      [-10.5, 4.8, -4],
      [10.6, 3.6, -5],
      [-8.6, 0.6, -2],
      [8.8, 5.8, -6],
      [-12, -1.8, -5],
      [12, -2.2, -3],
      [0.5, 7.2, -7],
    ];
    spots.forEach(([x, y, z], i) => {
      const mat = new THREE.MeshBasicMaterial({ color: cols[i % 3], wireframe: true, transparent: true, opacity: 0.34 });
      const mesh = new THREE.Mesh(geos[i], mat);
      mesh.position.set(x, y, z);
      mesh.userData = { speed: 0.3 + Math.random() * 0.5, off: Math.random() * Math.PI * 2, baseY: y, baseX: x };
      scene.add(mesh);
      objects.push(mesh);
    });

    const mouse = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const pose = (t: number) => {
      points.rotation.y = t * 0.016;
      points.rotation.x = Math.sin(t * 0.05) * 0.04;
      objects.forEach((o) => {
        const u = o.userData as { speed: number; off: number; baseY: number };
        o.rotation.x = t * 0.22 * u.speed + u.off;
        o.rotation.y = t * 0.3 * u.speed + u.off;
        o.position.y = u.baseY + Math.sin(t * 0.55 + u.off) * 0.45;
      });
      camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.045;
      camera.position.y += (1.2 - mouse.y * 0.8 - camera.position.y) * 0.045;
      camera.lookAt(0, 0.6, 0);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const narrow = camera.aspect < 0.85;
      camera.position.z = narrow ? 24 : 14;
      const xScale = narrow ? 0.55 : 1;
      objects.forEach((o) => {
        o.position.x = ((o.userData as { baseX: number }).baseX ?? o.position.x) * xScale;
      });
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
      observer = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.02 });
      observer.observe(mount);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      pointsGeo.dispose();
      pointsMat.dispose();
      geos.forEach((g) => g.dispose());
      objects.forEach((o) => (o.material as THREE.Material).dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true" />;
};
