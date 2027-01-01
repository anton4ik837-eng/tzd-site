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

  // Parts that tear sideways during idle glitch bursts (millimetres in model space).
  const glitchParts = [];
  const eyeParts = [];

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
        let amp = 0;
        if (/^TZD_Clyde_Slice/.test(n)) amp = 5.0;
        else if (/^TZD_Pink_Slash/.test(n)) amp = 3.4;
        else if (/^TZD_Diag_Slash/.test(n)) amp = 2.4;
        else if (/^TZD_Barcode/.test(n)) amp = 1.8;
        if (amp) glitchParts.push({ mesh: child, baseX: child.position.x, amp });
        if (n === "TZD_Eye_L" || n === "TZD_Eye_R") {
          child.geometry.computeBoundingBox();
          const bb = child.geometry.boundingBox;
          eyeParts.push({
            mesh: child,
            baseY: child.position.y,
            centerY: (bb.min.y + bb.max.y) / 2,
          });
        }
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

  const startedAt = performance.now() / 1000;
  let nextBlinkAt = 2.4;
  let blinkAt = -1;
  let nextBurstAt = 1.5;
  let burstAt = -1;
  let burstId = 0;
  let rotX = 0;
  let rotY = 0;
  let rotZ = 0;
  const scaleTarget = new THREE.Vector3();
  const DEG = THREE.MathUtils.degToRad;

  function tick() {
    requestAnimationFrame(tick);
    const now = performance.now() / 1000 - startedAt;

    // Slow idle sway when nobody points at the tile; cursor tilt takes over on hover.
    const idleX = Math.sin(now * 0.62 + 0.4) * DEG(2.2);
    const idleY = Math.sin(now * 0.47) * DEG(3.4);
    const idleZ = Math.sin(now * 0.55 + 1.1) * DEG(1.3);
    const k = reduceMotion ? 0.25 : 0.12;
    const rx = reduceMotion ? 0 : (hover ? targetX : idleX);
    const ry = reduceMotion ? 0 : (hover ? targetY : idleY);
    const rz = reduceMotion ? 0 : (hover ? targetZ : idleZ);
    rotX += (rx - rotX) * k;
    rotY += (ry - rotY) * k;
    rotZ += (rz - rotZ) * k;

    // Blink: Clyde's eyes squash for a couple of frames every few seconds.
    let eyeScale = 1;
    if (!reduceMotion) {
      if (blinkAt < 0 && now >= nextBlinkAt) blinkAt = now;
      if (blinkAt >= 0) {
        const bt = now - blinkAt;
        if (bt < 0.055) eyeScale = 0.12;
        if (bt >= 0.12) { blinkAt = -1; nextBlinkAt = now + 2.6 + Math.random() * 3.6; }
      }
    }
    for (const e of eyeParts) {
      e.mesh.scale.y = eyeScale;
      e.mesh.position.y = e.baseY + e.centerY * (1 - eyeScale);
    }

    // Periodic slice glitch: individual model parts shift sideways in hard
    // steps for ~0.24 s, then snap back to the monolith.
    if (!reduceMotion) {
      if (burstAt < 0 && now >= nextBurstAt) { burstAt = now; burstId += 1; }
      if (burstAt >= 0 && now - burstAt >= 0.24) {
        burstAt = -1;
        nextBurstAt = now + 2.8 + Math.random() * 2.6;
      }
    }
    const glitching = burstAt >= 0;
    let joltX = 0;
    let joltY = 0;
    let joltZ = 0;
    for (let i = 0; i < glitchParts.length; i++) {
      const p = glitchParts[i];
      if (!glitching) { p.mesh.position.x = p.baseX; continue; }
      const step = Math.floor((now - burstAt) * 24);
      let h = (burstId * 7919 + i * 131 + step * 977) >>> 0;
      h ^= h << 13; h >>>= 0; h ^= h >> 17; h ^= h << 5; h >>>= 0;
      const r = (h % 1000) / 1000;
      const dir = (i % 2 === 0) ? 1 : -1;
      p.mesh.position.x = p.baseX + dir * p.amp * (0.35 + 0.65 * r);
    }
    if (glitching) {
      const step = Math.floor((now - burstAt) * 24);
      const g = ((burstId * 3571 + step * 7919) >>> 0) % 100;
      joltZ = DEG((g / 100 - 0.5) * 2.4);
      joltY = DEG(((g * 37) % 100 / 100 - 0.5) * 1.6);
    }
    group.rotation.set(rotX + joltX, rotY + joltY, rotZ + joltZ);

    const target = hover ? 1.04 : 1.0;
    group.scale.lerp(scaleTarget.set(target, target, target), 0.1);
    renderer.render(scene, camera);
  }
  tick();
}
