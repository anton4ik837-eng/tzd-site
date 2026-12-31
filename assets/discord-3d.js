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
  // All three axes react to cursor position inside the hitbox, each within +/-20 deg.
  const MAX_TILT = THREE.MathUtils.degToRad(20);
  let targetX = 0;
  let targetY = 0;
  let targetZ = 0;
  const el = renderer.domElement;
  el.style.cursor = "pointer";

  container.addEventListener("pointermove", (e) => {
    const r = container.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    targetY = nx * MAX_TILT;
    targetX = ny * MAX_TILT;
    targetZ = -nx * MAX_TILT;
  });
  container.addEventListener("pointerleave", () => {
    hover = false;
    targetX = 0;
    targetY = 0;
    targetZ = 0;
  });
  container.addEventListener("click", () => {
    window.open(INVITE, "_blank", "noopener,noreferrer");
  });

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

  function tick() {
    requestAnimationFrame(tick);
    const k = reduceMotion ? 0 : 0.12;
    group.rotation.x += ((reduceMotion ? 0 : targetX) - group.rotation.x) * k;
    group.rotation.y += ((reduceMotion ? 0 : targetY) - group.rotation.y) * k;
    group.rotation.z += ((reduceMotion ? 0 : targetZ) - group.rotation.z) * k;
    const target = hover ? 1.04 : 1.0;
    group.scale.lerp(new THREE.Vector3(target, target, target), 0.1);
    renderer.render(scene, camera);
  }
  tick();
}
