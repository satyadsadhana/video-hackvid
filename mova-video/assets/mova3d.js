// MOVA 3D stage: Pak Budi (weak side = RIGHT, i.e. -X) doing clasped-hand reaching in his living room,
// a smartphone on a stand at his right side, an optional standing companion, and the 33 MediaPipe
// landmarks projected onto a 2D overlay. Everything is a pure function of the state passed to render().
import * as THREE from "./lib/three.module.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
export const D2R = Math.PI / 180;
const UPPER = 0.3, FORE = 0.265, ARM = UPPER + FORE;

export const CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10],
  [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19],
  [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20],
  [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28],
  [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32],
];

// reach curve of one repetition: 0 -> 1 -> 0
export const rep = (ph) => 0.5 - 0.5 * Math.cos(2 * Math.PI * ph);

function ik(S, W, pole) {
  const d = clamp(S.distanceTo(W), Math.abs(UPPER - FORE) + 1e-3, ARM - 1e-3);
  const e = W.clone().sub(S).normalize();
  const cosA = clamp((UPPER * UPPER + d * d - FORE * FORE) / (2 * UPPER * d), -1, 1);
  const sinA = Math.sqrt(1 - cosA * cosA);
  const n = pole.clone().sub(e.clone().multiplyScalar(pole.dot(e))).normalize();
  const elbow = S.clone().add(e.clone().multiplyScalar(UPPER * cosA)).add(n.multiplyScalar(UPPER * sinA));
  const wrist = S.clone().add(e.multiplyScalar(d));
  return { elbow, wrist };
}

// Joint positions. ph = phase within a rep (0..1).
// lean: forward trunk lean in DEGREES at the peak of the rep (positive = forward, negative = back).
// shrug: extra height of the weak (right) shoulder in metres at the peak.
export function pose(ex, ph, opt = {}) {
  const r = rep(ph);
  const leanDeg = (opt.lean ?? 0) * r;
  const shrug = (opt.shrug ?? 0) * r;
  const twist = ex === "side" ? 0.45 * Math.sin(2 * Math.PI * ph) : 0; // the trunk turns with the side sweep
  const lat = (opt.lateral ?? 0) * Math.sin(2 * Math.PI * ph) * D2R;
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(leanDeg * D2R, twist, -lat, "YXZ"));
  const T = (v) => v.clone().applyQuaternion(q);
  const hipC = V(0, 0.52, 0);
  const shC = hipC.clone().add(T(V(0, 0.5, 0)));
  const shR = shC.clone().add(T(V(-0.19, shrug, 0))); // weak side (right) = -X
  const shL = shC.clone().add(T(V(0.19, 0, 0)));
  const head = shC.clone().add(T(V(0, 0.16, 0.02)));

  let P;
  if (ex === "overhead") {
    const th = (14 + 78 * r) * D2R;
    P = shC.clone().add(V(0, -Math.cos(th), Math.sin(th)).multiplyScalar(0.5));
  } else if (ex === "forward") {
    // clasped hands rest little-finger-down on the towel and slide it along the table; leaning adds reach
    P = V(0, 0.815, 0.3 + 0.2 * r + Math.sin(leanDeg * D2R) * 0.5);
  } else {
    // side-to-side: the clasped hands sweep round the body at chest height, about ±55° each way
    const a = 0.95 * Math.sin(2 * Math.PI * ph);
    P = V(shC.x + 0.42 * Math.sin(a), shC.y - 0.1, shC.z + 0.42 * Math.cos(a));
  }
  const hw = 0.016; // hands clasped (fingers interlaced), palms together
  // the two wrists sit either side of the reach line (its "left" is +X when reaching straight ahead)
  const reach = P.clone().sub(shC); reach.y = 0; reach.normalize();
  const side = V(0, 1, 0).cross(reach).normalize();
  const R = ik(shR, P.clone().addScaledVector(side, -hw), V(-0.8, -1, -0.15));
  const L = ik(shL, P.clone().addScaledVector(side, hw), V(0.8, -1, -0.15));
  return { hipC, shC, shL, shR, head, q, elL: L.elbow, elR: R.elbow, wrL: L.wrist, wrR: R.wrist, P, ex, r, leanDeg };
}

export function lerpPose(a, b, k) {
  const o = {};
  for (const key of Object.keys(a)) {
    if (a[key] instanceof THREE.Vector3) o[key] = a[key].clone().lerp(b[key], k);
    else if (a[key] instanceof THREE.Quaternion) o[key] = a[key].clone().slerp(b[key], k);
    else if (typeof a[key] === "number") o[key] = a[key] + (b[key] - a[key]) * k;
    else o[key] = k < 0.5 ? a[key] : b[key];
  }
  return o;
}

// 33 MediaPipe landmarks (index 11 = left shoulder, 12 = right shoulder, ...)
export function landmarks(p) {
  const T = (v) => v.clone().applyQuaternion(p.q);
  const NODQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.14, 0, 0));
  const qh = p.q.clone().multiply(NODQ);
  const hc = p.head.clone().add(T(V(0, 0.03, 0))); // head centre, as placed in placeBody
  const H = (x, y, z) => hc.clone().add(V(x, y, z).applyQuaternion(qh));
  const lm = new Array(33);
  // matches the face built in buildHead (eyes at y 0.004, nose tip y -0.031, mouth y -0.061)
  lm[0] = H(0, -0.031, 0.108);
  lm[1] = H(0.024, 0.004, 0.096); lm[2] = H(0.036, 0.004, 0.093); lm[3] = H(0.048, 0.004, 0.086);
  lm[4] = H(-0.024, 0.004, 0.096); lm[5] = H(-0.036, 0.004, 0.093); lm[6] = H(-0.048, 0.004, 0.086);
  lm[7] = H(0.094, -0.012, -0.006); lm[8] = H(-0.094, -0.012, -0.006);
  lm[9] = H(0.014, -0.06, 0.09); lm[10] = H(-0.014, -0.06, 0.09);
  lm[11] = p.shL; lm[12] = p.shR; lm[13] = p.elL; lm[14] = p.elR; lm[15] = p.wrL; lm[16] = p.wrR;
  const hand = (w, el, side) => {
    const d = w.clone().sub(el).normalize().multiplyScalar(0.07);
    return [w.clone().add(d).add(V(0.02 * side, -0.01, 0)), w.clone().add(d).add(V(-0.005 * side, 0.01, 0)), w.clone().add(d.clone().multiplyScalar(0.5)).add(V(-0.02 * side, 0.025, 0))];
  };
  [lm[17], lm[19], lm[21]] = hand(p.wrL, p.elL, 1);
  [lm[18], lm[20], lm[22]] = hand(p.wrR, p.elR, -1);
  lm[23] = p.hipC.clone().add(V(0.1, 0, 0)); lm[24] = p.hipC.clone().add(V(-0.1, 0, 0));
  lm[25] = V(0.12, 0.53, 0.44); lm[26] = V(-0.12, 0.53, 0.44);
  lm[27] = V(0.12, 0.09, 0.48); lm[28] = V(-0.12, 0.09, 0.48);
  lm[29] = V(0.12, 0.03, 0.43); lm[30] = V(-0.12, 0.03, 0.43);
  lm[31] = V(0.12, 0.02, 0.6); lm[32] = V(-0.12, 0.02, 0.6);
  return lm;
}

export function metrics(p) {
  const mid = p.wrL.clone().add(p.wrR).multiplyScalar(0.5);
  return {
    reach: (mid.z - p.shC.z + Math.sin(p.leanDeg * D2R) * 0.5) / ARM, // relative to the upright shoulder
    lean: p.leanDeg,
  };
}

// Camera presets. Side views sit on Pak Budi's RIGHT (-X) so he faces screen-right (as in wireframe D5).
export const CAMS = {
  hero: { pos: V(-2.2, 1.6, 2.7), look: V(-0.2, 0.92, -0.05), fov: 33 },
  hero2: { pos: V(-2.55, 1.1, 1.05), look: V(0, 0.83, 0.0), fov: 30 },
  heroWide: { pos: V(2.9, 1.6, 3.4), look: V(-0.4, 0.85, 0.1), fov: 34 },
  side: { pos: V(-3.3, 1.0, 1.1), look: V(0, 0.8, 0.95), fov: 30 }, // person sits screen-left of centre
  sideC: { pos: V(-3.0, 1.0, 0.3), look: V(0, 0.8, 0.3), fov: 30 },
  front: { pos: V(0.75, 1.0, 3.5), look: V(0.75, 0.8, 0.1), fov: 30 },
  frontC: { pos: V(0, 1.0, 3.3), look: V(0, 0.8, 0.1), fov: 30 },
  // the smartphone on its stand and its point of view
  phoneBack: { pos: V(-2.75, 1.02, 0.34), look: V(0, 0.9, 0.34), fov: 36 },
  phonePOV: { pos: V(-2.18, 0.95, 0.34), look: V(0, 0.8, -0.2), fov: 46 },
};
export const PHONE_POS = V(-2.2, 0.95, 0.34);

const COL = { clay: 0xe6d6c2, clay2: 0xcfd9e0, wood: 0xb98b5e, floor: 0xd8c9ae, rug: 0xc9d8ce, wall: 0xe6ece7, towel: 0xffffff, bg: 0xe4ece6 };

export async function createStage(canvas, overlay, opts = {}) {
  const w = opts.width || 1920, h = opts.height || 1080;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  renderer.setClearColor(opts.bg ?? COL.bg, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, w / h, 0.02, 60);
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0xb7c7bd, 1.35));
  const key = new THREE.DirectionalLight(0xffe6c8, 2.5); // morning sun through the window (back-left)
  key.position.set(-1.6, 3.8, 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 });
  key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xcfe3ff, 0.9);
  rim.position.set(-3, 2.5, -3);
  scene.add(rim);

  const mat = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  // ---------- the living room: a warm Indonesian home on a Thursday morning ----------
  const seededR = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const tex = (size, draw, rx = 1, ry = 1, w2 = size) => {
    const c = document.createElement("canvas"); c.width = w2; c.height = size;
    draw(c.getContext("2d"), w2, size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
  };
  const room = new THREE.Group();
  scene.add(room);
  const add = (geo, m, x, y, z, parent = room, shadow = true) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
  };
  // floor: 40 cm cream ceramic tiles with soft grout and slight per-tile variation
  const floorTex = tex(512, (g, W, H) => {
    const rnd = seededR(3), n = 4, u = W / n;
    g.fillStyle = "#cdbfa5"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const l = 86 + rnd() * 3;
      g.fillStyle = `hsl(38, 30%, ${l}%)`; g.fillRect(x * u + 2, y * u + 2, u - 4, u - 4);
      for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(150,120,90,${0.02 + rnd() * 0.03})`; g.beginPath(); g.arc(x * u + rnd() * u, y * u + rnd() * u, 2 + rnd() * 10, 0, 7); g.fill(); }
    }
  }, 14 / 1.6, 14 / 1.6);
  const floor = add(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55 }), 0, 0, 0, room, false);
  floor.rotation.x = -Math.PI / 2;
  // round woven rug under the chair: cream field, sage rings, terracotta border, small diamonds
  const rugTex = tex(1024, (g, W) => {
    const c = W / 2, ring = (r, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); };
    g.fillStyle = "#e9dfcb"; g.fillRect(0, 0, W, W);
    g.fillStyle = "#b8775a"; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
    g.fillStyle = "#e9dfcb"; g.beginPath(); g.arc(c, c, c - 34, 0, 7); g.fill();
    ring(c - 60, "#8fae98", 14); ring(c - 120, "#8fae98", 5); ring(150, "#8fae98", 10); ring(110, "#b8775a", 4);
    g.fillStyle = "#b8775a";
    for (let k = 0; k < 36; k++) {
      const a = (k / 36) * Math.PI * 2, r = c - 90;
      g.save(); g.translate(c + Math.cos(a) * r, c + Math.sin(a) * r); g.rotate(a + Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore();
    }
    const rnd = seededR(9);
    for (let k = 0; k < 9000; k++) { g.fillStyle = `rgba(90,70,50,${rnd() * 0.05})`; g.fillRect(rnd() * W, rnd() * W, 2, 2); }
  });
  const rug = add(new THREE.CircleGeometry(1.35, 96), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }), -0.35, 0.004, 0.35, room, false);
  rug.rotation.x = -Math.PI / 2;
  // walls: warm sage paint with a faint plaster texture, wooden skirting
  const wallTex = tex(512, (g, W) => {
    const rnd = seededR(5); g.fillStyle = "#e7eadf"; g.fillRect(0, 0, W, W);
    for (let k = 0; k < 5000; k++) { g.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.035)" : "rgba(120,130,110,0.025)"; g.fillRect(rnd() * W, rnd() * W, 3, 3); }
  }, 6, 2);
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95 });
  const wallBack = add(new THREE.PlaneGeometry(14, 4), wallMat, 0, 2, -1.5, room, false);
  const wallSide = add(new THREE.PlaneGeometry(14, 4), wallMat, 2.3, 2, 0, room, false); wallSide.rotation.y = -Math.PI / 2;
  const wood = mat(COL.wood, 0.6), woodD = mat(0x7a5233, 0.55), woodL = mat(0xc89c6c, 0.6);
  add(new THREE.BoxGeometry(14, 0.11, 0.025), woodD, 0, 0.055, -1.487);
  const sk2 = add(new THREE.BoxGeometry(14, 0.11, 0.025), woodD, 2.287, 0.055, 0); sk2.rotation.y = Math.PI / 2;

  // back window: a view of the garden, wooden frame, sill, and sheer curtains pulled open
  const viewTex = tex(512, (g, W, H) => {
    const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#dfeef0"); sky.addColorStop(0.6, "#fbf4e3"); sky.addColorStop(1, "#fff8ea");
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = "#e8dcc6"; g.fillRect(0, H * 0.52, W * 0.42, H * 0.2); // neighbour's wall
    g.fillStyle = "#c98f6d"; g.beginPath(); g.moveTo(-10, H * 0.53); g.lineTo(W * 0.2, H * 0.4); g.lineTo(W * 0.46, H * 0.53); g.fill(); // roof
    const rnd = seededR(21);
    for (let k = 0; k < 26; k++) {
      const x = rnd() * W, y = H * (0.6 + rnd() * 0.35), r = 30 + rnd() * 60;
      g.fillStyle = `hsl(${105 + rnd() * 30}, ${25 + rnd() * 15}%, ${55 + rnd() * 18}%)`; g.globalAlpha = 0.9; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
  });
  add(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshBasicMaterial({ map: viewTex }), 1.1, 1.65, -1.495, room, false);
  for (const [sx, sy, x, y] of [[1.42, 0.06, 1.1, 2.18], [0.06, 1.1, 0.42, 1.65], [0.06, 1.1, 1.78, 1.65], [0.04, 1.0, 1.1, 1.65], [1.3, 0.035, 1.1, 1.62]]) add(new THREE.BoxGeometry(sx, sy, 0.05), woodL, x, y, -1.47);
  add(new THREE.BoxGeometry(1.56, 0.04, 0.14), woodL, 1.1, 1.1, -1.43); // sill
  const rod = add(new THREE.CylinderGeometry(0.012, 0.012, 2.1, 12), woodD, 1.1, 2.33, -1.4); rod.rotation.z = Math.PI / 2;
  const curtainGeo = (() => {
    const geo = new THREE.PlaneGeometry(0.42, 1.55, 48, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 60) * 0.022 + Math.sin(p.getX(i) * 23) * 0.01);
    geo.computeVertexNormals(); return geo;
  })();
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0xf4ecdd, roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.93 });
  for (const x of [0.26, 1.94]) add(curtainGeo, curtainMat, x, 1.55, -1.42, room, false);

  // wall clock above the companion: 08.12, the time in the opening title
  const clockTex = tex(512, (g, W) => {
    const c = W / 2; g.fillStyle = "#fbf8f1"; g.fillRect(0, 0, W, W);
    g.strokeStyle = "#2c3a35"; g.lineCap = "round";
    for (let k = 0; k < 60; k++) {
      const a = (k / 60) * Math.PI * 2, big = k % 5 === 0, r1 = c - 30, r0 = r1 - (big ? 42 : 16);
      g.lineWidth = big ? 12 : 4; g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
    }
    const hand = (a, len, wd, col) => { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(c - Math.sin(a) * 26, c + Math.cos(a) * 26); g.lineTo(c + Math.sin(a) * len, c - Math.cos(a) * len); g.stroke(); };
    hand(((8 + 12 / 60) / 12) * Math.PI * 2, c * 0.5, 18, "#2c3a35");
    hand((12 / 60) * Math.PI * 2, c * 0.74, 11, "#2c3a35");
    g.fillStyle = "#d4492b"; g.beginPath(); g.arc(c, c, 14, 0, 7); g.fill();
  });
  const clock = new THREE.Group(); clock.position.set(-0.45, 2.02, -1.47); room.add(clock);
  const rim2 = add(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 48), woodD, 0, 0, 0, clock); rim2.rotation.x = Math.PI / 2;
  add(new THREE.CircleGeometry(0.15, 48), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.4 }), 0, 0, 0.0255, clock, false);

  // framed pictures: soft abstract art in the brand's palette + a family photo
  const frame = (parent, wdt, hgt, art, x, y, z, ry = 0, border = 0.03) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    add(new THREE.BoxGeometry(wdt + border * 2, hgt + border * 2, 0.03), woodD, 0, 0, 0, g);
    add(new THREE.PlaneGeometry(wdt, hgt), new THREE.MeshStandardMaterial({ map: art, roughness: 0.8 }), 0, 0, 0.0155, g, false);
    return g;
  };
  const artHills = tex(256, (g, W, H) => {
    g.fillStyle = "#f3ead8"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#f2b04a"; g.beginPath(); g.arc(W * 0.68, H * 0.36, 26, 0, 7); g.fill();
    g.fillStyle = "#8fbfaa"; g.beginPath(); g.moveTo(0, H); g.quadraticCurveTo(W * 0.3, H * 0.45, W * 0.65, H * 0.78); g.lineTo(W, H * 0.62); g.lineTo(W, H); g.fill();
    g.fillStyle = "#3f8f84"; g.beginPath(); g.moveTo(0, H * 0.85); g.quadraticCurveTo(W * 0.55, H * 0.6, W, H * 0.9); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  }, 1, 1, 200);
  const artLeaf = tex(256, (g, W, H) => {
    g.fillStyle = "#efe6d3"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#3f6f5f"; g.lineWidth = 5; g.lineCap = "round";
    g.beginPath(); g.moveTo(W / 2, H * 0.9); g.quadraticCurveTo(W * 0.45, H * 0.5, W / 2, H * 0.1); g.stroke();
    for (let k = 0; k < 6; k++) {
      const y = H * (0.25 + k * 0.1), s = k % 2 ? 1 : -1;
      g.fillStyle = k % 2 ? "#7fae95" : "#5e9480";
      g.beginPath(); g.ellipse(W / 2 + s * 34, y, 34, 13, s * -0.5, 0, 7); g.fill();
    }
  }, 1, 1, 180);
  const artFamily = tex(256, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#cfe1dc"); bg.addColorStop(1, "#eadfc9"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const person = (x, h, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, H - h - 16, 15, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, H, 28, h, 0, Math.PI, 0); g.fill(); };
    person(W * 0.3, 92, "#6e4a2e"); person(W * 0.52, 84, "#5b8fa3"); person(W * 0.73, 58, "#d4492b");
  }, 1, 1, 300);
  frame(room, 0.36, 0.48, artLeaf, -1.25, 1.62, -1.48);
  frame(room, 0.42, 0.32, artFamily, 2.28, 1.62, -0.55, -Math.PI / 2, 0.025);
  frame(room, 0.5, 0.36, artHills, 2.28, 1.66, 0.25, -Math.PI / 2);
  frame(room, 0.22, 0.3, artLeaf, 2.28, 1.54, 0.82, -Math.PI / 2, 0.022);

  // low sideboard under the window with a lamp, books and a vase
  const sb = new THREE.Group(); sb.position.set(1.1, 0, -1.29); room.add(sb);
  add(new THREE.BoxGeometry(1.15, 0.5, 0.38), woodD, 0, 0.36, 0, sb);
  add(new THREE.BoxGeometry(1.19, 0.03, 0.41), woodL, 0, 0.625, 0.005, sb);
  for (const x of [-0.285, 0.285]) {
    add(new THREE.BoxGeometry(0.54, 0.42, 0.012), woodL, x, 0.36, 0.195, sb);
    add(new THREE.BoxGeometry(0.012, 0.09, 0.02), mat(0x3a2a20, 0.4), x + (x < 0 ? 0.23 : -0.23), 0.4, 0.21, sb);
  }
  for (const [x, z] of [[-0.53, -0.15], [0.53, -0.15], [-0.53, 0.15], [0.53, 0.15]]) add(new THREE.CylinderGeometry(0.018, 0.012, 0.11, 10), woodD, x, 0.055, z, sb);
  // lamp
  add(new THREE.CylinderGeometry(0.06, 0.07, 0.03, 24), mat(0xe6dccb, 0.5), -0.38, 0.655, -0.02, sb);
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 10), woodD, -0.38, 0.8, -0.02, sb);
  add(new THREE.CylinderGeometry(0.09, 0.14, 0.17, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xfaf0dc, emissive: 0xffe2a8, emissiveIntensity: 0.35, roughness: 1, side: THREE.DoubleSide }), -0.38, 0.98, -0.02, sb);
  // books
  [[0.2, 0.035, 0x3f8f84], [0.19, 0.03, 0xd4b06a], [0.21, 0.04, 0xb8775a]].reduce((y, [wdt, hgt, col], i) => {
    const b = add(new THREE.BoxGeometry(wdt, hgt, 0.15), mat(col, 0.8), 0.05 + i * 0.01, y + hgt / 2, 0, sb); b.rotation.y = 0.1 * (i - 1); return y + hgt;
  }, 0.64);
  // vase with dried stems
  const vase = add(new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.065, 0.06], [0.05, 0.14], [0.025, 0.19], [0.03, 0.21]].map(([r, y]) => new THREE.Vector2(r, y)), 32), mat(0x6f9e8d, 0.35), 0.36, 0.64, 0, sb);
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9, l = 0.22 + (k % 3) * 0.05;
    const st = add(new THREE.CylinderGeometry(0.003, 0.003, l, 6), mat(0x9b7a4f, 0.9), 0.36 + Math.sin(a) * 0.03, 0.82 + l / 2 - 0.1, Math.cos(a) * 0.03, sb, false);
    st.rotation.set(Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25);
    const tip = add(new THREE.SphereGeometry(0.016, 10, 8), mat(k % 2 ? 0xe8d3a8 : 0xdcb98a, 1), 0, l / 2, 0, st, false); tip.scale.set(1, 1.6, 1);
  }

  // snake plant in a terracotta pot in the corner
  const plant = new THREE.Group(); plant.position.set(1.95, 0, -1.12); room.add(plant);
  add(new THREE.LatheGeometry([[0, 0], [0.12, 0], [0.15, 0.3], [0.17, 0.32], [0.17, 0.34], [0.15, 0.34]].map(([r, y]) => new THREE.Vector2(r, y)), 32), mat(0xb9694a, 0.8), 0, 0, 0, plant);
  add(new THREE.CircleGeometry(0.15, 24), mat(0x4a3a2c, 1), 0, 0.33, 0, plant, false).rotation.x = -Math.PI / 2;
  const leafGeo = (() => {
    const s = new THREE.Shape(); s.moveTo(-0.03, 0); s.quadraticCurveTo(-0.05, 0.35, 0, 0.75); s.quadraticCurveTo(0.05, 0.35, 0.03, 0); s.lineTo(-0.03, 0);
    const geo = new THREE.ShapeGeometry(s, 12); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, -Math.pow(p.getX(i) / 0.05, 2) * 0.012); // a shallow fold
    geo.computeVertexNormals(); return geo;
  })();
  const leafTex = tex(128, (g, W, H) => {
    g.fillStyle = "#3d6c46"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#2c5536"; for (let y = 0; y < H; y += 12) g.fillRect(0, y, W, 5);
    g.fillStyle = "#b3b06a"; g.fillRect(0, 0, 5, H); g.fillRect(W - 5, 0, 5, H);
  });
  const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, roughness: 0.6, side: THREE.DoubleSide });
  const lrnd = seededR(13);
  for (let k = 0; k < 13; k++) {
    const l = add(leafGeo, leafMat, (lrnd() - 0.5) * 0.12, 0.3, (lrnd() - 0.5) * 0.12, plant);
    const sc = 0.75 + lrnd() * 0.55; l.scale.set(1, sc, 1);
    l.rotation.set((lrnd() - 0.5) * 0.35, lrnd() * Math.PI, (lrnd() - 0.5) * 0.35);
  }

  // side wall: a second window with a sill and a small rattan bench below the pictures
  const view2 = add(new THREE.PlaneGeometry(0.82, 0.68), new THREE.MeshBasicMaterial({ map: viewTex }), 2.295, 1.75, 1.45, room, false); view2.rotation.y = -Math.PI / 2;
  for (const [sy, sz, y, z] of [[0.05, 0.92, 2.11, 1.45], [0.05, 0.92, 1.39, 1.45], [0.76, 0.05, 1.75, 1.01], [0.76, 0.05, 1.75, 1.89]]) add(new THREE.BoxGeometry(0.05, sy, sz), woodL, 2.275, y, z);
  const bench = new THREE.Group(); bench.position.set(2.05, 0, 1.45); room.add(bench);
  const rattan = new THREE.MeshStandardMaterial({ map: tex(128, (g, W) => {
    g.fillStyle = "#c9a26b"; g.fillRect(0, 0, W, W); g.strokeStyle = "#a57c48"; g.lineWidth = 3;
    for (let k = -W; k < W * 2; k += 12) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + W, W); g.stroke(); g.beginPath(); g.moveTo(k, W); g.lineTo(k + W, 0); g.stroke(); }
  }, 3, 1), roughness: 0.8 });
  add(new THREE.BoxGeometry(0.38, 0.06, 0.9), rattan, 0, 0.42, 0, bench);
  for (const [x, z] of [[-0.16, -0.41], [0.16, -0.41], [-0.16, 0.41], [0.16, 0.41]]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 10), woodD, x, 0.21, z, bench);
  const cush = add(new THREE.SphereGeometry(1, 32, 16), mat(0xd9b46a, 1), 0, 0.49, 0.22, bench); cush.scale.set(0.15, 0.045, 0.16); cush.rotation.y = 0.2; // cushion

  // morning light: a soft warm patch on the floor in front of the back window
  const sunTex = tex(256, (g, W) => {
    const gr = g.createLinearGradient(0, 0, 0, W); gr.addColorStop(0, "rgba(255,226,170,0.0)"); gr.addColorStop(0.25, "rgba(255,226,170,0.55)"); gr.addColorStop(1, "rgba(255,226,170,0.0)");
    g.fillStyle = gr; g.fillRect(0, 0, W, W);
  });
  const sun = add(new THREE.PlaneGeometry(1.2, 1.3), new THREE.MeshBasicMaterial({ map: sunTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5 }), 1.25, 0.006, -0.7, room, false);
  sun.rotation.x = -Math.PI / 2; sun.rotation.z = 0.25;

  const box = (sx, sy, sz, x, y, z, m, parent = scene) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m);
    b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; parent.add(b); return b;
  };
  // chair: teak frame with a slatted back and a cushioned seat
  box(0.48, 0.035, 0.46, 0, 0.4, -0.02, wood);
  const cushion = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), mat(0x6f8f7c, 1)); cushion.scale.set(0.215, 0.035, 0.2); cushion.position.set(0, 0.435, -0.02); cushion.castShadow = cushion.receiveShadow = true; scene.add(cushion);
  for (const [x, z] of [[-0.21, 0.18], [0.21, 0.18]]) box(0.04, 0.4, 0.04, x, 0.2, z, wood);
  for (const x of [-0.21, 0.21]) box(0.045, 0.98, 0.045, x, 0.49, -0.23, wood);
  for (const y of [0.62, 0.76, 0.9]) box(0.42, 0.06, 0.022, 0, y, -0.235, wood);
  for (const z of [-0.02]) for (const x of [-0.21, 0.21]) box(0.025, 0.025, 0.4, x, 0.12, z, wood);
  // table (forward-back): top with an apron and tapered legs
  const table = new THREE.Group(); scene.add(table);
  box(1.0, 0.035, 0.7, 0, 0.7425, 0.62, wood, table);
  box(0.9, 0.07, 0.02, 0, 0.69, 0.3, woodD, table); box(0.9, 0.07, 0.02, 0, 0.69, 0.94, woodD, table);
  box(0.02, 0.07, 0.6, -0.45, 0.69, 0.62, woodD, table); box(0.02, 0.07, 0.6, 0.45, 0.69, 0.62, woodD, table);
  for (const [x, z] of [[-0.45, 0.93], [0.45, 0.93], [-0.45, 0.31], [0.45, 0.31]]) add(new THREE.CylinderGeometry(0.022, 0.015, 0.725, 12), wood, x, 0.3625, z, table);
  // towel folded in two (the patient slides it forward) and a glass of water
  const towel = box(0.34, 0.012, 0.24, 0, 0.766, 0.45, new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 1 }), table);
  add(new THREE.BoxGeometry(0.34, 0.004, 0.02), mat(0x7fb3a6, 1), 0, 0.007, 0.1, towel, false);
  const glass = add(new THREE.CylinderGeometry(0.034, 0.03, 0.11, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xdff0ee, roughness: 0.05, transparent: true, opacity: 0.35, side: THREE.DoubleSide }), 0.36, 0.815, 0.82, table, false);
  add(new THREE.CylinderGeometry(0.031, 0.029, 0.07, 24), new THREE.MeshStandardMaterial({ color: 0xcfe7ea, roughness: 0.1, transparent: true, opacity: 0.45 }), 0, -0.018, 0, glass, false);
  add(new THREE.CircleGeometry(0.075, 32), mat(0xe9e2d4, 0.7), 0.36, 0.761, 0.82, table, false).rotation.x = -Math.PI / 2; // coaster
  // smartphone on a stand at his right side, screen facing away from him (camera facing him)
  const phone = new THREE.Group(); scene.add(phone);
  box(0.22, 0.02, 0.22, PHONE_POS.x, 0.01, PHONE_POS.z, mat(0x3a3f3d, 0.6), phone);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.88, 12), mat(0x3a3f3d, 0.5));
  pole.position.set(PHONE_POS.x - 0.02, 0.45, PHONE_POS.z); pole.castShadow = true; phone.add(pole);
  box(0.012, 0.16, 0.078, PHONE_POS.x - 0.012, PHONE_POS.y, PHONE_POS.z, mat(0x1d2120, 0.4), phone);
  // its screen faces away from him (toward the viewer behind it) and shows the live training screen (wireframe E4)
  const screenTex = await new THREE.TextureLoader().loadAsync("assets/wireframe/E4.png");
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.148), new THREE.MeshBasicMaterial({ map: screenTex }));
  screen.rotation.y = -Math.PI / 2; screen.position.set(PHONE_POS.x - 0.0185, PHONE_POS.y, PHONE_POS.z); phone.add(screen);
  // a small clamp holding the phone on the pole
  box(0.03, 0.03, 0.09, PHONE_POS.x - 0.005, PHONE_POS.y - 0.085, PHONE_POS.z, mat(0x3a3f3d, 0.5), phone);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.006, 16), new THREE.MeshBasicMaterial({ color: 0x0b0d0c }));
  lens.rotation.y = Math.PI / 2; lens.position.set(PHONE_POS.x - 0.005, PHONE_POS.y + 0.06, PHONE_POS.z + 0.02); phone.add(lens);

  // limb helpers
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
  const sph = new THREE.SphereGeometry(1, 28, 20);
  const Y = V(0, 1, 0);
  const mk = (geo, m, parent) => { const x = new THREE.Mesh(geo, m); x.castShadow = true; x.receiveShadow = true; parent.add(x); return x; };
  const setLimb = (m, a, b, rx, rz = rx) => {
    const d = b.clone().sub(a);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(Y, d.clone().normalize());
    m.scale.set(rx, d.length(), rz);
  };
  const setBall = (m, c, r, sy = 1, sz = 1) => { m.position.copy(c); m.scale.set(r, r * sy, r * sz); };
  // like setLimb, but the roll around the limb is fixed by `side` (so patterned sleeves never spin)
  const setLimbR = (m, a, b, r, side) => {
    const y = b.clone().sub(a), len = y.length(); y.normalize();
    const x = side.clone().sub(y.clone().multiplyScalar(side.dot(y))).normalize(), z = x.clone().cross(y);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(r, len, r);
  };

  // ---------- characters (rebuilt) ----------
  // Pak Budi: white hair, white moustache, short-sleeved batik, no glasses.
  // The companion: a woman with dark hair in a bun, blouse and long skirt (no hijab).
  // Every body is a few smooth surfaces (revolved trunks, tapered limbs), so nothing reads as separate balls.
  const seeded = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const canvasTex = (draw, rx = 1, ry = 1, size = 512) => {
    const c = document.createElement("canvas"); c.width = c.height = size;
    draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
  };
  // hair: fine strands running from the crown downward (sphere v runs top -> bottom)
  const hairTex = (base, light, shade, seed) => canvasTex((g, n) => {
    const rnd = seeded(seed);
    g.fillStyle = base; g.fillRect(0, 0, n, n);
    g.lineCap = "round";
    for (let i = 0; i < 3200; i++) {
      const x = rnd() * n, y = rnd() * n, l = 12 + rnd() * 30;
      g.strokeStyle = rnd() < 0.55 ? light : shade; g.globalAlpha = 0.2 + rnd() * 0.4; g.lineWidth = 1 + rnd() * 1.5;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (rnd() - 0.5) * 6, y + l / 2, x + (rnd() - 0.5) * 4, y + l); g.stroke();
    }
  }, 4, 1);
  const batik = canvasTex((g, n) => {
    const u = n / 4;
    g.fillStyle = "#6e4a2e"; g.fillRect(0, 0, n, n);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = x * u + u / 2, cy = y * u + u / 2;
      g.fillStyle = "#d9bf8c";
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2 + Math.PI / 4;
        g.beginPath(); g.ellipse(cx + Math.cos(a) * u * 0.24, cy + Math.sin(a) * u * 0.24, u * 0.19, u * 0.11, a, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "#5a3a22"; g.beginPath(); g.arc(cx, cy, u * 0.06, 0, Math.PI * 2); g.fill();
    }
  }, 4, 3);

  const skinB = mat(0xb98062, 0.6), skinBd = mat(0xa06a4d, 0.68);
  const skinS = mat(0xc99674, 0.58), skinSd = mat(0xb27d5c, 0.66);
  const hairWhite = new THREE.MeshStandardMaterial({ map: hairTex("#efeee9", "#ffffff", "#c4c0b8", 7), roughness: 0.82, side: THREE.DoubleSide });
  const browWhite = mat(0xe4e1da, 0.85);
  const hairDark = new THREE.MeshStandardMaterial({ map: hairTex("#2c221d", "#4d3c31", "#17110e", 11), roughness: 0.62, side: THREE.DoubleSide });
  const dark = mat(0x22180f, 0.4), white = mat(0xffffff, 0.25), eyeW = mat(0xf3efe8, 0.35), iris = mat(0x2b1a10, 0.3);
  const pants = mat(0x4a4e55, 0.85), shoe = mat(0x3b2a22, 0.7);
  const shirt = new THREE.MeshStandardMaterial({ map: batik, roughness: 0.85, side: THREE.DoubleSide });
  const sleeveTex = batik.clone(); sleeveTex.repeat.set(1.6, 0.7); sleeveTex.needsUpdate = true;
  const shirtSleeve = new THREE.MeshStandardMaterial({ map: sleeveTex, roughness: 0.85, side: THREE.DoubleSide });
  const shirtPlain = new THREE.MeshStandardMaterial({ color: 0x5f3f27, roughness: 0.85, side: THREE.DoubleSide });
  // her blouse: a quiet small-flower print; her skirt: a long kain with a fine parang-like diagonal
  const blouse = new THREE.MeshStandardMaterial({ roughness: 0.85, map: canvasTex((g, n) => {
    g.fillStyle = "#5b8fa3"; g.fillRect(0, 0, n, n);
    const rnd = seeded(31);
    for (let k = 0; k < 70; k++) {
      const x = rnd() * n, y = rnd() * n; g.fillStyle = "rgba(235,244,240,0.55)";
      for (let q = 0; q < 5; q++) { const a = q * 1.2566; g.beginPath(); g.arc(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.2, 0, 7); g.fill(); }
      g.fillStyle = "rgba(242,186,90,0.8)"; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
    }
  }, 3, 3) });
  const skirtM = new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex((g, n) => {
    g.fillStyle = "#5e5573"; g.fillRect(0, 0, n, n);
    g.strokeStyle = "rgba(214,190,150,0.45)"; g.lineWidth = 6;
    for (let k = -n; k < n * 2; k += 46) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + n, n); g.stroke(); }
    g.fillStyle = "rgba(214,190,150,0.5)";
    for (let k = -n; k < n * 2; k += 46) for (let y = 12; y < n; y += 46) { g.beginPath(); g.arc(k + y + 23, y, 5, 0, 7); g.fill(); }
  }, 5, 3) });
  const blouseArm = blouse.clone(); blouseArm.map = blouse.map.clone(); blouseArm.map.repeat.set(1, 1.4); blouseArm.map.needsUpdate = true;

  const Z = V(0, 0, 1);
  const tcyl = (r0, r1, open = false) => new THREE.CylinderGeometry(r1 / r0, 1, 1, 28, 1, open); // radius r0 at a, r1 at b
  const at3 = (m, g, p, s, rot) => { const x = mk(sph, m, g); x.position.set(...p); x.scale.set(...s); if (rot) x.rotation.set(...rot); return x; };
  // revolved profile [[r, y], ...] -> one smooth surface; seam at the back. bump = forward swell at y=by (belly / bust)
  const lathe = (prof, m, parent, zs = 1, bump = 0, by = 0, bw = 0.1) => {
    if (prof[0][1] > prof[prof.length - 1][1]) prof = prof.slice().reverse(); // bottom-to-top keeps the faces pointing outward
    const geo = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 72, Math.PI, Math.PI * 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i); let z = pos.getZ(i) * (typeof zs === "function" ? zs(y) : zs);
      if (bump && z > 0) z *= 1 + bump * Math.exp(-(((y - by) / bw) ** 2));
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return mk(geo, m, parent);
  };
  // ---- hands, built to human proportions: palm ~9.5 cm, middle finger ~7.6 cm, two-segment fingers ----
  // rounded box for the palm (a superellipsoid: flat faces, soft edges)
  const roundBox = (() => {
    const geo = new THREE.SphereGeometry(1, 36, 28), p = geo.attributes.position;
    const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.5);
    for (let i = 0; i < p.count; i++) p.setXYZ(i, f(p.getX(i)), f(p.getY(i)), f(p.getZ(i)));
    geo.computeVertexNormals(); return geo;
  })();
  const capCache = new Map();
  const capsule = (r, len) => {
    const k = r.toFixed(4) + "_" + len.toFixed(4);
    if (!capCache.has(k)) capCache.set(k, new THREE.CapsuleGeometry(r, Math.max(0.001, len), 6, 14));
    return capCache.get(k);
  };
  // a finger in two segments that curl toward the palm by `bend` at each joint
  const finger = (m, g, base, dir, len, r, bend) => {
    let d = dir.clone().normalize(); const p = base.clone();
    d.applyAxisAngle(V(0, 1, 0).cross(d).normalize(), bend * 0.8); // the knuckle bends too
    [[0.56, r], [0.44, r * 0.86]].forEach(([fr, rr]) => {
      const L = len * fr;
      const c = mk(capsule(rr, L - rr), m, g); // ends overlap the joint by half a radius
      c.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      c.position.copy(p).add(d.clone().multiplyScalar(L / 2));
      p.add(d.clone().multiplyScalar(L));
      d = d.clone().applyAxisAngle(V(0, 1, 0).cross(d).normalize(), bend);
    });
  };
  // local frame: +Z = toward the fingertips, +Y = back of the hand; s = +1 left hand, -1 right (thumb toward -s*X)
  function buildHand(m, s, parent, bend = 0.12, spreadK = 1, shift = 0) {
    const g = new THREE.Group(); parent.add(g);
    at3(m, g, [0, 0.0, 0.006], [0.031, 0.022, 0.03]); // heel of the hand
    const palm = mk(roundBox, m, g); palm.position.set(0, 0, 0.05); palm.scale.set(0.039, 0.0125, 0.046);
    at3(m, g, [-s * 0.022, -0.005, 0.032], [0.019, 0.012, 0.027]); // the pad under the thumb
    // index, middle, ring, little: x from the thumb side outward
    [[0.0275, 0.068, 0.0084, 0.09, -0.08], [0.0092, 0.076, 0.0087, 0.093, -0.02], [-0.0092, 0.071, 0.0082, 0.09, 0.04], [-0.0275, 0.056, 0.0073, 0.083, 0.1]]
      .forEach(([x, len, r, z, spread]) => finger(m, g, V(-s * x + shift, -0.001, z), V(s * spread * spreadK, -0.05, 1), len, r, bend));
    finger(m, g, V(-s * 0.031, -0.005, 0.02), V(-s * 0.62 * spreadK, -0.28 - 0.3 * (1 - spreadK), 0.75), 0.062, 0.0102, bend * 0.6); // thumb
    g.traverse((o) => { if (o.isMesh) o.castShadow = false; }); // tiny parts only add shadow lines on the wrist
    return g;
  }
  // put a hand at the wrist, fingers along d, back of the hand toward `back`
  const placeHand = (g, wr, d, back) => {
    const z = d.clone().normalize();
    const x = back.clone().cross(z).normalize(), y = z.clone().cross(x);
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    g.position.copy(wr);
  };

  // ---- head: a deformed ellipsoid (rounded cranium, softer jaw) with the features placed on its surface ----
  const HR = { x: 0.097, y: 0.112, z: 0.104 }, FRONT = 0.94;
  const taper = (yu) => (1 - 0.26 * Math.pow(Math.max(0, -yu), 1.6)) * (1 + 0.03 * Math.max(0, yu));
  const zScale = (zu, yu) => (zu > 0 ? FRONT : 1 + 0.07 * smooth((yu + 0.3) / 0.6));
  const faceZ = (X, Y) => {
    const yu = Y / HR.y, xu = X / (HR.x * taper(yu));
    return Math.sqrt(Math.max(0, 1 - xu * xu - yu * yu)) * HR.z * FRONT;
  };
  // mask(x, y, z) in unit space -> 0..1: where it is 0 the shell sinks under the skin, so hair edges taper smoothly
  function headGeo(geo, k = 1, mask) {
    geo.rotateY(-Math.PI / 2); // UV seam to the back
    const pos = geo.attributes.position, nor = geo.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const kk = mask ? 0.985 + (k - 0.985) * mask(x, y, z) : k;
      pos.setXYZ(i, x * HR.x * taper(y) * kk, y * HR.y * kk, z * HR.z * zScale(z, y) * kk);
      const n = V(nor.getX(i) / (HR.x * taper(y)), nor.getY(i) / HR.y, nor.getZ(i) / (HR.z * zScale(z, y))).normalize();
      nor.setXYZ(i, n.x, n.y, n.z);
    }
    return geo;
  }
  // hair edge height (unit space) as the point moves from the face (z=1) round to the nape (z=-1)
  const hairline = (front0, side, back, burns, temple = 0.3, soft = 0.09) => (x, y, z) => {
    const front = front0 - temple * x * x; // the hairline curves down at the temples
    const h = z > 0.5 ? front : z > 0 ? side + (front - side) * smooth(z / 0.5) : z > -0.5 ? back + (side - back) * smooth((z + 0.5) / 0.5) : back;
    let m = smooth((y - h) / soft + 0.5);
    if (burns) m = Math.max(m, smooth((Math.abs(x) - 0.8) / 0.08) * smooth((z + 0.05) / 0.08) * smooth((0.3 - z) / 0.08) * smooth((y + 0.3) / 0.08));
    return m;
  };

  // o: { skin, skinD, hair, brow, k, line, female, moustache, bun }
  function buildHead(parent, o) {
    const g = new THREE.Group(); parent.add(g);
    if (o.female) g.scale.set(0.94, 0.97, 0.96); // a smaller, softer head
    const sk = o.skin;
    mk(headGeo(new THREE.SphereGeometry(1, 72, 54)), sk, g);
    mk(headGeo(new THREE.SphereGeometry(1, 220, 150), o.k, o.line), o.hair, g);
    if (o.bun) at3(o.hair, g, [0, 0.03, -0.13], [0.052, 0.048, 0.046]);
    for (const s of [-1, 1]) {
      if (!o.female) at3(sk, g, [s * HR.x * taper(-0.1) * 0.95, -0.012, -0.006], [0.012, 0.027, 0.019], [0, s * 0.3, 0]); // ear
      const X = s * 0.036, Y = 0.004, z = faceZ(X, Y), ry = s * 0.34;
      at3(eyeW, g, [X, Y, z - 0.005], [0.0158, 0.0112, 0.007], [0, ry, 0]);
      at3(iris, g, [X + s * 0.0008, Y - 0.0008, z + 0.0012], [0.0074, 0.0082, 0.0032], [0, ry, 0]);
      at3(white, g, [X + 0.003, Y + 0.0028, z + 0.0042], [0.0018, 0.0018, 0.001]);
      if (o.female) at3(dark, g, [X, Y + 0.0086, z - 0.0026], [0.0166, 0.0034, 0.0076], [0, ry, s * -0.1]); // lash line
      else at3(o.skinD, g, [X, Y + 0.0074, z - 0.002], [0.0168, 0.0066, 0.0082], [0, ry, s * -0.07]); // heavier upper lid
      const bx = s * 0.037, by = o.female ? 0.032 : 0.028;
      const brow = mk(new THREE.CapsuleGeometry(1, 2.6, 4, 10), o.brow, g);
      brow.scale.set(o.female ? 0.0031 : 0.0042, 0.0062, 0.004);
      brow.rotation.set(0, ry, Math.PI / 2 - s * (o.female ? 0.05 : 0.12));
      brow.position.set(bx, by, faceZ(bx, by) + 0.002);
    }
    // nose: bridge, tip, wings in the same skin so shading alone draws it
    at3(sk, g, [0, -0.012, faceZ(0, -0.012) - 0.0045], [0.0075, 0.017, 0.0085]);
    at3(sk, g, [0, -0.03, faceZ(0, -0.03) + 0.0015], [0.0105, 0.0088, 0.009]);
    for (const s of [-1, 1]) at3(sk, g, [s * 0.0098, -0.034, faceZ(s * 0.0098, -0.034) - 0.0012], [0.0072, 0.006, 0.0068]);
    // mouth: a soft closed smile
    const arc = Math.PI * 0.68, mr = 0.016, my = -0.061;
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(mr, o.female ? 0.0031 : 0.0026, 8, 24, arc), mat(o.female ? 0x9c4740 : 0x6b3328, 0.55));
    mouth.rotation.set(-0.2, 0, -Math.PI / 2 - arc / 2);
    mouth.position.set(0, my + mr * 0.86, faceZ(0, my) - 0.0015); g.add(mouth);
    if (o.moustache) for (const s of [-1, 1]) at3(o.brow, g, [s * 0.013, -0.046, faceZ(s * 0.013, -0.046) + 0.0025], [0.018, 0.0062, 0.0085], [0, s * 0.3, s * -0.26]);
    return g;
  }

  // ---- feet: narrow heel, foot widening to the ball, instep sloping down to five toes ----
  // local frame: origin on the floor under the ankle, +Z toward the toes; s = +1 left foot, -1 right (big toe toward -s*X)
  const footGeo = (() => {
    const geo = new THREE.SphereGeometry(1, 48, 32), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const yy = y < 0 ? y * 0.22 : y * (1 - 0.58 * smooth((z + 0.25) / 1.2)); // flat sole, instep slopes to the toes
      const xx = x * (1 + 0.16 * smooth(z) - 0.2 * smooth(-z * 1.2)); // narrow heel, wide ball
      p.setXYZ(i, xx * 0.045, 0.03 + yy * 0.04, 0.085 + z * 0.125);
    }
    geo.computeVertexNormals(); return geo;
  })();
  const soleGeo = (() => {
    const sh = new THREE.Shape(), N = 40;
    for (let k = 0; k <= N; k++) {
      const t = (k / N) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t);
      const wdt = 0.052 * (1 + 0.14 * Math.max(0, sn) - 0.16 * Math.max(0, -sn));
      const x = wdt * c, z = 0.088 + 0.138 * sn;
      k === 0 ? sh.moveTo(x, z) : sh.lineTo(x, z);
    }
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 });
    geo.rotateX(Math.PI / 2); geo.translate(0, 0.015, 0); return geo;
  })();
  const strapGeo = new THREE.CylinderGeometry(0.053, 0.053, 0.034, 32, 1, true, Math.PI / 2, Math.PI);
  function buildFoot(parent, s, o) {
    const g = new THREE.Group(); parent.add(g);
    if (o.shoe) { mk(footGeo, o.shoe, g).scale.set(1.08, 1.12, 1.03); return g; }
    mk(footGeo, o.skin, g);
    // toes: big toe on the inside, the rest smaller, tucked into the front of the foot
    [[0.026, 0.0125, 0.195], [0.008, 0.0095, 0.2], [-0.007, 0.009, 0.195], [-0.02, 0.0085, 0.187], [-0.032, 0.0078, 0.175]]
      .forEach(([x, r, z]) => at3(o.skin, g, [-s * x, 0.02 + r * 0.3, z], [r, r * 0.85, r * 1.25]));
    mk(soleGeo, o.sandal, g);
    const strap = mk(strapGeo, o.sandal, g); strap.rotation.x = Math.PI / 2; strap.position.set(0, 0.016, 0.095); strap.scale.set(1, 1, 1.02);
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    return g;
  }

  // ===== Pak Budi =====
  const body = new THREE.Group(); scene.add(body);
  const trunk = new THREE.Group(); body.add(trunk); // origin = hip centre, rotates with the trunk
  // the untucked hem is deeper front-to-back than the chest, so it drapes over the seat and the hips
  const trunkDepth = (y) => 0.68 + 0.12 * (1 - smooth((y + 0.075) / 0.18));
  lathe([[0, -0.075], [0.182, -0.075], [0.2, -0.045], [0.203, 0.06], [0.2, 0.16], [0.193, 0.26], [0.195, 0.36], [0.205, 0.43],
    [0.21, 0.47], [0.206, 0.5], [0.186, 0.528], [0.13, 0.548], [0.075, 0.558], [0.056, 0.56], [0, 0.56]], shirt, trunk, trunkDepth, 0.18, 0.14, 0.11);
  const collar = mk(new THREE.CylinderGeometry(0.058, 0.064, 0.032, 32, 1, true), shirtPlain, trunk);
  collar.position.set(0, 0.564, 0.004); collar.rotation.x = -0.12;
  const fz = (y) => 0.2 * 0.68 * (1 + 0.18 * Math.exp(-(((y - 0.14) / 0.11) ** 2)));
  const placket = mk(new THREE.BoxGeometry(1, 1, 1), shirtPlain, trunk); placket.scale.set(0.03, 0.44, 0.004);
  placket.position.set(0, 0.29, 0.133); placket.rotation.x = -0.02;
  for (const y of [0.12, 0.22, 0.32, 0.42]) at3(mat(0xe9dcc0, 0.4), trunk, [0, y, Math.max(fz(y) * 0.985, 0.132) + 0.004], [0.0065, 0.0065, 0.003]);
  // the shoulder cap sphere gets box-projected UVs, so the batik never pinches into a star at a pole
  const capGeo = (() => {
    const geo = new THREE.SphereGeometry(1, 40, 28), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
      const [u, v] = ax >= ay && ax >= az ? [z, y] : ay >= az ? [x, z] : [x, y];
      uv.setXY(i, (u + 1) * 0.12, (v + 1) * 0.12);
    }
    return geo;
  })();
  const B = {
    pelvis: mk(sph, pants, body), neck: mk(tcyl(0.048, 0.044), skinB, body),
    // clasped: fingers wrap the other hand; the two hands' fingers sit half a finger apart so they interlace
    hand: [buildHand(skinB, 1, body, 0.62, 0.12, 0.0046), buildHand(skinB, -1, body, 0.62, 0.12, 0.0046)],
    ankle: [mk(tcyl(0.031, 0.029), skinB, body), mk(tcyl(0.031, 0.029), skinB, body)],
    cap: [mk(capGeo, shirtSleeve, body), mk(capGeo, shirtSleeve, body)], sleeve: [mk(tcyl(0.046, 0.056, true), shirtSleeve, body), mk(tcyl(0.046, 0.056, true), shirtSleeve, body)],
    ua: [mk(tcyl(0.042, 0.038), skinB, body), mk(tcyl(0.042, 0.038), skinB, body)], el: [mk(sph, skinB, body), mk(sph, skinB, body)],
    fa: [mk(tcyl(0.039, 0.03), skinB, body), mk(tcyl(0.039, 0.03), skinB, body)], wr: [mk(sph, skinB, body), mk(sph, skinB, body)],
    th: [mk(tcyl(0.088, 0.068), pants, body), mk(tcyl(0.088, 0.068), pants, body)], kn: [mk(sph, pants, body), mk(sph, pants, body)],
    sh: [mk(tcyl(0.064, 0.05), pants, body), mk(tcyl(0.064, 0.05), pants, body)],
  };
  // bare feet in leather sandals, placed once (the legs do not move)
  const sandal = new THREE.MeshStandardMaterial({ color: 0x5b3a27, roughness: 0.55, side: THREE.DoubleSide });
  for (const sg of [1, -1]) { const f = buildFoot(body, sg, { skin: skinB, sandal }); f.position.set(0.12 * sg + sg * 0.006, 0, 0.47); f.rotation.y = sg * 0.08; }
  const head = buildHead(body, { skin: skinB, skinD: skinBd, hair: hairWhite, brow: browWhite, k: 1.05, line: hairline(0.5, -0.02, -0.62, true, 0.35, 0.16), moustache: true });
  const CAPROT = [new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2))];
  const NOD = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.14, 0, 0)); // he looks down at his hands

  // ===== the companion, standing behind his right shoulder =====
  const comp = new THREE.Group(); scene.add(comp);
  let compHead, compTop;
  {
    const base = V(0, 0, 0); // built at the origin, then placed below
    const at = (x, y, z) => base.clone().add(V(x, y, z));
    // (the bun sits on the back of the head; see buildHead)
    const skirt = lathe([[0, 0.9], [0.15, 0.9], [0.158, 0.86], [0.19, 0.6], [0.232, 0.3], [0.262, 0.06], [0.268, 0.012], [0, 0.012]], skirtM, comp, 0.76);
    skirt.position.copy(base);
    const top = lathe([[0.047, 1.445], [0.1, 1.435], [0.162, 1.41], [0.183, 1.365], [0.18, 1.27], [0.163, 1.15], [0.153, 1.05], [0.168, 0.93],
      [0.176, 0.835], [0, 0.835]], blouse, comp, 0.72, 0.14, 1.25, 0.07);
    top.position.copy(base); compTop = top;
    setLimb(mk(tcyl(0.05, 0.045), skinS, comp), at(0, 1.42, -0.005), at(0, 1.54, -0.012), 0.05);
    // arms relaxed at her sides, elbows soft
    const el = (s) => at(0.205 * s, 1.1, 0.01), wr = (s) => at(0.222 * s, 0.86, 0.05);
    for (const s of [-1, 1]) {
      setBall(mk(sph, blouseArm, comp), at(0.17 * s, 1.345, 0), 0.05, 0.95);
      setLimb(mk(tcyl(0.05, 0.044), blouseArm, comp), at(0.17 * s, 1.345, 0), el(s), 0.05);
      setBall(mk(sph, blouseArm, comp), el(s), 0.045);
      setLimb(mk(tcyl(0.045, 0.039), blouseArm, comp), el(s), wr(s), 0.045);
      const hd2 = buildHand(skinS, s, comp, 0.26, 0.25); hd2.scale.setScalar(0.92);
      placeHand(hd2, wr(s), V(0.02 * s, -1, 0.06), V(s, 0, 0.35)); // fingers down, back of the hand outward, palm to the thigh
      const sf = buildFoot(comp, s, { shoe: mat(0x4a3428, 0.45) }); sf.position.set(0.085 * s, 0, 0.02); sf.rotation.y = s * 0.12; // flats, toes peeking out
    }
    const hd = buildHead(comp, { skin: skinS, skinD: skinSd, hair: hairDark, brow: dark, k: 1.06, line: hairline(0.6, -0.45, -0.75, false, 0.75, 0.16), female: true, bun: true });
    hd.position.copy(at(0, 1.585, 0)); compHead = hd;
    hd.rotation.set(0.22, 0.2, 0); // looking down at Pak Budi
    // behind his right shoulder, turned toward him; far enough back to stay out of the close side shots
    comp.position.set(-1.05, 0, -1.25); comp.rotation.y = 0.42;
  }

  const ctx = overlay ? overlay.getContext("2d") : null;
  if (overlay) { overlay.width = w; overlay.height = h; }

  function placeBody(p) {
    const T = (v) => v.clone().applyQuaternion(p.q);
    trunk.position.copy(p.hipC); trunk.quaternion.copy(p.q);
    setBall(B.pelvis, p.hipC.clone().add(V(0, 0.0, 0.01)), 0.178, 0.55, 0.68); // stays inside the shirt hem
    setLimb(B.neck, p.shC.clone().add(T(V(0, 0.02, -0.008))), p.head.clone().add(T(V(0, 0.0, -0.014))), 0.048);
    head.position.copy(p.head.clone().add(T(V(0, 0.03, 0))));
    head.quaternion.copy(p.q).multiply(NOD);
    [[p.shL, p.elL, p.wrL], [p.shR, p.elR, p.wrR]].forEach(([s, e, wv], i) => {
      // the sleeve starts narrow inside the shoulder cap and flares to the hem, so neither the arm nor the
      // sleeve rim can poke out of the shoulder; every arm part keeps the trunk's roll (no spinning batik)
      const side = T(V(1, 0, 0));
      B.cap[i].position.copy(s).add(T(V(0, -0.01, 0))); B.cap[i].quaternion.copy(p.q); B.cap[i].scale.set(0.054, 0.05, 0.048);
      setLimbR(B.sleeve[i], s, s.clone().lerp(e, 0.55), 0.046, side);
      setLimbR(B.ua[i], s.clone().lerp(e, 0.35), e, 0.042, side);
      setBall(B.el[i], e, 0.039);
      setLimbR(B.fa[i], e, wv, 0.039, side);
      setBall(B.wr[i], wv, 0.0305); // rounds off the wrist so the forearm never ends in a visible rim
      // clasped hands: fingers point along the forearms (turned toward the midline), palms face each other,
      // backs of the hands face outward, thumbs end up on top
      // fingers point along the reach (shoulder centre -> clasp), backs of the hands face out to either side
      const sg = i === 0 ? 1 : -1, d = p.P.clone().sub(p.shC).normalize();
      if (p.ex === "forward") { d.y = -0.06; d.normalize(); } // on the towel the clasp stays level, little fingers down
      const flat = d.clone(); flat.y = 0; flat.normalize();
      const out = V(0, 1, 0).cross(flat).normalize().multiplyScalar(sg);
      out.sub(d.clone().multiplyScalar(out.dot(d))).normalize();
      placeHand(B.hand[i], wv, d, out);
    });
    const hL = p.hipC.clone().add(V(0.1, 0, 0)), hR = p.hipC.clone().add(V(-0.1, 0, 0));
    const kL = V(0.12, 0.52, 0.44), kR = V(-0.12, 0.52, 0.44), aL = V(0.12, 0.09, 0.48), aR = V(-0.12, 0.09, 0.48);
    setLimb(B.th[0], hL, kL, 0.088); setLimb(B.th[1], hR, kR, 0.088);
    setBall(B.kn[0], kL, 0.068); setBall(B.kn[1], kR, 0.068);
    setLimb(B.sh[0], kL, aL, 0.064); setLimb(B.sh[1], kR, aR, 0.064);
    [[aL, 0], [aR, 1]].forEach(([a, i]) => setLimb(B.ankle[i], a.clone().add(V(0, 0.015, 0)), V(a.x, 0.045, a.z + 0.004), 0.031));
    towel.position.set(0, 0.766, (p.wrL.z + p.wrR.z) / 2 + 0.05);
  }
  function setCam(a, b, k) {
    const A = typeof a === "string" ? CAMS[a] : a, B = typeof b === "string" ? CAMS[b] : (b || A);
    camera.position.copy(A.pos).lerp(B.pos, k);
    const look = A.look.clone().lerp(B.look, k);
    camera.fov = A.fov + (B.fov - A.fov) * k;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camera.lookAt(look);
  }
  const project = (v) => {
    const p = v.clone().project(camera);
    return [(p.x * 0.5 + 0.5) * w, (-p.y * 0.5 + 0.5) * h];
  };

  // state: { ex, ph, lean, shrug, lateral, ex2, mix, cam, cam2, camMix, room, table, phone, companion,
  //          body (bool), skel (0..1), bad (0..1), badJoints, dot, angle (0..1), angleLabel }
  function render(s) {
    const o = { lean: s.lean, shrug: s.shrug, lateral: s.lateral };
    let p = pose(s.ex, s.ph, o);
    if (s.ex2) p = lerpPose(p, pose(s.ex2, s.ph, o), s.mix || 0);
    placeBody(p);
    // a living hold: slow breathing for both, a small head drift and weight shift for her (s.time in seconds)
    const tt = s.time ?? 0, br = Math.sin((tt * 2 * Math.PI) / 4.2), br2 = Math.sin((tt * 2 * Math.PI) / 3.6 + 1.3);
    trunk.scale.set(1 + 0.006 * br, 1, 1 + 0.012 * br);
    compTop.scale.set(1 + 0.007 * br2, 1, 1 + 0.014 * br2);
    compHead.rotation.set(0.22 + 0.035 * Math.sin(tt * 0.9), 0.2 + 0.09 * Math.sin(tt * 0.55 + 1), 0.025 * Math.sin(tt * 0.7 + 2));
    comp.rotation.z = 0.006 * Math.sin(tt * 0.5);
    body.visible = s.body !== false;
    room.visible = s.room !== false;
    table.visible = s.table ?? s.ex === "forward";
    phone.visible = s.phone !== false;
    comp.visible = !!s.companion;
    setCam(s.cam || "side", s.cam2, s.camMix || 0);
    renderer.render(scene, camera);
    if (ctx) {
      ctx.clearRect(0, 0, w, h);
      const pts = landmarks(p).map(project);
      const a = s.skel ?? 0;
      if (a > 0) drawSkeleton(ctx, pts, { alpha: a, bad: s.bad || 0, badJoints: s.badJoints, dot: s.dot || 7, reveal: s.reveal ?? 1 });
      if (s.angle > 0) {
        const hip = project(p.hipC), sh = project(p.shC), up = project(p.hipC.clone().add(V(0, 0.55, 0)));
        drawAngle(ctx, hip, up, sh, s.angle, s.angleLabel ?? `${Math.round(p.leanDeg)}°`, s.angleScale || 1, s.angleTone);
      }
    }
    return { metrics: metrics(p), pose: p, project };
  }

  await renderer.compileAsync(scene, camera);
  render({ ex: "forward", ph: 0 });
  const px = new Uint8Array(4);
  const gl = renderer.getContext();
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  return { render, renderer, camera };
}

// 33-landmark overlay. reveal 0..1 makes points appear head-to-toe.
export function drawSkeleton(ctx, pts, o = {}) {
  const dot = o.dot || 7, bad = o.bad || 0;
  const badSet = new Set(o.badJoints || [12, 11, 24, 23, 0]);
  const order = (i) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32].indexOf(i) / 32;
  const rev = o.reveal ?? 1;
  const vis = (i) => order(i) <= rev * 1.0001;
  ctx.save();
  ctx.globalAlpha = o.alpha ?? 1;
  ctx.lineCap = "round";
  for (const [i, j] of CONNECTIONS) {
    if (!vis(i) || !vis(j)) continue;
    const hot = bad > 0 && badSet.has(i) && badSet.has(j);
    ctx.strokeStyle = hot ? `rgba(242,100,67,${0.5 + 0.5 * bad})` : o.line || "rgba(255,255,255,0.95)";
    ctx.lineWidth = hot ? dot * 0.95 : dot * 0.55;
    ctx.beginPath(); ctx.moveTo(...pts[i]); ctx.lineTo(...pts[j]); ctx.stroke();
  }
  pts.forEach(([x, y], i) => {
    if (!vis(i)) return;
    const hot = bad > 0 && badSet.has(i);
    ctx.fillStyle = hot ? "#F26443" : o.fill || "#FFFFFF";
    ctx.strokeStyle = o.stroke || "#14302A";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, hot ? dot * 1.35 : dot, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });
  ctx.restore();
}

// coral lean angle: dashed vertical from the hip, trunk line, arc and label. k = 0..1 draw progress
// Trunk-lean gauge, drawn in three beats as k goes 0 -> 1:
//   1. a white dashed "upright" reference rises from the hip,
//   2. the amber trunk line sweeps away from it while the wedge fills and the number counts up,
//   3. a white card with the angle pops in on a leader line, outside the body.
// Every stroke gets a soft dark halo so it reads on the batik shirt and on the pale wall alike.
const easeOut = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const backOut = (x) => { const t = clamp(x, 0, 1) - 1, c = 1.6; return 1 + (c + 1) * t * t * t + c * t * t; };
export const GAUGE = { amber: "#FFBA38", amberDeep: "#F2A20F", ink: "#14302A", white: "#FFFFFF" };
// tone "teal" = within the threshold (upright), default amber = over it
export function drawAngle(ctx, hip, up, sh, k, label, scale = 1, tone = "amber") {
  const C = tone === "teal" ? { line: "#0AAFA0", deep: "#0B7C77", fill: [10, 175, 160] } : { line: GAUGE.amber, deep: GAUGE.amberDeep, fill: [255, 186, 56] };
  const kk = clamp(k, 0, 1);
  if (kk <= 0) return;
  const S = scale;
  const s1 = easeOut(kk / 0.25), s2 = easeOut((kk - 0.18) / 0.62), s3 = (kk - 0.3) / 0.35; // the card is up while the number still counts
  const aUp = Math.atan2(up[1] - hip[1], up[0] - hip[0]), aSh = Math.atan2(sh[1] - hip[1], sh[0] - hip[0]);
  let dA = aSh - aUp; while (dA > Math.PI) dA -= 2 * Math.PI; while (dA < -Math.PI) dA += 2 * Math.PI;
  const lenUp = Math.hypot(up[0] - hip[0], up[1] - hip[1]), lenSh = Math.hypot(sh[0] - hip[0], sh[1] - hip[1]);
  const at = (a, r) => [hip[0] + Math.cos(a) * r, hip[1] + Math.sin(a) * r];
  const line = (p0, p1, col, w, dash) => {
    ctx.setLineDash(dash || []);
    ctx.strokeStyle = "rgba(12,32,27,0.32)"; ctx.lineWidth = w + 6 * S;
    ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke();
    ctx.setLineDash([]);
  };
  const dot = (p, r, fill, ring) => {
    ctx.fillStyle = "rgba(12,32,27,0.3)"; ctx.beginPath(); ctx.arc(p[0], p[1], r + 3 * S, 0, 7); ctx.fill();
    ctx.fillStyle = ring; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill();
    ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(p[0], p[1], r * 0.55, 0, 7); ctx.fill();
  };
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const a = aUp + dA * s2, R = lenUp * 0.64;
  // wedge: a soft amber fan between upright and trunk
  if (s2 > 0) {
    const g = ctx.createRadialGradient(hip[0], hip[1], 0, hip[0], hip[1], R);
    g.addColorStop(0, `rgba(${C.fill},0.25)`); g.addColorStop(1, `rgba(${C.fill},0.72)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(...hip); ctx.arc(hip[0], hip[1], R, aUp, a, dA < 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(12,32,27,0.3)"; ctx.lineWidth = 9 * S;
    ctx.beginPath(); ctx.arc(hip[0], hip[1], R, aUp, a, dA < 0); ctx.stroke();
    ctx.strokeStyle = C.line; ctx.lineWidth = 5 * S;
    ctx.beginPath(); ctx.arc(hip[0], hip[1], R, aUp, a, dA < 0); ctx.stroke();
  }
  // 1 · upright reference
  line(hip, at(aUp, lenUp * s1), "rgba(255,255,255,0.95)", 3.5 * S, [12 * S, 10 * S]);
  // 2 · trunk line sweeping to the shoulder
  if (s2 > 0) {
    line(hip, at(a, lenSh), C.line, 6.5 * S);
    dot(at(a, lenSh), 7 * S, C.deep, GAUGE.white);
  }
  dot(hip, 8 * S, GAUGE.ink, GAUGE.white);
  // 3 · the number card, on the open side of the wedge, linked by a leader line
  const target = parseFloat(String(label).replace(",", "."));
  const shown = Number.isFinite(target) ? `${Math.round(target * s2)}°` : label;
  if (s3 > 0) {
    const pop = backOut(s3), alpha = clamp(s3 * 2.2, 0, 1);
    const mid = aUp + dA * 0.5, anchor = at(mid, R);
    const side = dA > 0 ? -1 : 1; // put the card away from the trunk
    ctx.font = `700 ${Math.round(48 * S)}px Fredoka, Nunito, sans-serif`;
    const tw = ctx.measureText(shown).width;
    const cw = tw + 56 * S, ch = 76 * S;
    const cx = anchor[0] + side * (cw / 2 + 58 * S), cy = anchor[1] + 78 * S; // below-out: clear of headlines placed top-left
    ctx.globalAlpha = alpha;
    line(anchor, [cx - side * cw / 2, cy], "rgba(255,255,255,0.95)", 2.5 * S);
    dot(anchor, 4.5 * S, C.deep, GAUGE.white);
    ctx.translate(cx, cy); ctx.scale(pop, pop);
    ctx.shadowColor = "rgba(12,32,27,0.28)"; ctx.shadowBlur = 22 * S; ctx.shadowOffsetY = 6 * S;
    ctx.fillStyle = GAUGE.white; roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 18 * S); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = C.line; roundRect(ctx, -cw / 2 + 12 * S, -ch / 2 + 14 * S, 6 * S, ch - 28 * S, 3 * S); ctx.fill();
    ctx.fillStyle = GAUGE.ink; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    ctx.fillText(shown, -cw / 2 + 28 * S, 2 * S);
  }
  ctx.restore();
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

// Orthographic side projection for 2D replays (wireframe D5 panel). Returns [x,y] in a box.
export function sideProject(v, box) {
  // world z (forward) -> x to the right, world y -> up. Fit the seated figure + table into box.
  const sx = box.w / 1.75, sy = box.h / 1.45;
  const s = Math.min(sx, sy);
  return [box.x + box.w * 0.22 + v.z * s, box.y + box.h * 0.93 - v.y * s];
}

// Shared helper: the scene's classic script registers buildReady + a paused-timeline proxy tween;
// this resolves the promise once the stage exists.
export function mountScene(key, canvas, overlay, opts, stateAt) {
  window.__movaR = window.__movaR || {};
  return createStage(canvas, overlay, opts).then((stage) => {
    const draw = (t) => {
      const st = stateAt(t);
      const out = stage.render(st);
      if (st.after) st.after(out, t);
    };
    window.__movaR[key] = draw;
    draw(window.__movaT?.[key] ?? 0);
    window.__movaDone?.[key]?.();
    return stage;
  });
}
