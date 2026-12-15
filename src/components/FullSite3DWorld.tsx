"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type Selected3DObject =
  | { type: "workspace" }
  | { type: "milestone"; id: string }
  | { type: "project"; id: string }
  | { type: "tech"; id: string }
  | { type: "contact" };

interface FullSite3DWorldProps {
  activeStation: number; // 0..4
  freeOrbit: boolean;
  onSelectObject?: (obj: Selected3DObject) => void;
}

const STATION_CAMERAS: { pos: [number, number, number]; target: [number, number, number] }[] = [
  { pos: [0.2, 1.4, 7.6], target: [0.3, 0.3, 0] },           // 01 Developer Workspace (shifted right of HUD)
  { pos: [-14.2, 1.6, -13.5], target: [-14.2, 0.3, -22] },   // 02 Career & Education Pillars
  { pos: [11.2, 2.2, -35.0], target: [11.6, 0.3, -46] },     // 03 Project Display Gallery (all 8 screens clear of HUD)
  { pos: [-14.4, 1.4, -61.0], target: [-14.2, 0.2, -72] },   // 04 Tech Stack Cubes (all 12 cubes clear of HUD)
  { pos: [10.4, 1.3, -91.5], target: [10.0, 0.2, -98] },     // 05 Contact Hub Globe (compact, right of form)
];

function makeStudioSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#dbeafe"); // soft sky blue
  grad.addColorStop(0.5, "#f8fafc"); // clean studio white
  grad.addColorStop(1, "#e2e8f0"); // architectural slate horizon
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCodeMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 512, 34);
  ["#ef4444", "#f59e0b", "#10b981"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 17, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  const lines = [
    { w: 230, c: "#60a5fa" },
    { w: 340, c: "#34d399" },
    { w: 190, c: "#a78bfa" },
    { w: 300, c: "#e2e8f0" },
    { w: 250, c: "#38bdf8" },
    { w: 320, c: "#34d399" },
    { w: 160, c: "#94a3b8" },
  ];
  lines.forEach((l, i) => {
    ctx.fillStyle = l.c;
    ctx.fillRect(32, 64 + i * 32, l.w, 11);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeProjectScreenTexture(
  title: string,
  subtitle: string,
  stack: string,
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 768, 480);

  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(0, 0, 768, 48);
  ["#ef4444", "#f59e0b", "#10b981"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 22, 24, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = accent;
  ctx.fillRect(0, 48, 768, 10);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 48px system-ui, sans-serif";
  ctx.fillText(title, 40, 140);

  ctx.fillStyle = accent;
  ctx.font = "600 28px system-ui, sans-serif";
  ctx.fillText(subtitle, 40, 188);

  ctx.fillStyle = "#f8fafc";
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.fillRect(40, 224, 688, 120);
  ctx.strokeRect(40, 224, 688, 120);

  ctx.fillStyle = "#334155";
  ctx.font = "600 24px monospace";
  ctx.fillText(stack.slice(0, 42), 62, 294);

  ctx.fillStyle = accent;
  ctx.fillRect(490, 382, 238, 56);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.fillText("INSPECT PROJECT", 514, 417);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTechCubeTexture(label: string, category: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 256, 44);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 17px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(category.toUpperCase(), 128, 22);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 248);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 36px system-ui, sans-serif";
  ctx.fillText(label, 128, 146);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMilestoneBoardTexture(title: string, sub: string, badge: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 512, 16);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 314);

  ctx.fillStyle = accent;
  ctx.font = "bold 20px monospace";
  ctx.fillText(badge, 32, 72);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 34px system-ui, sans-serif";
  ctx.fillText(title, 32, 130);

  ctx.fillStyle = "#475569";
  ctx.font = "22px system-ui, sans-serif";
  ctx.fillText(sub, 32, 178);

  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(32, 224, 220, 44);
  ctx.fillStyle = accent;
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.fillText("CLICK FOR DETAILS", 48, 252);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLightEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(37, 99, 235, 0.16)";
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

  ctx.fillStyle = "#93c5fd";
  ctx.beginPath();
  ctx.ellipse(115, 92, 34, 42, 0.2, 0, Math.PI * 2);
  ctx.ellipse(145, 165, 24, 38, -0.15, 0, Math.PI * 2);
  ctx.ellipse(265, 76, 30, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(275, 140, 30, 42, 0, 0, Math.PI * 2);
  ctx.ellipse(365, 84, 58, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  // Highlighted India
  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.moveTo(352, 102);
  ctx.lineTo(372, 102);
  ctx.lineTo(362, 134);
  ctx.closePath();
  ctx.fill();

  // Hyderabad marker
  ctx.fillStyle = "#2563eb";
  ctx.beginPath();
  ctx.arc(362, 118, 5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function FullSite3DWorld({
  activeStation,
  freeOrbit,
  onSelectObject,
}: FullSite3DWorldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stationRef = useRef(activeStation);
  const orbitRef = useRef(freeOrbit);
  const selectRef = useRef(onSelectObject);
  const transitionRef = useRef(true);

  useEffect(() => {
    stationRef.current = activeStation;
    transitionRef.current = true;
  }, [activeStation]);

  useEffect(() => {
    orbitRef.current = freeOrbit;
  }, [freeOrbit]);

  useEffect(() => {
    selectRef.current = onSelectObject;
  }, [onSelectObject]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let animId = 0;
    let isHidden = document.hidden;

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    try {
      const isMobile = window.innerWidth < 768;
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const width = window.innerWidth;
      const height = window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = trackTex(makeStudioSkyTexture());
      scene.fog = new THREE.FogExp2(0xeff6ff, 0.011);

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 180);
      camera.position.set(...STATION_CAMERAS[0].pos);

      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = true;
      controls.minDistance = 3;
      controls.maxDistance = 30;
      controls.target.set(...STATION_CAMERAS[0].target);

      // Clean Studio Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 1.55));
      const keyLight = new THREE.DirectionalLight(0x2563eb, 1.5);
      keyLight.position.set(12, 18, 12);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0x10b981, 1.0);
      fillLight.position.set(-14, 10, -10);
      scene.add(fillLight);

      const grid = new THREE.GridHelper(180, isMobile ? 45 : 80, 0x93c5fd, 0xcbd5e1);
      grid.position.y = -2.2;
      scene.add(grid);

      const interactiveMeshes: { mesh: THREE.Object3D; payload: Selected3DObject }[] = [];

      // === STATION 0 (z = 0): 3D STUDIO WORKSTATION ===
      const wsGroup = new THREE.Group();
      wsGroup.position.set(2.3, 0, 0);
      scene.add(wsGroup);

      const desk = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(4.5, 0.16, 2.1)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.08 }))
      );
      desk.position.set(0, -0.9, 0);
      wsGroup.add(desk);
      interactiveMeshes.push({ mesh: desk, payload: { type: "workspace" } });

      const screenTex = trackTex(makeCodeMonitorTexture());
      [-0.85, 0.85].forEach((offsetX, idx) => {
        const monitor = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(1.52, 0.94, 0.08)),
          trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 }))
        );
        monitor.position.set(offsetX, -0.1, -0.35);
        monitor.rotation.y = idx === 0 ? 0.18 : -0.18;
        wsGroup.add(monitor);

        const screen = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(1.38, 0.8)),
          trackMat(new THREE.MeshBasicMaterial({ map: screenTex }))
        );
        screen.position.set(0, 0, 0.045);
        monitor.add(screen);
        interactiveMeshes.push({ mesh: screen, payload: { type: "workspace" } });
      });

      const keyboard = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.3, 0.06, 0.45)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 }))
      );
      keyboard.position.set(0, -0.78, 0.45);
      wsGroup.add(keyboard);

      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(0, 1.55, 0.15);
      wsGroup.add(avatarGroup);

      const avatarTex = trackTex(new THREE.TextureLoader().load("/avatar.png"));
      avatarTex.colorSpace = THREE.SRGBColorSpace;

      const avatarRim = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.95, 0.06, 16, 48)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.4, roughness: 0.25 }))
      );
      avatarGroup.add(avatarRim);

      const frontFace = new THREE.Mesh(
        trackGeo(new THREE.CircleGeometry(0.92, 40)),
        trackMat(new THREE.MeshBasicMaterial({ map: avatarTex }))
      );
      frontFace.position.z = 0.04;
      avatarGroup.add(frontFace);
      interactiveMeshes.push({ mesh: frontFace, payload: { type: "workspace" } });

      const backFace = new THREE.Mesh(
        trackGeo(new THREE.CircleGeometry(0.92, 40)),
        trackMat(new THREE.MeshBasicMaterial({ map: avatarTex }))
      );
      backFace.position.z = -0.04;
      backFace.rotation.y = Math.PI;
      avatarGroup.add(backFace);

      const avatarRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.16, 0.014, 12, 48)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x059669, metalness: 0.4, roughness: 0.3, transparent: true, opacity: 0.65 }))
      );
      avatarRing.rotation.y = Math.PI * 0.42;
      avatarGroup.add(avatarRing);

      // === STATION 1 (z = -22, x = -12.2): 3D ARCHITECTURAL CAREER PILLARS ===
      const journeyGroup = new THREE.Group();
      journeyGroup.position.set(-12.2, 0, -22);
      scene.add(journeyGroup);

      const milestones = [
        { id: "ropods", title: "ROPODS Intern", sub: "AI & QA Automation", badge: "JAN–APR 2026", color: "#2563eb", x: -2.8, h: 1.5 },
        { id: "parul", title: "Parul University", sub: "B.Tech CSE · 7.26 CGPA", badge: "2022–2026", color: "#059669", x: 0.2, h: 2.1 },
        { id: "codegnan", title: "Codegnan Winner", sub: "Team Lead & Certs", badge: "HACKATHON + CREDS", color: "#4f46e5", x: 3.2, h: 1.8 },
      ];
      milestones.forEach((ms) => {
        const pedestal = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(1.8, ms.h, 1.0)),
          trackMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.08 }))
        );
        pedestal.position.set(ms.x, -2.2 + ms.h / 2, 0);
        journeyGroup.add(pedestal);

        const tex = trackTex(makeMilestoneBoardTexture(ms.title, ms.sub, ms.badge, ms.color));
        const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
        const faceMat = trackMat(new THREE.MeshBasicMaterial({ map: tex }));
        const board = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.7, 1.7, 0.1)),
          [frameMat, frameMat, frameMat, frameMat, faceMat, faceMat]
        );
        board.position.set(ms.x, -2.2 + ms.h + 1.15, 0);
        journeyGroup.add(board);
        interactiveMeshes.push({ mesh: board, payload: { type: "milestone", id: ms.id } });
      });

      // === STATION 2 (z = -46, x = +14.5): 3D PROJECT APP DISPLAY GALLERY (NO SPHERES!) ===
      const projGroup = new THREE.Group();
      projGroup.position.set(14.5, 0.2, -46);
      scene.add(projGroup);

      const projDefs = [
        { id: "careerpilot", title: "CareerPilot AI", sub: "Autonomous Job & ATS", stack: "FastAPI · React · Playwright", color: "#2563eb" },
        { id: "resumebuilder", title: "ResumeBuilder AI", sub: "1-Page ATS PDF Agent", stack: "FastAPI · Supabase · Docker", color: "#4f46e5" },
        { id: "kisandirect", title: "KisanDirect", sub: "Hackathon Winner", stack: "React 18 · Flask · Capacitor", color: "#059669" },
        { id: "stocksense", title: "StockSense India", sub: "2,360+ NSE Analytics", stack: "Python · Gemini AI · NSE", color: "#0284c7" },
        { id: "voiceweaver", title: "VoiceWeaver v2", sub: "Neural TTS & OCR", stack: "Node.js · Express · SSML", color: "#7c3aed" },
        { id: "consistrack", title: "ConsisTrack", sub: "Android Focus App", stack: "React Native · Kotlin · SQLite", color: "#0d9488" },
        { id: "careweave", title: "CareWeave HMS", sub: "Hospital Management", stack: "TypeScript · React · Postgres", color: "#2563eb" },
        { id: "shap", title: "SHAP Explainable AI", sub: "Loan Interpretability", stack: "Python · Flask · XGBoost", color: "#6366f1" },
      ];
      projDefs.forEach((p, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const angle = (col - 1.5) * 0.34;
        const tex = trackTex(makeProjectScreenTexture(p.title, p.sub, p.stack, p.color));
        const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 }));
        const faceMat = trackMat(new THREE.MeshBasicMaterial({ map: tex }));
        const screen = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.65, 1.66, 0.08)),
          [frameMat, frameMat, frameMat, frameMat, faceMat, faceMat]
        );
        screen.position.set(Math.sin(angle) * 9.0, (0.5 - row) * 2.1 + 0.15, (1 - Math.cos(angle)) * 4.8);
        screen.rotation.y = -angle * 0.72;
        projGroup.add(screen);
        interactiveMeshes.push({ mesh: screen, payload: { type: "project", id: p.id } });
      });

      // === STATION 3 (z = -72, x = -12.0): 3D TECH STACK CUBES (NO SPHERES!) ===
      const techGroup = new THREE.Group();
      techGroup.position.set(-12.0, 0.2, -72);
      scene.add(techGroup);

      const techItems = [
        { label: "Python", cat: "Language", match: "Python", color: "#2563eb" },
        { label: "TypeScript", cat: "Language", match: "TypeScript", color: "#1d4ed8" },
        { label: "React", cat: "Frontend", match: "React", color: "#0284c7" },
        { label: "Next.js", cat: "Frontend", match: "Next.js", color: "#0f172a" },
        { label: "FastAPI", cat: "Backend", match: "FastAPI", color: "#059669" },
        { label: "Flask", cat: "Backend", match: "Flask", color: "#475569" },
        { label: "Node.js", cat: "Backend", match: "Node.js", color: "#16a34a" },
        { label: "PostgreSQL", cat: "Database", match: "PostgreSQL", color: "#0369a1" },
        { label: "Gemini AI", cat: "AI / GenAI", match: "Gemini", color: "#6d28d9" },
        { label: "Playwright", cat: "Testing", match: "Playwright", color: "#0d9488" },
        { label: "Pytest", cat: "Testing", match: "Pytest", color: "#4f46e5" },
        { label: "Tailwind", cat: "Styling", match: "Tailwind", color: "#0ea5e9" },
      ];
      const cubeGeo = trackGeo(new THREE.BoxGeometry(1.32, 1.32, 1.32));
      const sideMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.05 }));
      const techCubes: { mesh: THREE.Mesh; phase: number }[] = [];
      techItems.forEach((item, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const tex = trackTex(makeTechCubeTexture(item.label, item.cat, item.color));
        const faceMat = trackMat(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.08 }));
        const cube = new THREE.Mesh(cubeGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
        cube.position.set((col - 1.5) * 2.2, (1 - row) * 1.85, idx % 2 === 0 ? 0.25 : -0.25);
        techGroup.add(cube);
        techCubes.push({ mesh: cube, phase: idx * 0.45 });
        interactiveMeshes.push({ mesh: cube, payload: { type: "tech", id: item.match } });
      });

      // === STATION 4 (z = -98, x = +12.6): COMPACT 3D CONTACT GLOBE ===
      const globeGroup = new THREE.Group();
      globeGroup.position.set(12.6, 0.2, -98);
      scene.add(globeGroup);

      const earthTex = trackTex(makeLightEarthTexture());
      const earth = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(1.42, 32, 32)),
        trackMat(new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.35, metalness: 0.15 }))
      );
      earth.rotation.y = -Math.PI * 0.78;
      globeGroup.add(earth);
      interactiveMeshes.push({ mesh: earth, payload: { type: "contact" } });

      const earthWire = new THREE.Mesh(
        trackGeo(new THREE.IcosahedronGeometry(1.56, 2)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.2 }))
      );
      globeGroup.add(earthWire);

      const earthRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.92, 0.02, 16, 80)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x059669, metalness: 0.4, roughness: 0.25 }))
      );
      earthRing.rotation.x = Math.PI * 0.36;
      earthRing.rotation.y = 0.28;
      globeGroup.add(earthRing);

      // Subtle floating studio nodes
      const pCount = isMobile ? 100 : 220;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 52;
        pPos[i * 3 + 1] = Math.random() * 16 - 2;
        pPos[i * 3 + 2] = -Math.random() * 115 + 10;
      }
      const pGeo = trackGeo(new THREE.BufferGeometry());
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = trackMat(new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.1, transparent: true, opacity: 0.4 }));
      scene.add(new THREE.Points(pGeo, pMat));

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let downPos = { x: 0, y: 0 };

      const onPointerDown = (e: PointerEvent) => {
        downPos = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes.map((m) => m.mesh), false);
        if (hits.length > 0) {
          const found = interactiveMeshes.find((m) => m.mesh === hits[0].object);
          if (found) selectRef.current?.(found.payload);
        }
      };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes.map((m) => m.mesh), false);
        renderer!.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
      };

      renderer.domElement.addEventListener("pointerdown", onPointerDown);
      renderer.domElement.addEventListener("pointerup", onPointerUp);
      renderer.domElement.addEventListener("pointermove", onPointerMove);

      const onVisibilityChange = () => {
        isHidden = document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(animId);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);

      const onResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      const startTime = performance.now();
      const desiredPos = new THREE.Vector3();
      const desiredTarget = new THREE.Vector3();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (isHidden) return;

        const t = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;

        avatarGroup.rotation.y = Math.sin(t * 0.4) * 0.18;
        avatarGroup.position.y = 1.55 + Math.sin(t * 1.1) * 0.06;
        avatarRing.rotation.z = t * 0.18;

        techCubes.forEach((c) => {
          c.mesh.rotation.y = Math.sin(t * 0.55 + c.phase) * 0.22;
          c.mesh.rotation.x = Math.cos(t * 0.45 + c.phase) * 0.08;
        });

        earth.rotation.y += 0.0022;
        earthWire.rotation.y -= 0.0014;

        const st = STATION_CAMERAS[stationRef.current] || STATION_CAMERAS[0];
        if (!orbitRef.current || transitionRef.current) {
          desiredPos.set(st.pos[0], st.pos[1], st.pos[2]);
          desiredTarget.set(st.target[0], st.target[1], st.target[2]);
          camera.position.lerp(desiredPos, 0.11);
          controls?.target.lerp(desiredTarget, 0.11);
          if (camera.position.distanceTo(desiredPos) < 0.08) {
            transitionRef.current = false;
          }
        }
        controls?.update();
        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        renderer?.domElement.removeEventListener("pointerdown", onPointerDown);
        renderer?.domElement.removeEventListener("pointerup", onPointerUp);
        renderer?.domElement.removeEventListener("pointermove", onPointerMove);
        renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
        controls?.dispose();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer?.dispose();
      };
    } catch {
      // Fallback handled in UI
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Studio Portfolio Canvas"
      className="fixed inset-0 z-0"
    />
  );
}
