// Cute glossy 3D characters in the brand colours: bead eyes, a little smile and pink cheeks.
// buildCharacter(kind, colour) makes the model; mountCharacters() puts live, interactive ones
// in canvases (they look at the mouse, bob gently, squish on hover and hop when clicked).
// The book's still images are rendered from the same models.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const COLOURS = {
  red: '#FF383C', yellow: '#F9E04B', blue: '#6AAEF0', ink: '#24201D', white: '#F6F4EF',
};

const glossy = (color, o = {}) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.16, ...o,
});
const matte = (color, o = {}) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.4, ...o,
});

let blushTex = null;
function blushTexture() {
  if (blushTex) return blushTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,96,110,1)'); g.addColorStop(0.5, 'rgba(255,110,120,.55)'); g.addColorStop(1, 'rgba(255,130,135,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  blushTex = new THREE.CanvasTexture(c); blushTex.colorSpace = THREE.SRGBColorSpace;
  return blushTex;
}

// Eyes, smile and cheeks, stuck onto the body's surface. (x, y) is the face centre on the
// front of `body` (facing +z); every feature is raycast onto the surface and turned to its normal.
const ray = new THREE.Raycaster();
function stick(group, body, obj, x, y, lift) {
  group.updateMatrixWorld(true);
  ray.set(new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1));
  const hit = ray.intersectObject(body, false)[0];
  if (!hit) return;
  const n = hit.face.normal.clone().transformDirection(body.matrixWorld).normalize();
  obj.position.copy(hit.point).addScaledVector(n, lift);
  obj.lookAt(obj.position.clone().add(n));
  group.add(obj);
}
function addFace(group, body, { x = 0, y = 0, s = 1, cheeks = 0.7 }) {
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: '#0E0C0B', roughness: 0.12, clearcoat: 1 });
  const hiMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const blushMat = new THREE.MeshBasicMaterial({ map: blushTexture(), transparent: true, depthWrite: false, opacity: cheeks, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.075 * s, 28, 18), eyeMat); e.scale.set(1, 1.08, 0.55); eye.add(e);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.019 * s, 12, 8), hiMat); h.position.set(0.026 * s, 0.035 * s, 0.04 * s); eye.add(h);
    stick(group, body, eye, x + side * 0.2 * s, y + 0.05 * s, 0.004);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.2 * s, 0.15 * s), blushMat);
    stick(group, body, b, x + side * 0.29 * s, y - 0.05 * s, 0.006);
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.058 * s, 0.013 * s, 10, 28, Math.PI), eyeMat);
  const sm = new THREE.Group(); smile.rotation.z = Math.PI; sm.add(smile);
  stick(group, body, sm, x, y - 0.035 * s, 0.006);
}

function roundedTriangle(pts, r) {
  // pts: three corners; r: corner radius
  const shape = new THREE.Shape();
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i], prev = pts[(i + n - 1) % n], next = pts[(i + 1) % n];
    const a = new THREE.Vector2().subVectors(prev, p).normalize().multiplyScalar(r).add(p);
    const b = new THREE.Vector2().subVectors(next, p).normalize().multiplyScalar(r).add(p);
    if (i === 0) shape.moveTo(a.x, a.y); else shape.lineTo(a.x, a.y);
    shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
  }
  shape.closePath();
  return shape;
}
const puffy = (shape, depth, bevel) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 32 });
  g.translate(0, 0, -depth / 2); g.computeVertexNormals();
  return g;
};
const V = (x, y) => new THREE.Vector2(x, y);

const builders = {
  // a soft cube robot with a ball on an antenna (the dot on the i)
  cube(color, accent) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(1, 0.94, 0.92, 8, 0.3), color === COLOURS.ink ? matte(color) : glossy(color));
    g.add(body);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 12), new THREE.MeshStandardMaterial({ color: '#1A1715', roughness: 0.4 }));
    stem.position.y = 0.6; g.add(stem);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 20), glossy(accent));
    ball.position.y = 0.76; g.add(ball);
    addFace(g, body, { y: -0.08, s: 1.15, cheeks: color === COLOURS.ink ? 0.6 : 0.75 });
    g.userData.ball = ball;
    return g;
  },
  // a puffy play button
  play(color) {
    const g = new THREE.Group();
    const shape = roundedTriangle([V(-0.42, 0.56), V(-0.42, -0.56), V(0.6, 0)], 0.22);
    const body = new THREE.Mesh(puffy(shape, 0.26, 0.14), glossy(color));
    body.position.x = -0.06; g.add(body);
    addFace(g, body, { x: -0.1, y: 0, s: 0.92 });
    return g;
  },
  // a chubby paper plane
  plane(color) {
    const g = new THREE.Group();
    const mat = glossy(color);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 32), mat);
    body.scale.set(0.82, 0.66, 1.05); g.add(body);
    const wingShape = roundedTriangle([V(0, 0.26), V(0, -0.2), V(0.6, -0.36)], 0.12);
    for (const side of [-1, 1]) {
      const w = new THREE.Mesh(puffy(wingShape, 0.07, 0.07), mat);
      w.rotation.x = -Math.PI / 2; w.scale.x = side;
      w.position.set(side * 0.26, -0.02, -0.08); w.rotation.z = side * 0.08; g.add(w);
    }
    const fin = new THREE.Mesh(puffy(roundedTriangle([V(0, 0), V(-0.4, 0), V(-0.44, 0.46)], 0.1), 0.07, 0.07), mat);
    fin.rotation.y = Math.PI / 2; fin.position.set(0, 0.12, -0.28); g.add(fin);
    addFace(g, body, { y: 0.0, s: 0.8 });
    return g;
  },
  // a stepped bar chart buddy with a red ball on top
  bars(color, accent) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    const w = 0.34, h = [0.5, 0.78, 1.06], x0 = -0.51, r = 0.08;
    s.moveTo(x0 + r, 0); s.lineTo(x0 + 3 * w - r, 0); s.quadraticCurveTo(x0 + 3 * w, 0, x0 + 3 * w, r);
    s.lineTo(x0 + 3 * w, h[2] - r); s.quadraticCurveTo(x0 + 3 * w, h[2], x0 + 3 * w - r, h[2]);
    s.lineTo(x0 + 2 * w + r, h[2]); s.quadraticCurveTo(x0 + 2 * w, h[2], x0 + 2 * w, h[2] - r);
    s.lineTo(x0 + 2 * w, h[1]); s.lineTo(x0 + w + r, h[1]); s.quadraticCurveTo(x0 + w, h[1], x0 + w, h[1] - r);
    s.lineTo(x0 + w, h[0]); s.lineTo(x0 + r, h[0]); s.quadraticCurveTo(x0, h[0], x0, h[0] - r);
    s.lineTo(x0, r); s.quadraticCurveTo(x0, 0, x0 + r, 0);
    const body = new THREE.Mesh(puffy(s, 0.42, 0.1), matte(color));
    body.position.y = -0.5; g.add(body);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.09, 32, 20), glossy(accent));
    ball.position.set(x0 + 2.5 * w, h[2] - 0.5 + 0.17, 0); g.add(ball);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.1, 12), new THREE.MeshStandardMaterial({ color: '#1A1715' }));
    stem.position.set(ball.position.x, h[2] - 0.5 + 0.08, 0); g.add(stem);
    addFace(g, body, { x: 0, y: -0.2, s: 0.9 });
    return g;
  },
};

// ---- About-section crew ----
const inkMat = () => new THREE.MeshPhysicalMaterial({ color: '#1A1715', roughness: 0.35, clearcoat: 0.6 });
Object.assign(builders, {
  // a microphone: glossy round head with a face, a collar and a short handle
  mic(color, accent) {
    const g = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 48, 32), glossy(color));
    head.position.y = 0.2; g.add(head);
    // grille over the top of the head
    const gc = document.createElement('canvas'); gc.width = 512; gc.height = 256;
    const gx = gc.getContext('2d'); gx.strokeStyle = 'rgba(90,8,12,.55)'; gx.lineWidth = 5;
    for (let i = 0; i <= 512; i += 22) { gx.beginPath(); gx.moveTo(i, 0); gx.lineTo(i, 256); gx.stroke(); }
    for (let j = 0; j <= 256; j += 22) { gx.beginPath(); gx.moveTo(0, j); gx.lineTo(512, j); gx.stroke(); }
    const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace;
    const grille = new THREE.Mesh(new THREE.SphereGeometry(0.446, 48, 24, 0, Math.PI * 2, 0, 1.0),
      new THREE.MeshPhysicalMaterial({ map: gt, transparent: true, roughness: 0.4, clearcoat: 0.6, depthWrite: false }));
    grille.position.y = 0.2; g.add(grille);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 16, 40), glossy(accent));
    collar.rotation.x = Math.PI / 2; collar.position.y = -0.2; g.add(collar);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.11, 0.52, 32), inkMat());
    handle.position.y = -0.46; g.add(handle);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), inkMat());
    cap.position.y = -0.72; cap.scale.y = 0.5; g.add(cap);
    addFace(g, head, { y: 0.2, s: 0.9 });
    return g;
  },
  // a toolbox: soft box body, a lid seam and a red handle on top
  toolbox(color, accent) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(1.14, 0.74, 0.62, 8, 0.2), color === COLOURS.ink ? matte(color) : glossy(color));
    body.position.y = -0.12; g.add(body);
    const seam = new THREE.Mesh(new RoundedBoxGeometry(1.17, 0.05, 0.65, 4, 0.02), glossy(accent));
    seam.position.y = 0.1; g.add(seam);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 16, 40, Math.PI), glossy(accent));
    handle.position.y = 0.26; g.add(handle);
    for (const x of [-0.24, 0.24]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.06, 20), inkMat());
      post.position.set(x, 0.26, 0); g.add(post);
    }
    const latch = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.1, 0.06, 3, 0.025), glossy(accent));
    latch.position.set(0, 0.06, 0.32); g.add(latch);
    addFace(g, body, { y: -0.22, s: 1 });
    return g;
  },
  // a suitcase: tall soft case with a handle, little wheels and travel stickers
  suitcase(color, accent) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(0.86, 1.0, 0.46, 8, 0.18), glossy(color));
    body.position.y = -0.05; g.add(body);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 16, 40, Math.PI), inkMat());
    handle.position.y = 0.45; g.add(handle);
    for (const x of [-0.28, 0.28]) {
      const w = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), inkMat());
      w.position.set(x, -0.58, 0.1); g.add(w);
    }
    const sticker = (col, x, y, r, rot = 0) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.012, 32), glossy(col, { roughness: 0.45 }));
      const holder = new THREE.Group(); m.rotation.x = Math.PI / 2; m.rotation.y = rot; holder.add(m);
      stick(g, body, holder, x, y, 0.006);
    };
    sticker(accent, -0.25, 0.26, 0.09);
    sticker(COLOURS.blue, 0.27, 0.3, 0.07);
    sticker(COLOURS.yellow, 0.22, -0.38, 0.06);
    addFace(g, body, { y: -0.08, s: 0.95 });
    return g;
  },
});

// ---------- the "mikka" logo as a glossy 3D word ----------
// Outline of the logo (same path as the #logo symbol in BrandSymbols.astro; the i has no dot,
// the red dot is added as a ball). Absolute M/L/H/V/Q/Z commands only.
const LOGO_PATH = 'M110 0V-420H20V-600H204V-500H246Q280 -553 331.5 -582Q383 -611 460 -611Q533 -611 584.5 -586.5Q636 -562 668 -515H672Q743 -611 876 -611Q995 -611 1064.5 -542Q1134 -473 1134 -357V0H950V-321Q950 -447 832 -447Q714 -447 714 -321V0H530V-321Q530 -447 410 -447Q352 -447 323 -416Q294 -385 294 -321V0ZM1245 0V-600H1429V0ZM1544 0V-840H1728V-403H1732L1950 -600H2168L1920 -376L2186 0H1972L1790 -264L1728 -214V0ZM2246 0V-840H2430V-403H2434L2652 -600H2870L2622 -376L2888 0H2674L2492 -264L2430 -214V0ZM3149 11Q3041 11 2980.5 -40.5Q2920 -92 2920 -178Q2920 -267 2983.5 -315.5Q3047 -364 3165 -364H3326V-386Q3326 -468 3222 -468Q3130 -468 3110 -406H2928Q2949 -508 3023 -560Q3097 -612 3221 -612Q3358 -612 3430 -551.5Q3502 -491 3502 -375V-180H3588V0H3404V-100H3362Q3331 -46 3280 -17.5Q3229 11 3149 11ZM3177 -127Q3221 -127 3254.5 -142Q3288 -157 3307 -183Q3326 -209 3326 -241V-244H3173Q3096 -244 3096 -187Q3096 -158 3117.5 -142.5Q3139 -127 3177 -127Z';
const LOGO_DOT = { x: 1337, y: -742, r: 118 };
function logoShapes() {
  const sp = new THREE.ShapePath();
  const t = LOGO_PATH.match(/[MLHVQZ]|-?\d*\.?\d+/g);
  let i = 0, x = 0, y = 0, cmd = '';
  const n = () => +t[i++];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) cmd = t[i++];
    if (cmd === 'M') { x = n(); y = n(); sp.moveTo(x, -y); cmd = 'L'; }
    else if (cmd === 'L') { x = n(); y = n(); sp.lineTo(x, -y); }
    else if (cmd === 'H') { x = n(); sp.lineTo(x, -y); }
    else if (cmd === 'V') { y = n(); sp.lineTo(x, -y); }
    else if (cmd === 'Q') { const cx = n(), cy = n(); x = n(); y = n(); sp.quadraticCurveTo(cx, -cy, x, -y); }
    else if (cmd === 'Z') { cmd = ''; }
    else i++;
  }
  // the path is drawn in SVG direction; with y flipped, outer outlines run counter-clockwise
  return sp.toShapes(false);
}
builders.word = (color, accent) => {
  const g = new THREE.Group();
  const s = 4.5 / 3560;
  const depth = 200;
  const geo = new THREE.ExtrudeGeometry(logoShapes(), {
    depth, curveSegments: 10, bevelEnabled: true, bevelThickness: 28, bevelSize: 12, bevelSegments: 5,
  });
  const cy = (840 - 11) / 2; // vertical middle of the word (flipped SVG units)
  geo.translate(-3560 / 2, -cy, -depth / 2);
  geo.scale(s, s, s);
  const word = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#14110F', roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.3, specularIntensity: 0.45 }));
  g.add(word);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(LOGO_DOT.r * s * 1.05, 40, 28), glossy(accent));
  dot.position.set((LOGO_DOT.x - 3560 / 2) * s, (-LOGO_DOT.y - cy) * s, 0);
  g.add(dot);
  g.rotation.x = -0.12;
  g.position.y = 0.28;
  return g;
};

export function buildCharacter(kind, color, accent = COLOURS.red) {
  const g = builders[kind](color, accent);
  const pivot = new THREE.Group(); pivot.add(g);
  return pivot;
}

export function makeStage(renderer) {
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 1.9); key.position.set(-2, 3, 3); scene.add(key);
  scene.add(new THREE.HemisphereLight('#ffffff', '#d9d4cc', 0.6));
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0.35, 4.4); camera.lookAt(0, 0.05, 0);
  return { scene, camera };
}

export function makeRenderer(canvas, opts = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, ...opts });
  r.setClearColor(0x000000, 0);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 0.95;
  return r;
}

// ---------- live characters ----------
// els: elements with data-character="kind" data-colour="name" [data-accent="name"], each holding a <canvas>
export function mountCharacters(els) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = [];
  for (const el of els) {
    const canvas = el.querySelector('canvas');
    let renderer;
    try { renderer = makeRenderer(canvas); } catch (e) { continue; }
    const { scene, camera } = makeStage(renderer);
    // closer in, and aimed above the character so a hop has headroom
    camera.position.set(0, 0.5, 4.3); camera.lookAt(0, 0.3, 0);
    const kind = el.dataset.character;
    const ch = buildCharacter(kind, COLOURS[el.dataset.colour] || COLOURS.ink, COLOURS[el.dataset.accent] || COLOURS.red);
    const baseYaw = +el.dataset.yaw || 0;
    const turn = el.dataset.turn ? +el.dataset.turn : 1; // how far it turns to follow the mouse
    ch.rotation.y = baseYaw; scene.add(ch);
    const it = { el, canvas, renderer, scene, camera, ch, baseYaw, turn, look: { x: 0, y: 0 }, sl: { x: 0, y: 0 }, squish: 0, sv: 0, hop: 0, hv: 0, spin: 0, visible: false, size: 0 };
    items.push(it);
    const card = el.closest('[data-character-host]') || el;
    card.addEventListener('pointerenter', () => { it.sv -= 0.06; });
    card.addEventListener('click', () => { if (it.hop === 0 && it.hv === 0) { it.hv = 0.075; it.spin = 1; } });
    new IntersectionObserver(([e]) => { it.visible = e.isIntersecting; kick(); }).observe(el);
  }
  if (!items.length) return;

  const resize = (it) => {
    const r = it.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const s = Math.round(r.width * dpr);
    if (s && s !== it.size) { it.size = s; it.renderer.setPixelRatio(dpr); it.renderer.setSize(r.width, r.height, false); it.camera.aspect = r.width / r.height; it.camera.updateProjectionMatrix(); }
  };

  window.addEventListener('pointermove', (e) => {
    for (const it of items) {
      const r = it.canvas.getBoundingClientRect();
      it.look.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45)));
      it.look.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.45)));
    }
    kick();
  }, { passive: true });

  let raf = 0; const t0 = performance.now();
  const frame = (now) => {
    const t = (now - t0) / 1000;
    let any = false;
    for (const it of items) {
      if (!it.visible) continue;
      any = true; resize(it);
      if (reduce) { it.sl.x = it.look.x; it.sl.y = it.look.y; }
      else { it.sl.x += (it.look.x - it.sl.x) * 0.08; it.sl.y += (it.look.y - it.sl.y) * 0.08; }
      // squish spring
      it.sv += -it.squish * 0.18; it.sv *= 0.78; it.squish += it.sv;
      // hop with gravity
      if (it.hv !== 0 || it.hop > 0) { it.hop += it.hv; it.hv -= 0.006; if (it.hop <= 0) { it.hop = 0; it.hv = 0; it.sv -= 0.05; } }
      if (it.spin > 0) it.spin = Math.max(0, it.spin - 0.022);
      const bob = reduce ? 0 : Math.sin(t * 2 + it.baseYaw * 3) * 0.035;
      it.ch.position.y = bob + it.hop;
      const k = 1 - it.spin, turn = it.spin > 0 ? k * k * (3 - 2 * k) * Math.PI * 2 : 0;
      it.ch.rotation.y = it.baseYaw + it.sl.x * 0.6 * it.turn + turn;
      it.ch.rotation.x = it.sl.y * 0.3 * it.turn;
      it.ch.scale.set(1 - it.squish * 0.6, 1 + it.squish, 1 - it.squish * 0.6);
      it.renderer.render(it.scene, it.camera);
      if (!it.shown) { it.shown = true; it.el.classList.add('is-live'); }
    }
    raf = any && !reduce ? requestAnimationFrame(frame) : 0;
    if (reduce && any) raf = 0;
  };
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  window.addEventListener('resize', kick);
  kick();
}
