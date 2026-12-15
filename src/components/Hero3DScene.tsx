"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;

    try {
      const width = container.clientWidth || 440;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.3, 6.4);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Studio lighting for crisp light-mode surfaces
      const ambient = new THREE.AmbientLight(0xffffff, 1.35);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0x2563eb, 2.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0x059669, 1.4);
      fillLight.position.set(-5, -3, 3);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 1.6);
      rimLight.position.set(0, 6, -4);
      scene.add(rimLight);

      const root = new THREE.Group();
      scene.add(root);

      // Core faceted icosahedron
      const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x2563eb,
        roughness: 0.22,
        metalness: 0.15,
        clearcoat: 0.9,
        clearcoatRoughness: 0.15,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);

      // Crisp architectural wireframe cage
      const cageGeo = new THREE.IcosahedronGeometry(1.68, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0x1e40af,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      root.add(cageMesh);

      // Orbit ring 1 (Cobalt / Slate)
      const ring1Geo = new THREE.TorusGeometry(2.35, 0.025, 16, 100);
      const ring1Mat = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        roughness: 0.3,
        metalness: 0.6,
      });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI * 0.34;
      ring1.rotation.y = Math.PI * 0.18;
      root.add(ring1);

      // Orbit ring 2 (Emerald)
      const ring2Geo = new THREE.TorusGeometry(2.72, 0.02, 16, 100);
      const ring2Mat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        roughness: 0.35,
        metalness: 0.5,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.28;
      ring2.rotation.y = -Math.PI * 0.25;
      root.add(ring2);

      // Orbiting 3D tech satellites
      const satelliteSpecs = [
        { radius: 2.35, speed: 0.65, offset: 0, color: 0x059669, size: 0.18, tiltX: Math.PI * 0.34, tiltY: Math.PI * 0.18 },
        { radius: 2.35, speed: 0.65, offset: Math.PI, color: 0x1d4ed8, size: 0.16, tiltX: Math.PI * 0.34, tiltY: Math.PI * 0.18 },
        { radius: 2.72, speed: -0.48, offset: Math.PI * 0.5, color: 0x0f172a, size: 0.15, tiltX: -Math.PI * 0.28, tiltY: -Math.PI * 0.25 },
        { radius: 2.72, speed: -0.48, offset: Math.PI * 1.5, color: 0x4f46e5, size: 0.17, tiltX: -Math.PI * 0.28, tiltY: -Math.PI * 0.25 },
      ];

      const satellites = satelliteSpecs.map((spec) => {
        const pivot = new THREE.Group();
        pivot.rotation.x = spec.tiltX;
        pivot.rotation.y = spec.tiltY;
        const mesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(spec.size, 0),
          new THREE.MeshStandardMaterial({
            color: spec.color,
            roughness: 0.25,
            metalness: 0.4,
          })
        );
        mesh.position.set(spec.radius, 0, 0);
        pivot.add(mesh);
        root.add(pivot);
        return { pivot, mesh, spec };
      });

      let targetRotX = 0;
      let targetRotY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = nx * 0.55;
        targetRotX = ny * 0.35;
      };

      const onPointerLeave = () => {
        targetRotX = 0;
        targetRotY = 0;
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 440;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        coreMesh.rotation.y = t * 0.28;
        coreMesh.rotation.x = Math.sin(t * 0.35) * 0.18;
        cageMesh.rotation.y = -t * 0.18;
        cageMesh.rotation.z = t * 0.12;

        root.rotation.y += (targetRotY - root.rotation.y) * 0.06;
        root.rotation.x += (targetRotX - root.rotation.x) * 0.06;
        root.position.y = Math.sin(t * 1.1) * 0.1;

        for (const sat of satellites) {
          sat.pivot.rotation.z = t * sat.spec.speed + sat.spec.offset;
          sat.mesh.rotation.x = t * 1.1;
          sat.mesh.rotation.y = t * 1.4;
        }

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationId);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", handleResize);
        renderer?.dispose();
      };
    } catch {
      container.innerHTML =
        '<div style="display:flex;height:100%;align-items:center;justify-content:center;text-align:center;color:#0f172a;font-weight:700;">Full-Stack · AI Automation · Mobile</div>';
    }
  }, []);

  return (
    <div className="relative h-[340px] w-full sm:h-[420px]">
      <div
        ref={mountRef}
        aria-label="Interactive 3D Geometric Sculpture"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
      {/* Floating 3D HUD Badges */}
      <div className="pointer-events-none absolute left-3 top-4 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 shadow-sm backdrop-blur-md">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Experience</p>
        <p className="text-xs font-bold text-slate-900">ROPODS AI Intern (~90% QA Cut)</p>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-3 rounded-xl border border-emerald-200 bg-emerald-50/95 px-3 py-2 shadow-sm backdrop-blur-md">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">Achievement</p>
        <p className="text-xs font-bold text-emerald-950">Codegnan Hackathon Winner</p>
      </div>
    </div>
  );
}
