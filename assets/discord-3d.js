import * as THREE from "./three.module.min.js";
import { OBJLoader } from "./OBJLoader.js";

const INVITE = "https://discord.gg/pVczcAMk8";
const PINK = 0xff006e;
const OBSIDIAN = 0x141218;
const OFFWHITE = 0xece8e1;

export function createTzdDiscord3D(container) {
  if (!container) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth || 320, container.clientHeight || 320);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-label", "3D значок Discord TZD — присоединиться к серверу");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 2000);
  camera.position.set(0, 0, 225);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(90, 120, 150);
  scene.add(key);
  const fill = new THREE.DirectionalLight(OFFWHITE, 1.1);
  fill.position.set(-40, 40, 180);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(OFFWHITE, 0.85);
  rim.position.set(-120, 30, -90);
  scene.add(rim);
  const glow = new THREE.PointLight(PINK, 14000, 420);
  glow.position.set(-70, -60, 70);
  scene.add(glow);

  const group = new THREE.Group();
  scene.add(group);

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x26222d, roughness: 0.3, metalness: 0.45,
  });
  const glitchMat = new THREE.MeshStandardMaterial({
    color: PINK, emissive: 0x5c0028, roughness: 0.26, metalness: 0.25,
  });

  // Load the SolidCraft-authored CAD model (exported as OBJ with TZD colors)
  const loader = new OBJLoader();
  loader.load(
    new URL("./tzd_discord.obj", import.meta.url).href,
    (obj) => {
      obj.traverse((child) => {
        if (!child.isMesh) return;
        child.material = child.name.startsWith("TZD_Glitch") ? glitchMat : baseMat;
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(child.geometry, 28),
          new THREE.LineBasicMaterial({ color: OFFWHITE, transparent: true, opacity: 0.2 })
        );
        child.add(edges);
      });
      obj.position.set(0, 0, -6.2);
      group.add(obj);
    },
    undefined,
    (err) => console.error("TZD 3D model load failed", err)
  );

  // Brand ring + segmented rail behind the badge
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(64, 0.7, 8, 96),
    new THREE.MeshBasicMaterial({ color: PINK, transparent: true, opacity: 0.85 })
  );
  ring.position.z = -10;
  group.add(ring);
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 112, 2.6),
    new THREE.MeshBasicMaterial({ color: PINK })
  );
  rail.position.set(-76, 0, -8);
  group.add(rail);
  for (let i = -1; i <= 1; i++) {
    const cut = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 6, 2.8),
      new THREE.MeshBasicMaterial({ color: 0x0a0a0d })
    );
    cut.position.set(-76, i * 36, -7.5);
    group.add(cut);
  }
  group.rotation.y = -0.32;

  // Drag to rotate; click (without drag) opens the Discord invite
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastY = 0;
  const el = renderer.domElement;
  el.style.cursor = "pointer";
  el.style.touchAction = "none";

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    moved += Math.abs(dx) + Math.abs(dy);
    group.rotation.y += dx * 0.009;
    group.rotation.x = Math.max(-0.55, Math.min(0.55, group.rotation.x + dy * 0.006));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  el.addEventListener("pointerup", (e) => {
    dragging = false;
    try { el.releasePointerCapture(e.pointerId); } catch (_) {}
    if (moved < 8) window.open(INVITE, "_blank", "noopener,noreferrer");
  });
  el.addEventListener("pointercancel", () => { dragging = false; });

  const resize = () => {
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 320;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", resize);
  resize();

  let hover = false;
  container.addEventListener("pointerenter", () => { hover = true; });
  container.addEventListener("pointerleave", () => { hover = false; });

  function tick() {
    requestAnimationFrame(tick);
    if (!dragging) {
      if (reduceMotion) {
        group.rotation.y += (-0.28 - group.rotation.y) * 0.05;
      } else {
        // Gentle oscillation around the front view: never turn the flat badge edge-on.
        const sway = -0.28 + 0.3 * Math.sin(performance.now() * 0.00075);
        group.rotation.y += (sway - group.rotation.y) * 0.02;
        group.rotation.x += (0 - group.rotation.x) * 0.02;
      }
    }
    const target = hover ? 1.06 : 1.0;
    group.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
    renderer.render(scene, camera);
  }
  tick();
}
