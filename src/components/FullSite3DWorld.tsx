"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type Selected3DObject =
  | { type: "workspace" }
  | { type: "milestone"; id: string }
  | { type: "project"; id: string }
  | { type: "contact" };

interface FullSite3DWorldProps {
  inspectMode: boolean;
  targetZone: number | null;
  onSelectObject?: (obj: Selected3DObject) => void;
}

function makeSpaceSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#030614");
  grad.addColorStop(0.5, "#080d26");
  grad.addColorStop(1, "#0e1538");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHoloCardTexture(title: string, subtitle: string, accent = "#38bdf8"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0b1128";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 512, 14);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 316);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 34px system-ui, sans-serif";
  ctx.fillText(title, 32, 108);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "22px system-ui, sans-serif";
  ctx.fillText(subtitle, 32, 158);

  ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
  ctx.fillRect(32, 210, 230, 46);
  ctx.fillStyle = accent;
  ctx.font = "bold 19px monospace";
  ctx.fillText("CLICK TO INSPECT", 48, 240);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCodeMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#060a18";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = "#111936";
  ctx.fillRect(0, 0, 512, 36);

  ["#ef4444", "#f59e0b", "#10b981"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 18, 5, 0, Math.PI * 2);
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
    ctx.fillRect(32, 66 + i * 32, l.w, 12);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function FullSite3DWorld({
  inspectMode,
  targetZone,
  onSelectObject,
}: FullSite3DWorldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inspectRef = useRef(inspectMode);
  const zoneRef = useRef(targetZone);
  const selectRef = useRef(onSelectObject);

  useEffect(() => {
    inspectRef.current = inspectMode;
  }, [inspectMode]);

  useEffect(() => {
    zoneRef.current = targetZone;
  }, [targetZone]);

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
      scene.fog = new THREE.FogExp2(0x060a1d, 0.015);

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 150);
      camera.position.set(0, 1.5, 8.2);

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
      controls.enabled = inspectRef.current;
      controls.minDistance = 4;
      controls.maxDistance = 46;

      // Electric Blue, Violet & Cyan Lighting
      scene.add(new THREE.AmbientLight(0xc7d2fe, 0.9));
      const blueLight = new THREE.DirectionalLight(0x3b82f6, 2.2);
      blueLight.position.set(10, 14, 10);
      scene.add(blueLight);
      const violetLight = new THREE.DirectionalLight(0x8b5cf6, 1.8);
      violetLight.position.set(-12, 8, -8);
      scene.add(violetLight);
      const cyanPoint = new THREE.PointLight(0x06b6d4, 2.5, 25);
      cyanPoint.position.set(3, 2, 2);
      scene.add(cyanPoint);

      // Futuristic Cyber-Grid Floor
      const grid = new THREE.GridHelper(130, isMobile ? 40 : 65, 0x3b82f6, 0x1e293b);
      grid.position.y = -2.2;
      scene.add(grid);

      const interactiveMeshes: { mesh: THREE.Object3D; payload: Selected3DObject }[] = [];

      // --- ZONE 0 (z = 0): 3D Developer Workstation + Avatar Medallion ---
      const heroGroup = new THREE.Group();
      scene.add(heroGroup);

      const desk = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(4.4, 0.16, 2.1)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.6 }))
      );
      desk.position.set(3.1, -0.9, 0);
      heroGroup.add(desk);
      interactiveMeshes.push({ mesh: desk, payload: { type: "workspace" } });

      const screenTex = trackTex(makeCodeMonitorTexture());
      [-0.85, 0.85].forEach((offsetX, idx) => {
        const monitor = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(1.5, 0.92, 0.08)),
          trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.7 }))
        );
        monitor.position.set(3.1 + offsetX, -0.1, -0.35);
        monitor.rotation.y = idx === 0 ? 0.18 : -0.18;
        heroGroup.add(monitor);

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
        trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x1d4ed8, emissiveIntensity: 0.25 }))
      );
      keyboard.position.set(3.1, -0.78, 0.45);
      heroGroup.add(keyboard);

      // Upright 3D GitHub Avatar Medallion
      const avatarGroup = new THREE.Group();
      avatarGroup.position.set(3.1, 1.55, 0.15);
      heroGroup.add(avatarGroup);

      const loader = new THREE.TextureLoader();
      const avatarTex = trackTex(loader.load("/avatar.png"));
      avatarTex.colorSpace = THREE.SRGBColorSpace;

      const avatarRim = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.95, 0.06, 16, 48)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4, metalness: 0.7, roughness: 0.2 }))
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
        trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x6d28d9, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.2 }))
      );
      avatarGroup.add(avatarRing);

      // --- ZONE 1 (z = -14): 3D Career Journey Monoliths ---
      const expGroup = new THREE.Group();
      expGroup.position.set(-4.2, 0.2, -14);
      scene.add(expGroup);

      const milestones = [
        { id: "ropods", title: "ROPODS Intern", sub: "AI & QA Automation", color: "#38bdf8" },
        { id: "parul", title: "Parul University", sub: "B.Tech CSE · 7.26 CGPA", color: "#a78bfa" },
        { id: "codegnan", title: "Codegnan Winner", sub: "Team Lead · KisanDirect", color: "#22d3ee" },
      ];
      milestones.forEach((ms, i) => {
        const tex = trackTex(makeHoloCardTexture(ms.title, ms.sub, ms.color));
        const sideMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        const faceMat = trackMat(new THREE.MeshBasicMaterial({ map: tex }));
        const card = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.4, 1.45, 0.1)),
          [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]
        );
        const angle = (i - 1) * 0.45;
        card.position.set(Math.sin(angle) * 2.8, (i - 1) * 1.15, Math.cos(angle) * 2.0);
        card.rotation.y = -angle * 0.5;
        expGroup.add(card);
        interactiveMeshes.push({ mesh: card, payload: { type: "milestone", id: ms.id } });
      });

      // --- ZONE 2 (z = -28): 3D Project Universe Planets & Displays ---
      const projGroup = new THREE.Group();
      projGroup.position.set(0, 0.4, -28);
      scene.add(projGroup);

      const projDefs = [
        { id: "careerpilot", title: "CareerPilot AI", sub: "FastAPI · React · Playwright", color: "#38bdf8" },
        { id: "resumebuilder", title: "ResumeBuilder AI", sub: "ATS 1-Page PDF Agent", color: "#8b5cf6" },
        { id: "kisandirect", title: "KisanDirect", sub: "Hackathon Winner · Flask", color: "#10b981" },
        { id: "stocksense", title: "StockSense India", sub: "2,360+ NSE · Gemini AI", color: "#3b82f6" },
        { id: "voiceweaver", title: "VoiceWeaver v2", sub: "Node.js · Neural TTS · OCR", color: "#a78bfa" },
        { id: "consistrack", title: "ConsisTrack", sub: "React Native · Kotlin", color: "#06b6d4" },
        { id: "careweave", title: "CareWeave HMS", sub: "TypeScript · PostgreSQL", color: "#38bdf8" },
        { id: "shap", title: "SHAP Explainable AI", sub: "XGBoost · Flask", color: "#8b5cf6" },
      ];
      projDefs.forEach((p, idx) => {
        const tex = trackTex(makeHoloCardTexture(p.title, p.sub, p.color));
        const sideMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        const faceMat = trackMat(new THREE.MeshBasicMaterial({ map: tex }));
        const mesh = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(2.2, 1.38, 0.1)),
          [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]
        );
        const a = (idx / projDefs.length) * Math.PI * 2;
        mesh.position.set(Math.cos(a) * 6.4, Math.sin(idx * 1.1) * 0.85, Math.sin(a) * 6.4);
        mesh.lookAt(0, 0.4, 0);
        projGroup.add(mesh);
        interactiveMeshes.push({ mesh, payload: { type: "project", id: p.id } });
      });

      // --- ZONE 3 (z = -42): 3D Technology Galaxy ---
      const skillGroup = new THREE.Group();
      skillGroup.position.set(3.8, 0.3, -42);
      scene.add(skillGroup);

      const polyColors = [0x3b82f6, 0x8b5cf6, 0x06b6d4, 0x10b981, 0x6366f1];
      const polyCount = isMobile ? 6 : 10;
      for (let i = 0; i < polyCount; i++) {
        const geo = trackGeo(
          i % 2 === 0 ? new THREE.IcosahedronGeometry(0.42, 0) : new THREE.OctahedronGeometry(0.45, 0)
        );
        const mat = trackMat(
          new THREE.MeshStandardMaterial({
            color: polyColors[i % polyColors.length],
            emissive: polyColors[i % polyColors.length],
            emissiveIntensity: 0.25,
            roughness: 0.25,
            metalness: 0.5,
          })
        );
        const m = new THREE.Mesh(geo, mat);
        const a = (i / polyCount) * Math.PI * 2;
        m.position.set(Math.cos(a) * 3.1, Math.sin(a * 2) * 1.1, Math.sin(a) * 3.1);
        skillGroup.add(m);
      }

      // --- ZONE 4 (z = -56): 3D Contact Planet (Earth + India/Hyderabad Beacon) ---
      const globeGroup = new THREE.Group();
      globeGroup.position.set(-2.6, 0.3, -56);
      scene.add(globeGroup);

      const globeCore = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(1.72, isMobile ? 20 : 32, isMobile ? 20 : 32)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.3 }))
      );
      globeGroup.add(globeCore);

      const globeWire = new THREE.Mesh(
        trackGeo(new THREE.IcosahedronGeometry(1.96, 2)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.5 }))
      );
      globeGroup.add(globeWire);
      interactiveMeshes.push({ mesh: globeCore, payload: { type: "contact" } });

      // Glowing Hyderabad Beacon
      const hydBeacon = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.14, 16, 16)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x10b981 }))
      );
      hydBeacon.position.set(1.1, 0.82, 1.12);
      globeGroup.add(hydBeacon);

      // Ambient Starfield Particles
      const pCount = isMobile ? 120 : 280;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 42;
        pPos[i * 3 + 1] = Math.random() * 16 - 2;
        pPos[i * 3 + 2] = -Math.random() * 72 + 8;
      }
      const pGeo = trackGeo(new THREE.BufferGeometry());
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = trackMat(new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.12, transparent: true, opacity: 0.65 }));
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

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let mouseX = 0;
      let mouseY = 0;

      const onPointerMove = (e: PointerEvent) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointerMove);

      const onClick = (e: MouseEvent) => {
        if (!inspectRef.current) return;
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes.map((m) => m.mesh), false);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const found = interactiveMeshes.find((m) => m.mesh === hitObj);
          if (found) {
            selectRef.current?.(found.payload);
          }
        }
      };
      renderer.domElement.addEventListener("click", onClick);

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
      const targetPos = new THREE.Vector3();
      const targetLook = new THREE.Vector3();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (isHidden) return;

        const t = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;

        avatarGroup.rotation.y = Math.sin(t * 0.65) * 0.35;
        avatarGroup.position.y = 1.55 + Math.sin(t * 1.4) * 0.1;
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

          if (!reducedMotion) {
            targetPos.x += mouseX * 0.55;
            targetPos.y -= mouseY * 0.3;
          }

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
        document.removeEventListener("visibilitychange", onVisibilityChange);
        renderer?.domElement.removeEventListener("click", onClick);
        renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
        controls?.dispose();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback if WebGL unavailable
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
