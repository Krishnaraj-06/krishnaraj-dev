"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Lightbulb, Terminal } from "lucide-react";
import { playChimeSound, playClickSound } from "@/utils/sound";

interface Desk3DRoomProps {
  soundEnabled: boolean;
}

const SCREEN_SCREENS = [
  {
    name: "AgentGraph-SE",
    accent: "#8db8ff",
    line1: "FASTAPI · 19 ROUTES · OK",
    line2: "pg_advisory_xact_lock -> 0 races",
    line3: "Neo4j 500-batch · Qdrant 1536d",
  },
  {
    name: "NetSage AI (Cisco)",
    accent: "#ffd84d",
    line1: "CHECKER · 33 RULES · PASS",
    line2: "30 cases · 8 fault domains",
    line3: "HITL Audit: 15 signed traces",
  },
  {
    name: "AttendIQ",
    accent: "#cdeb6a",
    line1: "EXPRESS · 40 ROUTES · LIVE",
    line2: "100m GPS + 5 req/min + Face",
    line3: "Socket.IO rooms · 5/5 tests",
  },
];

function paintMonitorCanvas(
  ctx: CanvasRenderingContext2D,
  screenIndex: number,
  lampOn: boolean
) {
  const s = SCREEN_SCREENS[screenIndex % SCREEN_SCREENS.length];
  ctx.fillStyle = lampOn ? "#14140f" : "#0b0c10";
  ctx.fillRect(0, 0, 512, 288);

  // Subtle screen top chrome bar
  ctx.fillStyle = "#1f2128";
  ctx.fillRect(0, 0, 512, 38);

  const dots = ["#f0533c", "#ffd84d", "#cdeb6a"];
  dots.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 19, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top-right badge pill
  ctx.fillStyle = s.accent;
  ctx.beginPath();
  ctx.roundRect(300, 8, 194, 22, 11);
  ctx.fill();

  ctx.fillStyle = "#14140f";
  ctx.font = "bold 12px monospace";
  ctx.textAlign = "center";
  ctx.fillText(s.name, 397, 23);

  // Terminal lines
  ctx.textAlign = "left";
  ctx.fillStyle = s.accent;
  ctx.font = "bold 20px monospace";
  ctx.fillText("> " + s.line1, 28, 92);

  ctx.fillStyle = "#f4f3ef";
  ctx.font = "17px monospace";
  ctx.fillText(s.line2, 28, 136);

  ctx.fillStyle = "#9ea4b3";
  ctx.font = "16px monospace";
  ctx.fillText(s.line3, 28, 174);

  // Live metrics progress bars
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.roundRect(28, 214, 456, 16, 8);
  ctx.fill();

  ctx.fillStyle = s.accent;
  ctx.beginPath();
  ctx.roundRect(28, 214, 340 + screenIndex * 38, 16, 8);
  ctx.fill();

  ctx.fillStyle = "#9ea4b3";
  ctx.font = "12px monospace";
  ctx.fillText("CI PIPELINE: PASSING · CLICK TO CYCLE", 28, 256);
}

export function Desk3DRoom({ soundEnabled }: Desk3DRoomProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [lampOn, setLampOn] = useState(true);
  const [knocks, setKnocks] = useState(0);
  const [screenIdx, setScreenIdx] = useState(0);

  const stateRef = useRef({ lampOn, screenIdx, knocks });
  useEffect(() => {
    stateRef.current = { lampOn, screenIdx, knocks };
  }, [lampOn, screenIdx, knocks]);

  const drawRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    drawRef.current?.();
  }, [lampOn, screenIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 260;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(3.2, 2.55, 4.15);
    camera.lookAt(0, 0.25, 0);

    // Bright studio daylight lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xe2dfd5, 1.35);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.55);
    sun.position.set(5, 8, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 22;
    scene.add(sun);

    const lampLight = new THREE.PointLight(0xffd84d, 2.8, 7.5);
    lampLight.position.set(-1.55, 1.62, -0.35);
    scene.add(lampLight);

    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // Floor rug accent disc
    const rugMat = new THREE.MeshStandardMaterial({
      color: "#8db8ff",
      roughness: 0.9,
    });
    const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.85, 2.85, 0.04, 48), rugMat);
    rug.position.set(0, -0.95, 0.1);
    rug.receiveShadow = true;
    roomGroup.add(rug);

    // Desk top slab (warm white tabletop)
    const deskTopMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.45,
    });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 2.2), deskTopMat);
    deskTop.position.set(0, 0, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    roomGroup.add(deskTop);

    // Desk frame trim (#14140f ink edge under slab)
    const inkMat = new THREE.MeshStandardMaterial({
      color: "#14140f",
      roughness: 0.6,
    });
    const deskLegs: [number, number][] = [
      [-1.85, -0.88],
      [1.85, -0.88],
      [-1.85, 0.88],
      [1.85, 0.88],
    ];
    deskLegs.forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.95, 16), inkMat);
      leg.position.set(lx, -0.5, lz);
      leg.castShadow = true;
      roomGroup.add(leg);
    });

    // Desk Mat (#e9e7df soft mat)
    const matMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.02, 1.05),
      new THREE.MeshStandardMaterial({ color: "#e5e2d9", roughness: 0.85 })
    );
    matMesh.position.set(0.1, 0.08, 0.35);
    matMesh.receiveShadow = true;
    roomGroup.add(matMesh);

    // Monitor stand + body
    const standStem = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.1), inkMat);
    standStem.position.set(0.05, 0.28, -0.52);
    standStem.castShadow = true;
    roomGroup.add(standStem);

    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.38), inkMat);
    standBase.position.set(0.05, 0.09, -0.45);
    roomGroup.add(standBase);

    const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.32, 0.1), inkMat);
    monitorBody.position.set(0.05, 1.04, -0.45);
    monitorBody.castShadow = true;
    roomGroup.add(monitorBody);

    // Live CanvasTexture Screen
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512;
    screenCanvas.height = 288;
    const screenCtx = screenCanvas.getContext("2d");
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;

    const redrawScreen = () => {
      if (!screenCtx) return;
      paintMonitorCanvas(
        screenCtx,
        stateRef.current.screenIdx,
        stateRef.current.lampOn
      );
      screenTexture.needsUpdate = true;
    };
    drawRef.current = redrawScreen;
    redrawScreen();

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.18, 1.18),
      new THREE.MeshBasicMaterial({ map: screenTexture })
    );
    screenMesh.position.set(0.05, 1.04, -0.395);
    roomGroup.add(screenMesh);

    // Mechanical Keyboard with yellow accent Enter/Esc keys
    const kbBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.06, 0.42),
      new THREE.MeshStandardMaterial({ color: "#f4f3ef", roughness: 0.4 })
    );
    kbBody.position.set(0.02, 0.11, 0.35);
    kbBody.castShadow = true;
    roomGroup.add(kbBody);

    const accentKeyMat = new THREE.MeshStandardMaterial({
      color: "#ffd84d",
      roughness: 0.4,
    });
    const escKey = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.09), accentKeyMat);
    escKey.position.set(-0.46, 0.15, 0.23);
    roomGroup.add(escKey);

    const spaceBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.04, 0.09),
      new THREE.MeshStandardMaterial({ color: "#8db8ff", roughness: 0.4 })
    );
    spaceBar.position.set(0.02, 0.15, 0.47);
    roomGroup.add(spaceBar);

    // Pink Ceramic Coffee Mug
    const mugMat = new THREE.MeshStandardMaterial({
      color: "#f5a9cb",
      roughness: 0.35,
    });
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.28, 24), mugMat);
    mug.position.set(1.25, 0.21, 0.36);
    mug.castShadow = true;
    roomGroup.add(mug);

    // Articulated Desk Lamp (Left side)
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 24), inkMat);
    lampBase.position.set(-1.55, 0.09, -0.45);
    roomGroup.add(lampBase);

    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 12), inkMat);
    lampArm.position.set(-1.55, 0.75, -0.42);
    lampArm.rotation.z = -0.15;
    roomGroup.add(lampArm);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.25, 0.32, 24),
      new THREE.MeshStandardMaterial({ color: "#ffd84d", roughness: 0.4 })
    );
    lampShade.position.set(-1.38, 1.4, -0.36);
    lampShade.rotation.z = -0.45;
    lampShade.castShadow = true;
    roomGroup.add(lampShade);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: "#fff7cc",
      emissive: new THREE.Color("#ffd84d"),
      emissiveIntensity: 1.1,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), bulbMat);
    bulb.position.set(-1.33, 1.28, -0.34);
    roomGroup.add(bulb);

    // Mini Succulent Plant (Right corner)
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.12, 0.24, 20),
      new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.5 })
    );
    pot.position.set(1.58, 0.19, -0.48);
    pot.castShadow = true;
    roomGroup.add(pot);

    const leafMat = new THREE.MeshStandardMaterial({
      color: "#cdeb6a",
      roughness: 0.55,
    });
    const leafPositions: [number, number, number][] = [
      [1.58, 0.38, -0.48],
      [1.49, 0.34, -0.45],
      [1.66, 0.34, -0.52],
    ];
    leafPositions.forEach(([px, py, pz]) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 16), leafMat);
      leaf.position.set(px, py, pz);
      roomGroup.add(leaf);
    });

    // Pointer hover tilt
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let time = 0;
    let last = performance.now();
    let knockBump = 0;
    let prevKnocks = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!reducedMotion) {
        time += dt;
      }

      if (stateRef.current.knocks !== prevKnocks) {
        prevKnocks = stateRef.current.knocks;
        knockBump = 1;
      }
      knockBump *= 0.88;

      pointer.sx += (pointer.x - pointer.sx) * 0.07;
      pointer.sy += (pointer.y - pointer.sy) * 0.07;

      lampLight.intensity = stateRef.current.lampOn ? 3.2 : 0.0;
      bulbMat.emissiveIntensity = stateRef.current.lampOn ? 1.2 : 0.05;

      roomGroup.rotation.y =
        -0.18 + pointer.sx * 0.14 + Math.sin(time * 0.6) * 0.03;
      roomGroup.rotation.x = pointer.sy * 0.06;
      roomGroup.position.y =
        -0.1 + knockBump * 0.12 + Math.sin(time * 1.1) * 0.025;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      screenTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleKnock = () => {
    playChimeSound(soundEnabled);
    setKnocks((k) => k + 1);
    setScreenIdx((i) => (i + 1) % SCREEN_SCREENS.length);
  };

  const handleLamp = () => {
    playClickSound(soundEnabled, lampOn ? 380 : 620);
    setLampOn((l) => !l);
  };

  return (
    <div className="mx-auto mt-6 max-w-2xl">
      <div className="relative overflow-hidden rounded-[24px] border-2 border-[#14140f] bg-[var(--bg-surface)] px-4 pt-3.5 pb-2 shadow-[4px_5px_0_#14140f] sm:px-5">
        {/* Compact Interactive Room Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleKnock}
              className="chunk chunk-yellow inline-flex h-8 items-center gap-1.5 px-3 text-[11px]"
            >
              <span>{knocks === 0 ? "Knock knock!" : `Knock x${knocks}`}</span>
            </button>
            <span className="font-[family-name:var(--font-hand)] text-base text-[var(--text-secondary)] sm:text-lg">
              {knocks === 0 ? "click desk to switch screens" : SCREEN_SCREENS[screenIdx].name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled, 580);
                setScreenIdx((i) => (i + 1) % SCREEN_SCREENS.length);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              <Terminal className="h-3 w-3 text-[#2563eb]" aria-hidden="true" />
              <span>{SCREEN_SCREENS[screenIdx].name}</span>
            </button>

            <button
              type="button"
              onClick={handleLamp}
              aria-label={lampOn ? "Turn off 3D desk lamp" : "Turn on 3D desk lamp"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full border-2 border-[#14140f] px-2.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold transition-colors ${
                lampOn
                  ? "bg-[#ffd84d] text-[#14140f]"
                  : "bg-[#14140f] text-[#f4f3ef]"
              }`}
            >
              <Lightbulb className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">{lampOn ? "Lamp On" : "Lamp Off"}</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Three.js Workstation Stage */}
        <div
          ref={mountRef}
          onClick={() => {
            playClickSound(soundEnabled, 560);
            setScreenIdx((i) => (i + 1) % SCREEN_SCREENS.length);
          }}
          className="mt-1 h-[220px] w-full cursor-pointer sm:h-[250px]"
        />
      </div>
    </div>
  );
}
