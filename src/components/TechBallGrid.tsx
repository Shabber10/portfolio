"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const TECH_BALLS = [
  { label: "Python", color: "#2563eb" },
  { label: "React", color: "#0284c7" },
  { label: "Next.js", color: "#0f172a" },
  { label: "FastAPI", color: "#059669" },
  { label: "Flask", color: "#334155" },
  { label: "Node.js", color: "#16a34a" },
  { label: "TypeScript", color: "#1d4ed8" },
  { label: "PostgreSQL", color: "#2563eb" },
  { label: "Playwright", color: "#0d9488" },
  { label: "Pytest", color: "#4f46e5" },
  { label: "Gemini AI", color: "#4338ca" },
  { label: "Tailwind", color: "#0ea5e9" },
];

function makeSphereTexture(label: string, bg: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = bg;
  ctx.fillRect(0, 74, 512, 108);

  // Draw label twice so it stays visible from front & back of the sphere
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 128);
  ctx.fillText(label, 384, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function TechBallGrid() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      const width = container.clientWidth || 900;
      const height = 280;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.1, 10.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.35));
      const key = new THREE.DirectionalLight(0xffffff, 1.3);
      key.position.set(5, 8, 8);
      scene.add(key);

      const cols = 6;
      const spacingX = 2.45;
      const spacingY = 2.15;
      const spheres: { mesh: THREE.Mesh; phase: number }[] = [];

      TECH_BALLS.forEach((item, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = (col - (cols - 1) / 2) * spacingX;
        const y = (0.5 - row) * spacingY;

        const geo = new THREE.IcosahedronGeometry(0.82, 2);
        const mat = new THREE.MeshStandardMaterial({
          map: makeSphereTexture(item.label, item.color),
          roughness: 0.28,
          metalness: 0.08,
          flatShading: true,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, 0);
        scene.add(mesh);
        spheres.push({ mesh, phase: idx * 0.5 });
      });

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-99, -99);
      let hovered: THREE.Mesh | null = null;

      const onMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      container.addEventListener("pointermove", onMove);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 900;
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.setSize(w, height);
      };
      window.addEventListener("resize", onResize);

      const startTime = performance.now();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;

        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(spheres.map((s) => s.mesh));
        hovered = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;

        for (const s of spheres) {
          const isHover = hovered === s.mesh;
          s.mesh.rotation.y += isHover ? 0.065 : 0.01;
          s.mesh.rotation.x = Math.sin(t * 1.2 + s.phase) * 0.16;
          const targetScale = isHover ? 1.18 : 1;
          s.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        }

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        container.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        renderer?.dispose();
      };
    } catch {
      // Fallback handled cleanly
    }
  }, []);

  return (
    <div className="surface-card rounded-3xl p-5">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          Interactive 3D Tech Spheres
        </span>
        <span className="text-[11px] text-slate-500">Hover any 3D sphere to spin</span>
      </div>
      <div ref={mountRef} className="h-[280px] w-full" />
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        {TECH_BALLS.map((b) => (
          <span
            key={b.label}
            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
          >
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
