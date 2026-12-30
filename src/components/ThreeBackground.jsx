import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let frameId;
    let disposed = false;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        52,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.z = 8.5;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Core 3D group (subtle futuristic neural lattice)
      const coreGroup = new THREE.Group();
      coreGroup.position.set(window.innerWidth > 900 ? 2.4 : 0, 0.2, 0);
      scene.add(coreGroup);

      // Outer wireframe icosahedron
      const outerGeo = new THREE.IcosahedronGeometry(2.05, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      coreGroup.add(outerMesh);

      // Inner crystal octahedron
      const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreGroup.add(innerMesh);

      // Orbital holographic rings
      const ringGeo1 = new THREE.TorusGeometry(2.75, 0.015, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 2.6;
      ring1.rotation.y = Math.PI / 8;
      coreGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(3.2, 0.012, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.2,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.z = Math.PI / 5;
      coreGroup.add(ring2);

      // Floating 4K starfield / code nodes
      const count = 850;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const palette = [
        new THREE.Color('#22d3ee'),
        new THREE.Color('#818cf8'),
        new THREE.Color('#34d399'),
        new THREE.Color('#f472b6'),
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      const onPointerMove = (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.9;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
      };

      const onResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        coreGroup.position.x = window.innerWidth > 900 ? 2.4 : 0;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      const clock = new THREE.Clock();
      let paused = document.hidden;

      const onVisibility = () => {
        paused = document.hidden;
        if (!paused) clock.getDelta();
      };
      document.addEventListener('visibilitychange', onVisibility);

      const animate = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(animate);
        if (paused) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        const speed = prefersReducedMotion ? 0.15 : 1;

        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;

        outerMesh.rotation.y += 0.18 * dt * speed;
        outerMesh.rotation.x += 0.09 * dt * speed;
        innerMesh.rotation.y -= 0.28 * dt * speed;
        innerMesh.rotation.z += 0.15 * dt * speed;
        ring1.rotation.z += 0.16 * dt * speed;
        ring2.rotation.y -= 0.12 * dt * speed;

        particles.rotation.y += 0.025 * dt * speed;
        particles.rotation.x = currentY * 0.15;
        particles.rotation.z = currentX * 0.1;

        const scrollRatio = Math.min(window.scrollY / 900, 1.5);
        coreGroup.position.y = 0.2 - scrollRatio * 0.7 - currentY * 0.35;
        coreGroup.rotation.y = currentX * 0.45;
        coreGroup.rotation.x = currentY * 0.35;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        disposed = true;
        if (frameId) cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // WebGL fallback: CSS aurora background remains visible
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="three-bg" aria-hidden="true" />;
}
