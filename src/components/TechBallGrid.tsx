"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export const TECH_BALLS = [
  { label: "Python", match: "Python", color: "#2563eb" },
  { label: "React", match: "React", color: "#0284c7" },
  { label: "Next.js", match: "Next.js", color: "#0f172a" },
  { label: "FastAPI", match: "FastAPI", color: "#059669" },
  { label: "Flask", match: "Flask", color: "#475569" },
  { label: "Node.js", match: "Node.js", color: "#16a34a" },
  { label: "TypeScript", match: "TypeScript", color: "#1d4ed8" },
  { label: "PostgreSQL", match: "PostgreSQL", color: "#0369a1" },
  { label: "Playwright", match: "Playwright", color: "#0d9488" },
  { label: "Pytest", match: "Pytest", color: "#4f46e5" },
  { label: "Gemini AI", match: "Gemini", color: "#6d28d9" },
  { label: "Tailwind", match: "Tailwind", color: "#0ea5e9" },
];

function makeCubeTexture(label: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 256, 28);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 248);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 36px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 138);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface TechBallGridProps {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
}

export default function TechBallGrid({ selectedTech, onSelectTech }: TechBallGridProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectRef = useRef(onSelectTech);

  useEffect(() => {
    selectRef.current = onSelectTech;
  }, [onSelectTech]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;
    let isHidden = document.hidden;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    try {
      const getLayout = (w: number) => {
        if (w < 540) return { cols: 3, height: 360, z: 12.2, sx: 2.35, sy: 2.1 };
        if (w < 860) return { cols: 4, height: 320, z: 11.4, sx: 2.4, sy: 2.15 };
        return { cols: 6, height: 270, z: 10.6, sx: 2.45, sy: 2.15 };
      };

      const initW = container.clientWidth || 900;
      let layout = getLayout(initW);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, initW / layout.height, 0.1, 100);
      camera.position.set(0, 0.1, layout.z);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, initW < 640 ? 1.25 : 2));
      renderer.setSize(initW, layout.height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.4));
      const key = new THREE.DirectionalLight(0x2563eb, 1.4);
      key.position.set(5, 8, 8);
      scene.add(key);

      const cubes: { mesh: THREE.Mesh; phase: number; match: string }[] = [];
      const sharedGeo = new THREE.BoxGeometry(1.35, 1.35, 1.35);
      geometries.push(sharedGeo);

      const positionCubes = (cols: number, sx: number, sy: number) => {
        const totalRows = Math.ceil(TECH_BALLS.length / cols);
        cubes.forEach((c, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = (col - (cols - 1) / 2) * sx;
          const y = ((totalRows - 1) / 2 - row) * sy;
          c.mesh.position.set(x, y, 0);
        });
      };

      TECH_BALLS.forEach((item, idx) => {
        const tex = makeCubeTexture(item.label, item.color);
        textures.push(tex);
        const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.1 });
        materials.push(mat);
        const mesh = new THREE.Mesh(sharedGeo, mat);
        scene.add(mesh);
        cubes.push({ mesh, phase: idx * 0.45, match: item.match });
      });

      positionCubes(layout.cols, layout.sx, layout.sy);

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-99, -99);
      let hovered: THREE.Mesh | null = null;

      const onMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      const onLeave = () => {
        pointer.set(-99, -99);
        hovered = null;
        container.style.cursor = "default";
      };
      const onClick = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(cubes.map((s) => s.mesh));
        if (hits.length > 0) {
          const hit = cubes.find((s) => s.mesh === hits[0].object);
          if (hit) selectRef.current(hit.match);
        }
      };

      container.addEventListener("pointermove", onMove);
      container.addEventListener("pointerleave", onLeave);
      container.addEventListener("click", onClick);

      const ro = new ResizeObserver((entries) => {
        if (!renderer || !entries[0]) return;
        const w = entries[0].contentRect.width || 900;
        layout = getLayout(w);
        camera.aspect = w / layout.height;
        camera.position.z = layout.z;
        camera.updateProjectionMatrix();
        renderer.setSize(w, layout.height);
        positionCubes(layout.cols, layout.sx, layout.sy);
      });
      ro.observe(container);

      const onVis = () => {
        isHidden = document.hidden;
      };
      document.addEventListener("visibilitychange", onVis);

      const startTime = performance.now();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (isHidden) return;

        const t = (performance.now() - startTime) * 0.001;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(cubes.map((s) => s.mesh));
        hovered = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
        container.style.cursor = hovered ? "pointer" : "default";

        for (const c of cubes) {
          const isHover = hovered === c.mesh;
          c.mesh.rotation.y = isHover ? c.mesh.rotation.y + 0.06 : Math.sin(t * 0.7 + c.phase) * 0.35;
          c.mesh.rotation.x = Math.cos(t * 0.5 + c.phase) * 0.14;
          const targetScale = isHover ? 1.16 : 1;
          c.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        }

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        container.removeEventListener("pointermove", onMove);
        container.removeEventListener("pointerleave", onLeave);
        container.removeEventListener("click", onClick);
        document.removeEventListener("visibilitychange", onVis);
        ro.disconnect();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer?.dispose();
      };
    } catch {
      // Fallback handled cleanly
    }
  }, []);

  return (
    <div className="studio-panel rounded-3xl p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          Interactive 3D Tech Stack Cubes
        </span>
        <span className="text-[11px] text-slate-500">
          Hover to spin · Click any 3D cube to filter matching projects
        </span>
      </div>
      <div ref={mountRef} className="w-full" />
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {TECH_BALLS.map((b) => {
          const active = selectedTech === b.match;
          return (
            <button
              key={b.label}
              type="button"
              onClick={() => onSelectTech(active ? null : b.match)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                active
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400"
              }`}
            >
              {b.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
