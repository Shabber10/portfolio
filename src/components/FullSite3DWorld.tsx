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
  { pos: [1.4, 1.4, 7.2], target: [1.2, 0.3, 0] },          // 01 Developer Workspace
  { pos: [-11.5, 1.4, -14.5], target: [-12.5, 0.2, -22] },  // 02 Career Journey
  { pos: [13.5, 2.8, -36.5], target: [14.0, 0.2, -46] },    // 03 Project Universe (Planets)
  { pos: [-12.5, 1.3, -62.5], target: [-12.5, 0.2, -72] },  // 04 Technology Galaxy
  { pos: [13.2, 1.3, -90.5], target: [11.2, 0.2, -98] },    // 05 Contact Planet
];

function makeSpaceSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#02040f");
  grad.addColorStop(0.5, "#070c24");
  grad.addColorStop(1, "#0d163a");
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
  ctx.fillStyle = "#060b1c";
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = "#111a3a";
  ctx.fillRect(0, 0, 512, 34);
  ["#ef4444", "#f59e0b", "#10b981"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 17, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  const lines = [
    { w: 230, c: "#38bdf8" },
    { w: 340, c: "#a78bfa" },
    { w: 190, c: "#34d399" },
    { w: 300, c: "#60a5fa" },
    { w: 250, c: "#c084fc" },
    { w: 320, c: "#22d3ee" },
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

function makeLabelSprite(text: string, subtext = "", accent = "#38bdf8"): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(8, 13, 36, 0.88)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 124, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, 256, subtext ? 62 : 80);

  if (subtext) {
    ctx.fillStyle = accent;
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText(subtext, 256, 102);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.4, 0.66, 1);
  return sprite;
}

function makeTechSphereTexture(label: string, bg: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0b122b";
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 74, 512, 108);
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

function makeEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#071029";
  ctx.fillRect(0, 0, 512, 256);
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
  ctx.fillStyle = "#1e3a8a";
  ctx.beginPath();
  ctx.ellipse(115, 92, 34, 42, 0.2, 0, Math.PI * 2);
  ctx.ellipse(145, 165, 24, 38, -0.15, 0, Math.PI * 2);
  ctx.ellipse(265, 76, 30, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(275, 140, 30, 42, 0, 0, Math.PI * 2);
  ctx.ellipse(365, 84, 58, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.moveTo(352, 102);
  ctx.lineTo(372, 102);
  ctx.lineTo(362, 134);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(362, 118, 4.5, 0, Math.PI * 2);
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
      scene.background = trackTex(makeSpaceSkyTexture());
      scene.fog = new THREE.FogExp2(0x05091c, 0.012);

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

      // Lighting
      scene.add(new THREE.AmbientLight(0xc7d2fe, 0.95));
      const blueLight = new THREE.DirectionalLight(0x3b82f6, 2.2);
      blueLight.position.set(12, 16, 10);
      scene.add(blueLight);
      const violetLight = new THREE.DirectionalLight(0x8b5cf6, 1.8);
      violetLight.position.set(-14, 10, -10);
      scene.add(violetLight);
      const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 40);
      cyanLight.position.set(2, 2.5, 3);
      scene.add(cyanLight);

      const grid = new THREE.GridHelper(180, isMobile ? 45 : 80, 0x3b82f6, 0x172554);
      grid.position.y = -2.2;
      scene.add(grid);

      const interactiveMeshes: { mesh: THREE.Object3D; payload: Selected3DObject }[] = [];

      // === STATION 0 (z = 0): 3D DEVELOPER WORKSPACE ===
      const wsGroup = new THREE.Group();
      wsGroup.position.set(2.1, 0, 0);
      scene.add(wsGroup);

      const desk = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(4.4, 0.16, 2.1)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.65 }))
      );
      desk.position.set(0, -0.9, 0);
      wsGroup.add(desk);
      interactiveMeshes.push({ mesh: desk, payload: { type: "workspace" } });

      const screenTex = trackTex(makeCodeMonitorTexture());
      [-0.85, 0.85].forEach((offsetX, idx) => {
        const monitor = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(1.5, 0.92, 0.08)),
          trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.7 }))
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
        trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x1d4ed8, emissiveIntensity: 0.35 }))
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
        trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45 }))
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
        trackGeo(new THREE.TorusGeometry(1.18, 0.03, 12, 48)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x6d28d9, emissiveIntensity: 0.5 }))
      );
      avatarGroup.add(avatarRing);

      // === STATION 1 (z = -22): 3D CAREER JOURNEY ===
      const journeyGroup = new THREE.Group();
      journeyGroup.position.set(-12.2, 0.2, -22);
      scene.add(journeyGroup);

      const milestones = [
        { id: "ropods", title: "ROPODS Intern", sub: "Jan–Apr 2026 · AI QA", color: "#38bdf8", pos: [-2.4, 0.5, 0.8] },
        { id: "parul", title: "Parul University", sub: "B.Tech CSE · 7.26 CGPA", color: "#a78bfa", pos: [0.3, -0.3, -0.5] },
        { id: "codegnan", title: "Codegnan Winner", sub: "Team Lead · KisanDirect", color: "#10b981", pos: [2.8, 0.7, 0.6] },
      ];
      milestones.forEach((ms) => {
        const node = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.72, 0)),
          trackMat(new THREE.MeshStandardMaterial({ color: ms.color, emissive: ms.color, emissiveIntensity: 0.3, roughness: 0.2, metalness: 0.6 }))
        );
        node.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        journeyGroup.add(node);
        interactiveMeshes.push({ mesh: node, payload: { type: "milestone", id: ms.id } });

        const label = makeLabelSprite(ms.title, ms.sub, ms.color);
        trackTex(label.material.map!);
        trackMat(label.material);
        label.position.set(ms.pos[0], ms.pos[1] + 1.25, ms.pos[2]);
        journeyGroup.add(label);
      });

      // === STATION 2 (z = -46): 3D PROJECT UNIVERSE (PLANETARIUM) ===
      const projGroup = new THREE.Group();
      projGroup.position.set(14.5, 0.2, -46);
      scene.add(projGroup);

      const sunCore = new THREE.Mesh(
        trackGeo(new THREE.IcosahedronGeometry(1.15, 2)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 0.55, wireframe: true }))
      );
      projGroup.add(sunCore);

      const planetDefs = [
        { id: "careerpilot", title: "CareerPilot AI", sub: "FastAPI · React · ATS", color: "#38bdf8", r: 4.8, y: 0.6, size: 0.68 },
        { id: "resumebuilder", title: "ResumeBuilder AI", sub: "1-Page PDF Agent", color: "#8b5cf6", r: 4.8, y: -0.5, size: 0.64 },
        { id: "kisandirect", title: "KisanDirect", sub: "Hackathon Winner", color: "#10b981", r: 4.8, y: 0.7, size: 0.66 },
        { id: "stocksense", title: "StockSense India", sub: "2,360+ NSE · Gemini", color: "#3b82f6", r: 4.8, y: -0.4, size: 0.6 },
        { id: "voiceweaver", title: "VoiceWeaver v2", sub: "Node · Neural TTS", color: "#a78bfa", r: 4.8, y: 0.5, size: 0.58 },
        { id: "consistrack", title: "ConsisTrack", sub: "React Native · Kotlin", color: "#06b6d4", r: 4.8, y: -0.6, size: 0.58 },
        { id: "careweave", title: "CareWeave HMS", sub: "TypeScript · Postgres", color: "#60a5fa", r: 4.8, y: 0.4, size: 0.56 },
        { id: "shap", title: "SHAP Explainable AI", sub: "XGBoost · Flask", color: "#c084fc", r: 4.8, y: -0.4, size: 0.54 },
      ];
      const planets: { group: THREE.Group; mesh: THREE.Mesh; baseAngle: number; r: number; y: number }[] = [];
      planetDefs.forEach((p, idx) => {
        const a = (idx / planetDefs.length) * Math.PI * 2;
        const pGroup = new THREE.Group();
        const planet = new THREE.Mesh(
          trackGeo(new THREE.IcosahedronGeometry(p.size, 1)),
          trackMat(new THREE.MeshStandardMaterial({ color: p.color, emissive: p.color, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.45 }))
        );
        pGroup.add(planet);
        const lbl = makeLabelSprite(p.title, p.sub, p.color);
        trackTex(lbl.material.map!);
        trackMat(lbl.material);
        lbl.position.set(0, p.size + 0.65, 0);
        pGroup.add(lbl);

        pGroup.position.set(Math.cos(a) * p.r, p.y, Math.sin(a) * p.r);
        projGroup.add(pGroup);
        planets.push({ group: pGroup, mesh: planet, baseAngle: a, r: p.r, y: p.y });
        interactiveMeshes.push({ mesh: planet, payload: { type: "project", id: p.id } });
      });

      // === STATION 3 (z = -72): 3D TECHNOLOGY GALAXY ===
      const techGroup = new THREE.Group();
      techGroup.position.set(-12.0, 0.2, -72);
      scene.add(techGroup);

      const techItems = [
        { label: "Python", match: "Python", color: "#3b82f6" },
        { label: "React", match: "React", color: "#06b6d4" },
        { label: "Next.js", match: "Next.js", color: "#4f46e5" },
        { label: "FastAPI", match: "FastAPI", color: "#10b981" },
        { label: "Flask", match: "Flask", color: "#6366f1" },
        { label: "Node.js", match: "Node.js", color: "#059669" },
        { label: "TypeScript", match: "TypeScript", color: "#2563eb" },
        { label: "PostgreSQL", match: "PostgreSQL", color: "#0284c7" },
        { label: "Playwright", match: "Playwright", color: "#0d9488" },
        { label: "Pytest", match: "Pytest", color: "#8b5cf6" },
        { label: "Gemini AI", match: "Gemini", color: "#7c3aed" },
        { label: "Tailwind", match: "Tailwind", color: "#0ea5e9" },
      ];
      const techGeo = trackGeo(new THREE.IcosahedronGeometry(0.72, 2));
      const techMeshes: THREE.Mesh[] = [];
      techItems.forEach((item, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const tex = trackTex(makeTechSphereTexture(item.label, item.color));
        const mat = trackMat(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3, metalness: 0.2, flatShading: true }));
        const m = new THREE.Mesh(techGeo, mat);
        m.position.set((col - 1.5) * 2.35, (1 - row) * 1.9, (idx % 2 === 0 ? 0.5 : -0.5));
        techGroup.add(m);
        techMeshes.push(m);
        interactiveMeshes.push({ mesh: m, payload: { type: "tech", id: item.match } });
      });

      // === STATION 4 (z = -98): 3D CONTACT PLANET ===
      const globeGroup = new THREE.Group();
      globeGroup.position.set(11.0, 0.2, -98);
      scene.add(globeGroup);

      const earthTex = trackTex(makeEarthTexture());
      const earth = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(2.05, 36, 36)),
        trackMat(new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.4, metalness: 0.25 }))
      );
      earth.rotation.y = -Math.PI * 0.78;
      globeGroup.add(earth);
      interactiveMeshes.push({ mesh: earth, payload: { type: "contact" } });

      const earthWire = new THREE.Mesh(
        trackGeo(new THREE.IcosahedronGeometry(2.22, 2)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.22 }))
      );
      globeGroup.add(earthWire);

      const earthRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(2.75, 0.03, 16, 80)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45 }))
      );
      earthRing.rotation.x = Math.PI * 0.36;
      earthRing.rotation.y = 0.28;
      globeGroup.add(earthRing);

      // Starfield
      const pCount = isMobile ? 180 : 380;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 48;
        pPos[i * 3 + 1] = Math.random() * 18 - 3;
        pPos[i * 3 + 2] = -Math.random() * 115 + 10;
      }
      const pGeo = trackGeo(new THREE.BufferGeometry());
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = trackMat(new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.12, transparent: true, opacity: 0.7 }));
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

        avatarGroup.rotation.y = Math.sin(t * 0.65) * 0.35;
        avatarGroup.position.y = 1.55 + Math.sin(t * 1.4) * 0.1;
        avatarRing.rotation.x = t * 0.55;
        avatarRing.rotation.y = t * 0.35;

        sunCore.rotation.y = t * 0.25;
        planets.forEach((p) => {
          const a = p.baseAngle + t * 0.12;
          p.group.position.set(Math.cos(a) * p.r, p.y + Math.sin(t + p.baseAngle) * 0.15, Math.sin(a) * p.r);
          p.mesh.rotation.y = t * 0.5;
        });

        techMeshes.forEach((m, idx) => {
          m.rotation.y = t * 0.45 + idx * 0.4;
          m.rotation.x = Math.sin(t + idx) * 0.15;
        });

        earth.rotation.y += 0.0025;
        earthWire.rotation.y -= 0.0015;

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
      aria-label="Interactive 3D Developer Universe Canvas"
      className="fixed inset-0 z-0"
    />
  );
}
