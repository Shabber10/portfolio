"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface FullSite3DWorldProps {
  inspectMode: boolean;
  targetZone: number | null;
}

function makeSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#dbeafe"); // soft cobalt sky
  grad.addColorStop(0.45, "#eff6ff"); // crisp ice blue
  grad.addColorStop(1, "#e2e8f0"); // architectural slate horizon
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLabelTexture(title: string, subtitle: string, accent = "#2563eb"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 512, 18);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 314);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 34px system-ui, sans-serif";
  ctx.fillText(title, 32, 110);

  ctx.fillStyle = "#475569";
  ctx.font = "22px system-ui, sans-serif";
  ctx.fillText(subtitle, 32, 160);

  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(32, 210, 200, 48);
  ctx.fillStyle = accent;
  ctx.font = "bold 20px monospace";
  ctx.fillText("3D NODE ACTIVE", 48, 241);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 512, 36);

  const colors = ["#ef4444", "#f59e0b", "#10b981"];
  colors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 18, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  const lines = [
    { w: 220, c: "#60a5fa" },
    { w: 340, c: "#34d399" },
    { w: 180, c: "#a78bfa" },
    { w: 290, c: "#e2e8f0" },
    { w: 260, c: "#38bdf8" },
    { w: 310, c: "#34d399" },
    { w: 150, c: "#94a3b8" },
  ];
  lines.forEach((l, i) => {
    ctx.fillStyle = l.c;
    ctx.fillRect(32, 66 + i * 32, l.w, 12);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function FullSite3DWorld({ inspectMode, targetZone }: FullSite3DWorldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inspectRef = useRef(inspectMode);
  const zoneRef = useRef(targetZone);

  useEffect(() => {
    inspectRef.current = inspectMode;
  }, [inspectMode]);

  useEffect(() => {
    zoneRef.current = targetZone;
  }, [targetZone]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let animId = 0;

    try {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = makeSkyTexture();
      scene.fog = new THREE.FogExp2(0xe8f0fe, 0.013);

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 150);
      camera.position.set(0, 1.6, 8.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enabled = inspectRef.current;
      controls.minDistance = 4;
      controls.maxDistance = 45;

      // Studio Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 1.45));
      const dir1 = new THREE.DirectionalLight(0x2563eb, 1.9);
      dir1.position.set(10, 15, 10);
      scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0x10b981, 1.3);
      dir2.position.set(-12, 8, -8);
      scene.add(dir2);

      // Infinite Architectural 3D Floor Grid with visible cobalt-slate lines
      const grid = new THREE.GridHelper(130, 65, 0x93c5fd, 0xcbd5e1);
      grid.position.y = -2.2;
      scene.add(grid);

      // --- ZONE 0 (z = 0): 3D Developer Workstation + Upright Avatar Medallion ---
      const heroGroup = new THREE.Group();
      scene.add(heroGroup);

      const desk = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.16, 2.1),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.1 })
      );
      desk.position.set(3.2, -0.9, 0);
      heroGroup.add(desk);

      const screenTex = makeScreenTexture();
      [-0.85, 0.85].forEach((offsetX, idx) => {
        const monitor = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.92, 0.08),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 })
        );
        monitor.position.set(3.2 + offsetX, -0.1, -0.35);
        monitor.rotation.y = idx === 0 ? 0.18 : -0.18;
        heroGroup.add(monitor);

        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(1.38, 0.8),
          new THREE.MeshBasicMaterial({ map: screenTex })
        );
        screen.position.set(0, 0, 0.045);
        monitor.add(screen);
      });

      const keyboard = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.06, 0.45),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
      );
      keyboard.position.set(3.2, -0.78, 0.45);
      heroGroup.add(keyboard);

      // 3D Floating GitHub Avatar Medallion (upright CircleGeometry faces on front & back)
      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(3.2, 1.55, 0.15);
      heroGroup.add(avatarGroup);

      const loader = new THREE.TextureLoader();
      const avatarTex = loader.load("/avatar.png");
      avatarTex.colorSpace = THREE.SRGBColorSpace;

      const avatarRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.06, 20, 64),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.5, roughness: 0.25 })
      );
      avatarGroup.add(avatarRim);

      const frontFace = new THREE.Mesh(
        new THREE.CircleGeometry(0.92, 48),
        new THREE.MeshBasicMaterial({ map: avatarTex })
      );
      frontFace.position.z = 0.04;
      avatarGroup.add(frontFace);

      const backFace = new THREE.Mesh(
        new THREE.CircleGeometry(0.92, 48),
        new THREE.MeshBasicMaterial({ map: avatarTex })
      );
      backFace.position.z = -0.04;
      backFace.rotation.y = Math.PI;
      avatarGroup.add(backFace);

      const avatarRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.03, 16, 64),
        new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.6, roughness: 0.2 })
      );
      avatarGroup.add(avatarRing);

      // --- ZONE 1 (z = -14): 3D Experience Helix Pillars (framed cleanly to the sides) ---
      const expGroup = new THREE.Group();
      expGroup.position.set(-4.2, 0.2, -14);
      scene.add(expGroup);

      const expCards = [
        makeLabelTexture("ROPODS Intern", "AI Automation (~90% Cut)", "#2563eb"),
        makeLabelTexture("Parul University", "B.Tech CSE · 7.26 CGPA", "#059669"),
        makeLabelTexture("Codegnan Winner", "Team Lead · KisanDirect", "#4f46e5"),
      ];
      expCards.forEach((tex, i) => {
        const card = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 1.45, 0.1),
          [
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshBasicMaterial({ map: tex }),
            new THREE.MeshBasicMaterial({ map: tex }),
          ]
        );
        const angle = (i - 1) * 0.45;
        card.position.set(Math.sin(angle) * 2.8, (i - 1) * 1.15, Math.cos(angle) * 2.0);
        card.rotation.y = -angle * 0.5;
        expGroup.add(card);
      });

      // --- ZONE 2 (z = -28): 3D Project Constellation Carousel (wide ring so camera stays clear) ---
      const projGroup = new THREE.Group();
      projGroup.position.set(0, 0.4, -28);
      scene.add(projGroup);

      const projLabels = [
        ["CareerPilot AI", "FastAPI · React · Playwright"],
        ["ResumeBuilder AI", "ATS 1-Page PDF Agent"],
        ["KisanDirect", "Hackathon Winner · Flask"],
        ["StockSense India", "2,360+ NSE · Gemini AI"],
        ["VoiceWeaver v2", "Node.js · Neural TTS · OCR"],
        ["ConsisTrack", "React Native · Kotlin"],
        ["CareWeave HMS", "TypeScript · PostgreSQL"],
        ["SHAP Explainable AI", "XGBoost · Flask"],
      ];
      projLabels.forEach(([t, sub], idx) => {
        const tex = makeLabelTexture(t, sub, idx % 2 === 0 ? "#2563eb" : "#059669");
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(2.2, 1.38, 0.1),
          [
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }),
            new THREE.MeshBasicMaterial({ map: tex }),
            new THREE.MeshBasicMaterial({ map: tex }),
          ]
        );
        const a = (idx / projLabels.length) * Math.PI * 2;
        mesh.position.set(Math.cos(a) * 6.4, Math.sin(idx * 1.1) * 0.85, Math.sin(a) * 6.4);
        mesh.lookAt(0, 0.4, 0);
        projGroup.add(mesh);
      });

      // --- ZONE 3 (z = -42): 3D Polyhedral Tech Orbit ---
      const skillGroup = new THREE.Group();
      skillGroup.position.set(3.8, 0.3, -42);
      scene.add(skillGroup);

      const polyColors = [0x2563eb, 0x059669, 0x4f46e5, 0x0284c7, 0x3b82f6, 0x0d9488];
      for (let i = 0; i < 10; i++) {
        const geo = i % 2 === 0 ? new THREE.IcosahedronGeometry(0.45, 0) : new THREE.OctahedronGeometry(0.48, 0);
        const mat = new THREE.MeshStandardMaterial({
          color: polyColors[i % polyColors.length],
          roughness: 0.25,
          metalness: 0.3,
        });
        const m = new THREE.Mesh(geo, mat);
        const a = (i / 10) * Math.PI * 2;
        m.position.set(Math.cos(a) * 3.2, Math.sin(a * 2) * 1.2, Math.sin(a) * 3.2);
        skillGroup.add(m);
      }

      // --- ZONE 4 (z = -56): 3D Architectural Globe ---
      const globeGroup = new THREE.Group();
      globeGroup.position.set(-2.6, 0.3, -56);
      scene.add(globeGroup);

      const globe = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.0, 2),
        new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        })
      );
      globeGroup.add(globe);

      const globeCore = new THREE.Mesh(
        new THREE.SphereGeometry(1.68, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xeff6ff, roughness: 0.4, metalness: 0.1 })
      );
      globeGroup.add(globeCore);

      // Ambient floating particles across all zones
      const pCount = 240;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 38;
        pPos[i * 3 + 1] = Math.random() * 14 - 2;
        pPos[i * 3 + 2] = -Math.random() * 68 + 6;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x2563eb, size: 0.11, transparent: true, opacity: 0.45 });
      scene.add(new THREE.Points(pGeo, pMat));

      const camCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.5, 8.0),
        new THREE.Vector3(0.4, 1.6, -6.5),
        new THREE.Vector3(0.2, 2.0, -19.0),
        new THREE.Vector3(-0.6, 1.5, -34.5),
        new THREE.Vector3(0.2, 1.6, -49.0),
      ]);

      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.0, 0.4, 0),
        new THREE.Vector3(-3.5, 0.2, -14),
        new THREE.Vector3(0, 0.4, -28),
        new THREE.Vector3(3.2, 0.2, -42),
        new THREE.Vector3(-2.4, 0.3, -56),
      ]);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e: PointerEvent) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointerMove);

      const onResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      const startTime = performance.now();
      const targetPos = new THREE.Vector3();
      const targetLook = new THREE.Vector3();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;

        avatarGroup.rotation.y = Math.sin(t * 0.65) * 0.35;
        avatarGroup.position.y = 1.55 + Math.sin(t * 1.4) * 0.12;
        avatarRing.rotation.x = t * 0.55;
        avatarRing.rotation.y = t * 0.35;

        expGroup.rotation.y = Math.sin(t * 0.25) * 0.12;
        projGroup.rotation.y = t * 0.11;
        skillGroup.rotation.y = -t * 0.16;
        globeGroup.rotation.y = t * 0.16;

        if (inspectRef.current && controls) {
          controls.enabled = true;
          controls.update();
        } else {
          if (controls) controls.enabled = false;
          const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
          let progress = Math.min(Math.max(window.scrollY / docH, 0), 1);
          if (zoneRef.current !== null) {
            progress = Math.min(Math.max(zoneRef.current / 4, 0), 1);
          }

          camCurve.getPointAt(progress, targetPos);
          lookCurve.getPointAt(progress, targetLook);

          targetPos.x += mouseX * 0.55;
          targetPos.y -= mouseY * 0.3;

          camera.position.lerp(targetPos, 0.06);
          camera.lookAt(targetLook);
        }

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        controls?.dispose();
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback background if WebGL unavailable
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden={!inspectMode}
      className={`fixed inset-0 transition-opacity duration-500 ${
        inspectMode ? "z-30 cursor-grab active:cursor-grabbing" : "pointer-events-none z-0"
      }`}
    />
  );
}
