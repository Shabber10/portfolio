"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function makeEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#081229";
  ctx.fillRect(0, 0, 512, 256);

  // Subtle latitude/longitude grid lines
  ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Stylized continent silhouettes + highlighted India peninsula
  ctx.fillStyle = "#1e3a8a";
  // Americas
  ctx.beginPath();
  ctx.ellipse(115, 92, 34, 42, 0.2, 0, Math.PI * 2);
  ctx.ellipse(145, 165, 24, 38, -0.15, 0, Math.PI * 2);
  ctx.fill();
  // Europe / Africa
  ctx.beginPath();
  ctx.ellipse(265, 76, 30, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(275, 140, 30, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  // Asia
  ctx.beginPath();
  ctx.ellipse(365, 84, 58, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Highlighted India region (bright cyan-emerald)
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.moveTo(352, 102);
  ctx.lineTo(372, 102);
  ctx.lineTo(362, 134);
  ctx.closePath();
  ctx.fill();

  // Hyderabad beacon dot
  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(362, 118, 4, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Contact3DGlobe() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let animId = 0;
    let isHidden = document.hidden;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    try {
      const width = container.clientWidth || 320;
      const height = 280;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.35, 5.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enableDamping = true;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.4;

      scene.add(new THREE.AmbientLight(0xc7d2fe, 1.1));
      const light = new THREE.DirectionalLight(0x38bdf8, 2.0);
      light.position.set(4, 5, 4);
      scene.add(light);

      const earthTex = makeEarthTexture();
      textures.push(earthTex);

      const coreGeo = new THREE.SphereGeometry(1.48, 36, 36);
      const coreMat = new THREE.MeshStandardMaterial({
        map: earthTex,
        roughness: 0.45,
        metalness: 0.25,
      });
      geometries.push(coreGeo);
      materials.push(coreMat);

      const core = new THREE.Mesh(coreGeo, coreMat);
      core.rotation.y = -Math.PI * 0.78; // face India toward camera initially
      scene.add(core);

      const wireGeo = new THREE.IcosahedronGeometry(1.62, 2);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      geometries.push(wireGeo);
      materials.push(wireMat);
      scene.add(new THREE.Mesh(wireGeo, wireMat));

      const ringGeo = new THREE.TorusGeometry(2.05, 0.024, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.4,
        metalness: 0.6,
        roughness: 0.2,
      });
      geometries.push(ringGeo);
      materials.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.36;
      ring.rotation.y = 0.3;
      scene.add(ring);

      const ro = new ResizeObserver((entries) => {
        if (!renderer || !entries[0]) return;
        const w = entries[0].contentRect.width || 320;
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.setSize(w, height);
      });
      ro.observe(container);

      const onVis = () => {
        isHidden = document.hidden;
      };
      document.addEventListener("visibilitychange", onVis);

      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (isHidden) return;
        controls?.update();
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        document.removeEventListener("visibilitychange", onVis);
        ro.disconnect();
        controls?.dispose();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Earth showing India and Hyderabad"
      className="h-[280px] w-full cursor-grab active:cursor-grabbing"
    />
  );
}
