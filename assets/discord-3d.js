import * as THREE from "./three.module.min.js";
import { OBJLoader } from "./OBJLoader.js";

const INVITE = "https://discord.gg/pVczcAMk8";
const PINK = 0xff006e;
const OBSIDIAN = 0x0a0a0d;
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
  camera.position.set(0, 0, 195);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(80, 110, 150);
  scene.add(key);
  const fill = new THREE.DirectionalLight(OFFWHITE, 0.75);
  fill.position.set(-60, 30, 170);
  scene.add(fill);
  const pinkLight = new THREE.PointLight(PINK, 6000, 320);
  pinkLight.position.set(-70, -60, 80);
  scene.add(pinkLight);

  const group = new THREE.Group();
  scene.add(group);

  const tileMat = new THREE.MeshStandardMaterial({
    color: OFFWHITE, roughness: 0.42, metalness: 0.05,
  });
  const clydeMat = new THREE.MeshStandardMaterial({
    color: OBSIDIAN, roughness: 0.35, metalness: 0.18,
  });
  const glitchMat = new THREE.MeshStandardMaterial({
    color: PINK, emissive: 0x4a0022, roughness: 0.3, metalness: 0.1,
  });

  // Load the SolidCraft-authored monolithic rounded-square Discord tile
  const loader = new OBJLoader();
  loader.load(
    new URL("./tzd_discord.obj", import.meta.url).href,
    (obj) => {
      obj.traverse((child) => {
        if (!child.isMesh) return;
        const n = child.name;
        const isDark = n.startsWith("TZD_Clyde") || /TZD_Barcode[246]/.test(n);
        const isPink = n.startsWith("TZD_Pink") || n.startsWith("TZD_Diag") || /TZD_Barcode[1357]/.test(n);
        child.material = isPink ? glitchMat : isDark ? clydeMat : tileMat;
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(child.geometry, 28),
          new THREE.LineBasicMaterial({ color: child.name.startsWith("TZD_Tile") ? PINK : OFFWHITE,
                                       transparent: true, opacity: 0.18 })
        );
        child.add(edges);
      });
      obj.position.set(0, 0, -7.7);
      group.add(obj);
    },
    undefined,
    (err) => console.error("TZD 3D model load failed", err)
  );
  group.rotation.y = -0.28;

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
