"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function Contact3DGlobe() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let animId = 0;

    try {
      const width = container.clientWidth || 320;
      const height = 280;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.4, 5.4);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enableDamping = true;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.6;

      scene.add(new THREE.AmbientLight(0xffffff, 1.3));
      const light = new THREE.DirectionalLight(0x2563eb, 1.8);
      light.position.set(4, 5, 4);
      scene.add(light);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(1.45, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xeff6ff, roughness: 0.35, metalness: 0.1 })
      );
      scene.add(core);

      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.58, 2),
        new THREE.MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.45 })
      );
      scene.add(wire);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.025, 16, 80),
        new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5, roughness: 0.25 })
      );
      ring.rotation.x = Math.PI * 0.36;
      ring.rotation.y = 0.3;
      scene.add(ring);

      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x059669 })
      );
      pin.position.set(0.95, 0.72, 1.05);
      scene.add(pin);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 320;
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.setSize(w, height);
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        animId = requestAnimationFrame(animate);
        controls?.update();
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", onResize);
        controls?.dispose();
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Draggable 3D Contact Globe"
      className="h-[280px] w-full cursor-grab active:cursor-grabbing"
    />
  );
}
