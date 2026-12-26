// 3D desk scene for the hero, and the full-screen camera tour.
// Built from simple shapes with three.js; the board, laptop and phone screens are
// drawn on canvases so their text stays sharp and easy to change.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { openVideo, isVideoOpen, bindVideoButtons } from './video-modal.js';

// Matches the brand render: a white desk, white laptop with an ink and red bar chart,
// a white cube pot, a yellow mug and a polaroid of Mikka.
const COLORS = {
  desk: '#F7F6F2', metal: '#F2F1ED', board: '#15110E', laptop: '#D5D7DA', keys: '#1C1C1E',
  chair: '#2A2522', chairBase: '#F2F1ED', mug: '#FBEB6B', coffee: '#3B2A20', pot: '#F7F6F2', soil: '#3B2A20',
  leaves: ['#2E6B45', '#3A7D52', '#25603D', '#438A5C'], phone: '#15110E', frame: '#FFFFFF',
};
const PAPER = ['#FFFFFF', '#F1F0EC', '#FDF8D2', '#E4F0FC'];
const INK = '#15110E', RED = '#FF383C', BLUE = '#7CB8F2', YELLOW = '#FBEB6B', MUTED = '#57504A';
const HAND = (px) => `400 ${Math.round(px * 1.25)}px "Reenie Beanie", "Segoe Print", cursive`;
const SANS = (w, px) => `${w >= 700 ? 800 : 600} ${px}px "Funnel Display", "Funnel Sans", system-ui, sans-serif`;

// The wordmark, drawn from the same outline as the site logo (viewBox 0 -870 3560 890)
const LOGO_PATH = 'M110 0V-420H20V-600H204V-500H246Q280 -553 331.5 -582Q383 -611 460 -611Q533 -611 584.5 -586.5Q636 -562 668 -515H672Q743 -611 876 -611Q995 -611 1064.5 -542Q1134 -473 1134 -357V0H950V-321Q950 -447 832 -447Q714 -447 714 -321V0H530V-321Q530 -447 410 -447Q352 -447 323 -416Q294 -385 294 -321V0ZM1245 0V-600H1429V0ZM1544 0V-840H1728V-403H1732L1950 -600H2168L1920 -376L2186 0H1972L1790 -264L1728 -214V0ZM2246 0V-840H2430V-403H2434L2652 -600H2870L2622 -376L2888 0H2674L2492 -264L2430 -214V0ZM3149 11Q3041 11 2980.5 -40.5Q2920 -92 2920 -178Q2920 -267 2983.5 -315.5Q3047 -364 3165 -364H3326V-386Q3326 -468 3222 -468Q3130 -468 3110 -406H2928Q2949 -508 3023 -560Q3097 -612 3221 -612Q3358 -612 3430 -551.5Q3502 -491 3502 -375V-180H3588V0H3404V-100H3362Q3331 -46 3280 -17.5Q3229 11 3149 11ZM3177 -127Q3221 -127 3254.5 -142Q3288 -157 3307 -183Q3326 -209 3326 -241V-244H3173Q3096 -244 3096 -187Q3096 -158 3117.5 -142.5Q3139 -127 3177 -127Z';
function drawLogo(x, left, top, width, color = INK) {
  const k = width / 3560;
  x.save(); x.translate(left, top + 870 * k); x.scale(k, k);
  x.fillStyle = color; x.fill(new Path2D(LOGO_PATH));
  x.fillStyle = RED; x.beginPath(); x.arc(1337, -742, 118, 0, Math.PI * 2); x.fill();
  x.restore();
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- small helpers ----------
const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...extra });
function solid(geo, material, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const rbox = (w, h, d, r, material, opts) => solid(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) / 2 - 1e-4)), material, opts);
const cyl = (rt, rb, h, material, seg = 32, opts) => solid(new THREE.CylinderGeometry(rt, rb, h, seg), material, opts);

let maxAniso = 4;
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
}
function rr(x, px, py, w, h, r) {
  x.beginPath();
  x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r);
  x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath();
}
function sticky(x, cx, cy, w, h, color, text, rot = 0, size = 44) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  x.shadowColor = 'rgba(0,0,0,.18)'; x.shadowBlur = 14; x.shadowOffsetY = 6;
  x.fillStyle = color; x.fillRect(-w / 2, -h / 2, w, h);
  x.shadowColor = 'transparent';
  x.fillStyle = RED; x.beginPath(); x.arc(0, -h / 2 + 14, 7, 0, Math.PI * 2); x.fill();
  x.fillStyle = INK; x.font = HAND(size); x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 0, 8);
  x.restore();
}
function arrow(x, x1, y1, x2, y2, color = INK, width = 5) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  x.strokeStyle = color; x.fillStyle = color; x.lineWidth = width; x.lineCap = 'round';
  x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 - 10, x2, y2); x.stroke();
  x.beginPath(); x.moveTo(x2, y2);
  x.lineTo(x2 - 18 * Math.cos(a - 0.45), y2 - 18 * Math.sin(a - 0.45));
  x.lineTo(x2 - 18 * Math.cos(a + 0.45), y2 - 18 * Math.sin(a + 0.45)); x.closePath(); x.fill();
}
function pill(x, px, py, w, h, fill, text, color = '#fff', size = 46, stroke) {
  rr(x, px, py, w, h, h / 2); x.fillStyle = fill; x.fill();
  if (stroke) { x.strokeStyle = stroke; x.lineWidth = 3; x.stroke(); }
  x.fillStyle = color; x.font = HAND(size); x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, px + w / 2, py + h / 2 + 3);
}
function paper(x, w, h, color, title) {
  x.fillStyle = color; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(0,0,0,.06)'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
  x.fillStyle = INK; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  let size = 76; x.font = HAND(size);
  while (size > 44 && x.measureText(title).width > w - 80) { size -= 4; x.font = HAND(size); }
  x.fillText(title, 40, 82);
}

// ---------- board panels (1024 x 500) ----------
const PANELS = [
  (x, w, h) => { // GTM strategy & PMF
    paper(x, w, h, PAPER[0], 'AI product GTM');
    sticky(x, 140, 210, 170, 110, YELLOW, 'ICP', -0.05, 50);
    sticky(x, 375, 215, 210, 110, '#FFFFFF', 'Positioning', 0.04, 44);
    sticky(x, 605, 205, 170, 110, '#DCEBFB', 'Launch', -0.03, 48);
    arrow(x, 230, 215, 262, 215); arrow(x, 485, 215, 515, 212);
    // target
    const cx = 860, cy = 300;
    [[118, RED], [90, '#fff'], [62, RED], [34, '#fff'], [14, RED]].forEach(([r, c]) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); });
    arrow(x, 700, 420, cx - 10, cy + 6, INK, 6);
    pill(x, 60, 330, 210, 66, INK, 'PMF  ✓', '#fff', 44);
    x.fillStyle = MUTED; x.font = HAND(40); x.textAlign = 'left';
    x.fillText('what · who · how', 60, 460);
  },
  (x, w, h) => { // Growth & acquisition
    paper(x, w, h, PAPER[1], 'Building growth engines');
    const base = 450, hs = [60, 95, 135, 185, 245];
    hs.forEach((bh, i) => { x.fillStyle = i === hs.length - 1 ? RED : INK; rr(x, 60 + i * 90, base - bh, 62, bh, 8); x.fill(); });
    x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(40, base + 2); x.lineTo(520, base + 2); x.stroke();
    arrow(x, 70, 360, 500, 170, RED, 6);
    pill(x, 590, 190, 150, 70, '#fff', 'SEO', INK, 44, INK);
    pill(x, 760, 190, 150, 70, '#fff', 'Paid', INK, 44, INK);
    pill(x, 590, 280, 170, 70, '#fff', 'Social', INK, 44, INK);
    pill(x, 780, 280, 200, 70, '#fff', 'Outbound', INK, 44, INK);
    x.save(); x.translate(800, 410); x.rotate(-0.08);
    pill(x, -120, -40, 240, 80, RED, '60 days ↑', '#fff', 48); x.restore();
  },
  (x, w, h) => { // Content & brand
    paper(x, w, h, PAPER[2], 'Content & distribution');
    x.save(); x.shadowColor = 'rgba(0,0,0,.12)'; x.shadowBlur = 12; x.shadowOffsetY = 5;
    x.fillStyle = '#fff'; x.fillRect(50, 125, 420, 320); x.restore();
    x.strokeStyle = '#D8D4CC'; x.lineWidth = 3;
    [205, 285, 365].forEach((y) => { x.beginPath(); x.moveTo(70, y + 14); x.lineTo(450, y + 14); x.stroke(); });
    x.font = HAND(52); x.textAlign = 'left'; x.fillStyle = INK;
    x.fillText('hook', 80, 205); x.fillText('story', 80, 285); x.fillStyle = RED; x.fillText('call to action', 80, 365);
    x.fillStyle = INK; rr(x, 540, 130, 250, 150, 14); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(645, 170); x.lineTo(645, 240); x.lineTo(705, 205); x.closePath(); x.fill();
    pill(x, 540, 320, 280, 80, INK, '6M+ views', '#fff', 52);
    sticky(x, 900, 215, 130, 110, YELLOW, 'brand', 0.08, 44);
    x.fillStyle = MUTED; x.font = HAND(38); x.textAlign = 'left'; x.fillText('like · share · save', 545, 455);
  },
  (x, w, h) => { // Marketing ops & systems
    paper(x, w, h, PAPER[3], 'Marketing operations & systems');
    ['Lead', 'CRM', 'Report'].forEach((t, i) => {
      const px = 50 + i * 280;
      x.save(); x.shadowColor = 'rgba(0,0,0,.12)'; x.shadowBlur = 10; x.shadowOffsetY = 4;
      x.fillStyle = '#fff'; rr(x, px, 120, 200, 80, 10); x.fill(); x.restore();
      x.fillStyle = INK; x.font = HAND(50); x.textAlign = 'center'; x.fillText(t, px + 100, 175);
      if (i < 2) arrow(x, px + 212, 160, px + 268, 160, RED, 6);
    });
    [[240, 1], [170, 0.85], [100, 0.7]].forEach(([bw, a], i) => { x.globalAlpha = a; x.fillStyle = RED; rr(x, 170 - bw / 2, 265 + i * 62, bw, 44, 8); x.fill(); });
    x.globalAlpha = 1;
    x.fillStyle = MUTED; x.font = HAND(36); x.textAlign = 'left'; x.fillText('funnel', 60, 470);
    // gear
    const gx = 455, gy = 355; x.fillStyle = INK;
    for (let i = 0; i < 8; i++) { x.save(); x.translate(gx, gy); x.rotate((i * Math.PI) / 4); x.fillRect(-14, -78, 28, 30); x.restore(); }
    x.beginPath(); x.arc(gx, gy, 58, 0, Math.PI * 2); x.fill();
    x.fillStyle = PAPER[3]; x.beginPath(); x.arc(gx, gy, 24, 0, Math.PI * 2); x.fill();
    // pipeline card
    x.fillStyle = '#fff'; rr(x, 620, 250, 300, 200, 14); x.fill();
    x.fillStyle = INK; x.font = HAND(42); x.fillText('pipeline', 645, 300);
    [70, 110, 150].forEach((bh, i) => { x.fillStyle = i === 2 ? RED : INK; rr(x, 660 + i * 80, 430 - bh, 50, bh, 6); x.fill(); });
  },
];

function boardFace(x, w, h) {
  x.fillStyle = INK; x.fillRect(0, 0, w, h);
  x.fillStyle = '#fff'; x.font = SANS(800, 92); x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  x.fillText('What I bring', 92, 150);
  const tw = x.measureText('What I bring').width;
  x.fillStyle = RED; x.beginPath(); x.arc(92 + tw + 26, 132, 14, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#D3CCC4'; x.font = SANS(600, 46); x.textAlign = 'right';
  x.fillText('GTM · growth · content · ops', w - 92, 140);
}

function laptopScreen(x, w, h) {
  x.fillStyle = '#F1F0EC'; x.fillRect(0, 0, w, h);
  x.textBaseline = 'alphabetic'; x.textAlign = 'left';
  // wordmark: lowercase, red dot on the i
  drawLogo(x, 60, 60, 190);
  // headline
  x.fillStyle = INK; x.font = SANS(800, 50);
  ['I build the growth', 'engine, not just', 'the campaigns.'].forEach((t, i) => x.fillText(t, 60, 250 + i * 58));
  rr(x, 60, 452, 260, 72, 36); x.fillStyle = INK; x.fill();
  x.fillStyle = '#fff'; x.font = SANS(600, 28); x.textAlign = 'center'; x.fillText('Book a call', 172, 497);
  x.fillStyle = RED; x.beginPath(); x.arc(282, 488, 17, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff'; x.font = SANS(800, 22); x.fillText('→', 282, 496);
  // bar chart: ink, ink, red
  const base = 560;
  [[640, 90, INK], [740, 160, INK], [840, 290, RED]].forEach(([bx, bh, c]) => { x.fillStyle = c; rr(x, bx, base - bh, 76, bh, 12); x.fill(); });
  x.textAlign = 'left'; x.fillStyle = MUTED; x.font = SANS(600, 24); x.fillText('Click, then scroll up to explore', 60, 600);
}

function phoneScreen(x, w, h) {
  x.fillStyle = '#F1F0EC'; x.fillRect(0, 0, w, h);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  drawLogo(x, w / 2 - 110, 100, 220);
  x.fillStyle = INK; x.font = SANS(700, 76); x.fillText("Let's talk", w / 2, 400);
  x.fillStyle = MUTED; x.font = SANS(500, 34); x.fillText('30-min intro call', w / 2, 460);
  // little calendar
  x.fillStyle = '#fff'; rr(x, w / 2 - 120, 520, 240, 190, 18); x.fill();
  x.fillStyle = INK; rr(x, w / 2 - 120, 520, 240, 50, 18); x.fill(); x.fillRect(w / 2 - 120, 548, 240, 22);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    x.fillStyle = r === 1 && c === 2 ? RED : '#e4e6ea';
    x.beginPath(); x.arc(w / 2 - 78 + c * 52, 605 + r * 40, 12, 0, Math.PI * 2); x.fill();
  }
  rr(x, 50, 790, w - 100, 120, 60); x.fillStyle = INK; x.fill();
  x.fillStyle = '#fff'; x.font = SANS(700, 46); x.fillText('Book a call', w / 2, 866);
  x.fillStyle = MUTED; x.font = HAND(44); x.fillText('tap to book', w / 2, 980);
}

// MacBook Air style keyboard: black keys in a recessed well
function keyboardFace(x, w, h) {
  x.fillStyle = '#B9BBBF'; x.fillRect(0, 0, w, h);
  const rows = [14, 14, 14, 13, 12], gap = 6, top = 10, rh = (h - top * 2 - gap * 5) / 6;
  // function row (short keys)
  for (let i = 0; i < 14; i++) { const kw = (w - 20 - gap * 13) / 14; x.fillStyle = '#1C1C1E'; rr(x, 10 + i * (kw + gap), top, kw, rh * 0.62, 5); x.fill(); }
  rows.forEach((n, r) => {
    const y = top + rh * 0.62 + gap + r * (rh + gap);
    const kw = (w - 20 - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) { x.fillStyle = '#1C1C1E'; rr(x, 10 + i * (kw + gap), y, kw, rh, 6); x.fill(); }
  });
  // space bar row
  const y = top + rh * 0.62 + gap + 5 * (rh + gap) - rh * 0.05;
  const small = (w - 20) * 0.075;
  [[10, small], [10 + small + gap, small], [10 + 2 * (small + gap), small * 1.2], [10 + 2 * (small + gap) + small * 1.2 + gap, (w - 20) * 0.44], ].forEach(([px, kw]) => { x.fillStyle = '#1C1C1E'; rr(x, px, y, kw, rh * 0.95, 6); x.fill(); });
}

// ---------- the scene ----------
function buildScene(anchors) {
  const scene = new THREE.Scene();
  const root = new THREE.Group(); scene.add(root);

  // Lights
  scene.add(new THREE.HemisphereLight('#ffffff', '#d9d4cc', 1.6));
  const sun = new THREE.DirectionalLight('#ffffff', 2.4);
  sun.position.set(2.2, 4.2, 3.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -1.2, near: 0.5, far: 12 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 6;
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#fff4ec', 0.6); fill.position.set(-3, 2, 2); scene.add(fill);

  // Floor: only the shadow shows, so the page background shows through
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.14 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; root.add(floor);

  // Desk
  const deskTop = 0.76;
  const top = rbox(1.6, 0.06, 0.72, 0.028, mat(COLORS.desk, { roughness: 0.55 }));
  top.position.set(0, deskTop - 0.03, 0); root.add(top);
  const metal = mat(COLORS.metal, { roughness: 0.5 });
  [-0.7, 0.7].forEach((lx) => {
    [-0.28, 0.28].forEach((lz) => { const leg = cyl(0.022, 0.02, deskTop - 0.06, metal, 24); leg.position.set(lx, (deskTop - 0.06) / 2, lz); root.add(leg); });
  });
  const boardMetal = mat(COLORS.board, { roughness: 0.5 });

  // Board on a stand behind the desk
  const boardW = 1.8, boardH = 1.1, boardY = 0.94 + boardH / 2, boardZ = -0.42;
  const frame = rbox(boardW + 0.06, boardH + 0.06, 0.05, 0.02, mat(COLORS.board, { roughness: 0.5 }));
  frame.position.set(0, boardY, boardZ); root.add(frame);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), new THREE.MeshStandardMaterial({ map: canvasTexture(2048, 1252, boardFace), roughness: 0.85 }));
  face.position.set(0, boardY, boardZ + 0.026); face.receiveShadow = true; root.add(face);
  [-0.86, 0.86].forEach((px) => {
    const post = rbox(0.04, boardY - boardH / 2, 0.04, 0.01, boardMetal); post.position.set(px, (boardY - boardH / 2) / 2, boardZ); root.add(post);
    const foot = rbox(0.06, 0.03, 0.42, 0.01, boardMetal); foot.position.set(px, 0.015, boardZ); root.add(foot);
  });

  // Panels (2 x 2) with tape
  const pw = 0.82, ph = 0.40, tapeColors = ['#E4E1DA', '#E4E1DA', '#E4E1DA', '#E4E1DA'];
  const spots = [[-0.44, 0.16], [0.44, 0.16], [-0.44, -0.28], [0.44, -0.28]];
  spots.forEach(([px, py], i) => {
    const tex = canvasTexture(1024, 500, PANELS[i]);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    panel.position.set(px, boardY + py, boardZ + 0.03); panel.rotation.z = [0.004, -0.006, -0.003, 0.005][i];
    panel.receiveShadow = true; root.add(panel);
    const tape = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.035), new THREE.MeshStandardMaterial({ color: tapeColors[i], transparent: true, opacity: 0.88, roughness: 0.9 }));
    tape.position.set(px + (i % 2 ? 0.37 : -0.37), boardY + py + 0.19, boardZ + 0.032); tape.rotation.z = i % 2 ? -0.55 : 0.55;
    root.add(tape);
    anchors.panels.push(new THREE.Vector3(px, boardY + py, boardZ + 0.03));
  });


  // Laptop
  // Silver, MacBook Air style: thin aluminium body, black keys, big trackpad, black glass bezel with a notch
  const lap = new THREE.Group(); lap.position.set(-0.02, deskTop, 0.06); root.add(lap);
  const alu = mat(COLORS.laptop, { roughness: 0.32, metalness: 0.55 });
  const base = rbox(0.36, 0.011, 0.25, 0.005, alu); base.position.y = 0.0055; lap.add(base);
  const foot = rbox(0.33, 0.003, 0.22, 0.0015, mat('#9EA0A4', { roughness: 0.6 })); foot.position.y = 0.0015; lap.add(foot);
  const keys = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.112), new THREE.MeshStandardMaterial({ map: canvasTexture(1024, 384, keyboardFace), roughness: 0.55, metalness: 0.2 }));
  keys.rotation.x = -Math.PI / 2; keys.position.set(0, 0.0112, -0.04); keys.receiveShadow = true; lap.add(keys);
  const pad = rbox(0.15, 0.0012, 0.092, 0.006, mat('#C9CBCE', { roughness: 0.22, metalness: 0.45 })); pad.position.set(0, 0.0112, 0.068); lap.add(pad);
  const hinge = new THREE.Group(); hinge.position.set(0, 0.011, -0.122); hinge.rotation.x = -0.26; lap.add(hinge);
  const barrel = cyl(0.0045, 0.0045, 0.3, mat('#2A2A2C', { roughness: 0.5 }), 16); barrel.rotation.z = Math.PI / 2; hinge.add(barrel);
  const lid = rbox(0.36, 0.236, 0.0055, 0.005, alu); lid.position.set(0, 0.118, -0.003); hinge.add(lid);
  const bezel = rbox(0.354, 0.23, 0.001, 0.004, mat('#0B0B0C', { roughness: 0.15, metalness: 0.1 }), { cast: false }); bezel.position.set(0, 0.118, 0.0001); hinge.add(bezel);
  const screenMat = new THREE.MeshBasicMaterial({ map: canvasTexture(1024, 640, laptopScreen), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.206), screenMat);
  screen.position.set(0, 0.1155, 0.0018); hinge.add(screen);
  const notch = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.0065), new THREE.MeshBasicMaterial({ color: '#0B0B0C', polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  notch.position.set(0, 0.1155 + 0.103 - 0.003, 0.0024); hinge.add(notch);
  anchors.laptop = screen; anchors.screenMat = screenMat;

  // Phone on a small stand, right of the laptop
  const phoneG = new THREE.Group(); phoneG.position.set(0.37, deskTop, 0.1); phoneG.rotation.y = -0.32; root.add(phoneG);
  const stand = rbox(0.09, 0.02, 0.08, 0.008, mat('#F2F1ED')); stand.position.set(0, 0.01, 0); phoneG.add(stand);
  const tilt = new THREE.Group(); tilt.position.set(0, 0.018, -0.01); tilt.rotation.x = -0.32; phoneG.add(tilt);
  const body = rbox(0.078, 0.16, 0.009, 0.012, mat(COLORS.phone, { roughness: 0.3, metalness: 0.2 })); body.position.y = 0.08; tilt.add(body);
  const pScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.15), new THREE.MeshBasicMaterial({ map: canvasTexture(540, 1080, phoneScreen), toneMapped: false }));
  pScreen.position.set(0, 0.08, 0.0047); tilt.add(pScreen);
  anchors.phone = pScreen; anchors.phoneBody = body;

  // Mug
  const mug = new THREE.Group(); mug.position.set(0.6, deskTop, 0.14); root.add(mug);
  const red = mat(COLORS.mug, { roughness: 0.3 });
  const cup = cyl(0.042, 0.038, 0.095, red); cup.position.y = 0.0475; mug.add(cup);
  const coffee = cyl(0.037, 0.037, 0.004, mat(COLORS.coffee, { roughness: 0.2 }), 32, { cast: false }); coffee.position.y = 0.088; mug.add(coffee);
  const handle = solid(new THREE.TorusGeometry(0.026, 0.008, 12, 24, Math.PI), red); handle.position.set(0.04, 0.048, 0); handle.rotation.z = -Math.PI / 2; mug.add(handle);

  // Polaroid of Mikka, standing at the back right
  const pol = new THREE.Group(); pol.position.set(0.5, deskTop, -0.16); pol.rotation.y = -0.18; root.add(pol);
  const card = rbox(0.17, 0.205, 0.006, 0.002, mat(COLORS.frame, { roughness: 0.8 })); card.position.y = 0.1025; card.rotation.x = -0.12; pol.add(card);
  const photoTex = new THREE.TextureLoader().load('/assets/brand/photo.jpg', (t) => { t.needsUpdate = true; });
  photoTex.colorSpace = THREE.SRGBColorSpace;
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.146, 0.146), new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.6 }));
  photo.position.set(0, 0.02, 0.0032); card.add(photo);

  // Plant (front right corner, so it never blocks the board)
  const plant = new THREE.Group(); plant.position.set(-0.62, deskTop, 0.2); root.add(plant);
  const pot = rbox(0.13, 0.12, 0.13, 0.03, mat(COLORS.pot, { roughness: 0.55 })); pot.position.y = 0.06; plant.add(pot);
  const soil = cyl(0.064, 0.064, 0.01, mat(COLORS.soil, { roughness: 1 }), 32, { cast: false }); soil.position.y = 0.115; plant.add(soil);
  const leafGeo = new THREE.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + (i % 2) * 0.2, len = 0.16 + ((i * 37) % 7) * 0.012;
    const leaf = solid(leafGeo, mat(COLORS.leaves[i % 4], { roughness: 0.55 }));
    leaf.scale.set(0.012, len * 0.42, 0.03);
    const pivot = new THREE.Group(); pivot.position.y = 0.115; pivot.rotation.y = a;
    leaf.position.y = len * 0.36;
    const lean = new THREE.Group(); lean.rotation.z = 0.25 + ((i * 13) % 5) * 0.08; lean.add(leaf); pivot.add(lean);
    plant.add(pivot);
    anchors.leaves.push(lean);
  }

  // Office chair, front left, backrest towards the viewer
  const chair = new THREE.Group(); chair.position.set(-0.46, 0, 0.66); chair.rotation.y = 0.35; root.add(chair);
  const fabric = mat(COLORS.chair, { roughness: 0.8 }), chrome = mat(COLORS.chairBase, { roughness: 0.4 });
  const seat = rbox(0.46, 0.08, 0.44, 0.035, fabric); seat.position.y = 0.48; chair.add(seat);
  const back = rbox(0.42, 0.5, 0.07, 0.04, fabric); back.position.set(0, 0.84, 0.21); back.rotation.x = 0.1; chair.add(back);
  const postB = rbox(0.05, 0.3, 0.03, 0.01, mat(COLORS.chair)); postB.position.set(0, 0.6, 0.23); chair.add(postB);
  [-0.25, 0.25].forEach((ax) => {
    const sup = rbox(0.03, 0.16, 0.03, 0.01, mat(COLORS.chair)); sup.position.set(ax, 0.58, 0.02); chair.add(sup);
    const arm = rbox(0.06, 0.03, 0.24, 0.012, fabric); arm.position.set(ax, 0.67, 0.0); chair.add(arm);
  });
  const col = cyl(0.025, 0.025, 0.36, chrome, 20); col.position.y = 0.26; chair.add(col);
  for (let i = 0; i < 5; i++) {
    const spokeG = new THREE.Group(); spokeG.rotation.y = (i / 5) * Math.PI * 2; chair.add(spokeG);
    const spoke = rbox(0.04, 0.03, 0.3, 0.012, chrome); spoke.position.set(0, 0.07, 0.15); spokeG.add(spoke);
    const wheel = solid(new THREE.SphereGeometry(0.03, 16, 12), mat(COLORS.chair)); wheel.position.set(0, 0.03, 0.29); spokeG.add(wheel);
  }

  return scene;
}

// ---------- camera framing ----------
const FOV = 32;
function stopFor(i, anchors) {
  // center: what to look at; size: [w, h] to fit; dir: where the camera sits relative to it
  const wp = (obj) => obj.getWorldPosition(new THREE.Vector3());
  if (i === 0) return { center: new THREE.Vector3(0.02, 0.96, 0.12), size: [2.05, 2.3], dir: new THREE.Vector3(0.42, 0.3, 1) };
  if (i === 1) return { center: wp(anchors.laptop), size: [0.44, 0.3], dir: new THREE.Vector3(0.02, 0.28, 1) };
  if (i >= 2 && i <= 5) return { center: anchors.panels[i - 2].clone(), size: [0.9, 0.46], dir: new THREE.Vector3(0, 0.04, 1) };
  const c = wp(anchors.phone);
  const n = new THREE.Vector3(0, 0, 1).applyQuaternion(anchors.phone.getWorldQuaternion(new THREE.Quaternion()));
  return { center: c, size: [0.13, 0.2], dir: n.add(new THREE.Vector3(-0.05, 0.05, 0)) };
}

function viewFor(stop, W, H, inset) {
  // inset: pixels covered by the caption ({ left } on wide screens, { bottom } on phones)
  const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const areaW = W - inset.left, areaH = H - inset.bottom;
  const [w, h] = stop.size;
  const dist = Math.max(h * H / (2 * t * areaH), w * H / (2 * t * areaW)) * 1.08;
  const dir = stop.dir.clone().normalize();
  return { pos: stop.center.clone().addScaledVector(dir, dist), target: stop.center.clone(), offX: inset.left / 2, offY: inset.bottom / 2 };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// ---------- laptop screen media ----------
// The screen shows the intro still. The short muted loop plays only while the tour is stopped at the
// laptop, and is loaded the first time that happens; everywhere else the still stays, so nothing shimmers.
const SCREEN_ASPECT = 0.33 / 0.206;
function cover(tex, aspect) {
  if (aspect > SCREEN_ASPECT) { const k = SCREEN_ASPECT / aspect; tex.repeat.set(k, 1); tex.offset.set((1 - k) / 2, 0); }
  else { const k = aspect / SCREEN_ASPECT; tex.repeat.set(1, k); tex.offset.set(0, (1 - k) / 2); }
}
function laptopMedia(anchors, poster, loopSrc) {
  const mat = anchors.screenMat;
  // The loop sits on its own layer just in front of the still and fades in and out over it,
  // so going from the still to the moving clip is a soft dissolve, not a jump cut.
  const FADE = 0.7; // seconds
  let video = null, layer = null, want = false, ready = false, opacity = 0, last = 0;
  if (poster) {
    new THREE.TextureLoader().load(poster, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; cover(t, t.image.width / t.image.height);
      mat.map = t; mat.needsUpdate = true;
    });
  }
  const startVideo = () => {
    video = document.createElement('video');
    Object.assign(video, { src: loopSrc, muted: true, loop: true, playsInline: true, preload: 'auto' });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    // fade in only once frames are really coming, so there is no black flash
    video.addEventListener('playing', () => {
      if (!layer) {
        const tex = new THREE.VideoTexture(video);
        tex.colorSpace = THREE.SRGBColorSpace; cover(tex, video.videoWidth / video.videoHeight);
        layer = new THREE.Mesh(anchors.laptop.geometry, new THREE.MeshBasicMaterial({
          map: tex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
          polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
        }));
        layer.position.z = 0.0003; layer.visible = false;
        anchors.laptop.add(layer);
      }
      ready = true;
    });
  };
  return {
    // Called every frame with the frame time
    update(on, now) {
      on = on && !!loopSrc && !reduceMotion;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      if (on && !want) {
        if (!video) startVideo();
        if (opacity === 0) video.currentTime = 0; // start from the top unless it is still fading out
        video.play().catch(() => {});
      }
      want = on;
      const target = want && ready ? 1 : 0;
      if (opacity !== target) {
        opacity = target > opacity ? Math.min(1, opacity + dt / FADE) : Math.max(0, opacity - dt / FADE);
        if (opacity === 0 && !want) video?.pause();
      }
      if (layer) {
        // ease the dissolve
        layer.material.opacity = opacity * opacity * (3 - 2 * opacity);
        layer.visible = opacity > 0;
      }
    },
  };
}

// ---------- entry point ----------
export async function init(desk) {
  if (!desk) return false;
  // The board and screens are drawn with the site fonts, so wait for them first
  try {
    await Promise.all([HAND(40), SANS(500, 40), SANS(600, 40), SANS(700, 40)].map((f) => document.fonts.load(f)));
  } catch (e) { /* draw with fallback fonts */ }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return false;
  }
  if (!renderer.getContext()) return false;

  const tour = document.querySelector('[data-tour]');
  // The hero frame is tilted, which would trap a fixed-position overlay inside it. Move the tour to <body>.
  if (tour.parentElement !== document.body) document.body.appendChild(tour);
  const heroStage = desk.querySelector('[data-desk-stage]');
  const tourStage = tour.querySelector('[data-tour-stage]');
  const caps = [...tour.querySelectorAll('[data-cap]')];
  const dots = [...tour.querySelectorAll('[data-tour-dot]')];
  const capsBox = tour.querySelector('[data-tour-caps]');
  const openBtn = desk.querySelector('[data-desk-open]');
  const callUrl = desk.dataset.call;
  const last = caps.length - 1;

  maxAniso = renderer.capabilities.getMaxAnisotropy();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const anchors = { panels: [], leaves: [], laptop: null, screenMat: null, phone: null, phoneBody: null };
  const scene = buildScene(anchors);
  scene.updateMatrixWorld(true);
  const probe = document.createElement('video');
  const loop = (probe.canPlayType('video/webm; codecs="vp9"') && desk.dataset.laptopWebm) || desk.dataset.laptopMp4 || '';
  const media = laptopMedia(anchors, desk.dataset.laptopPoster, loop);
  bindVideoButtons(tour);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 40);

  const canvas = renderer.domElement;
  canvas.className = 'desk__canvas';
  heroStage.replaceChildren(canvas);
  desk.classList.add('is-ready');
  openBtn.hidden = false;

  // State
  let open = false, index = 0, W = 1, H = 1;
  let from = null, to = null, t0 = 0, dur = 1;
  const cur = { pos: new THREE.Vector3(), target: new THREE.Vector3(), offX: 0, offY: 0 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  const inset = () => {
    if (!open) return { left: 0, bottom: 0 };
    const r = capsBox.getBoundingClientRect();
    if (index === 0) return { left: 0, bottom: Math.min(H * 0.4, H - r.top + 12) };
    return W >= 900 ? { left: Math.min(W * 0.5, r.right + 24), bottom: 0 } : { left: 0, bottom: Math.min(H * 0.6, H - r.top + 12) };
  };
  const targetView = () => viewFor(stopFor(open ? index : 0, anchors), W, H, inset());
  const setCur = (v) => { cur.pos.copy(v.pos); cur.target.copy(v.target); cur.offX = v.offX; cur.offY = v.offY; };

  function resize() {
    const host = canvas.parentElement;
    W = Math.max(1, host.clientWidth); H = Math.max(1, host.clientHeight);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    if (!to) setCur(targetView());
    else to = targetView();
  }
  new ResizeObserver(resize).observe(heroStage);
  new ResizeObserver(resize).observe(tourStage);

  function flyTo(i, instant = false) {
    index = Math.max(0, Math.min(last, i));
    caps.forEach((c, k) => { c.hidden = k !== index; });
    dots.forEach((d, k) => d.setAttribute('aria-current', k === index ? 'step' : 'false'));
    tour.dataset.stop = String(index);
    from = { pos: cur.pos.clone(), target: cur.target.clone(), offX: cur.offX, offY: cur.offY };
    // wait one frame so the new caption is laid out before measuring it
    requestAnimationFrame(() => {
      to = targetView(); t0 = performance.now(); dur = instant || reduceMotion ? 1 : 1250;
    });
  }

  // Render loop: runs while the hero is on screen or the tour is open
  const tStart = performance.now();
  function frame(now) {
    const time = (now - tStart) / 1000;
    if (to) {
      const k = Math.min(1, (now - t0) / dur), e = ease(k);
      cur.pos.lerpVectors(from.pos, to.pos, e); cur.target.lerpVectors(from.target, to.target, e);
      cur.offX = from.offX + (to.offX - from.offX) * e; cur.offY = from.offY + (to.offY - from.offY) * e;
      if (k >= 1) { setCur(to); to = null; }
    }
    // gentle movement: follow the pointer in the hero, breathe slowly
    pointer.sx += (pointer.x - pointer.sx) * 0.06; pointer.sy += (pointer.y - pointer.sy) * 0.06;
    const pos = cur.pos.clone();
    if (!reduceMotion) {
      const amt = open ? 0.015 : 0.12;
      const off = pos.clone().sub(cur.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), -pointer.sx * amt + Math.sin(time * 0.35) * (open ? 0.004 : 0.02));
      pos.copy(cur.target).add(off); pos.y += pointer.sy * amt * 0.6;
      anchors.leaves.forEach((l, i) => { l.rotation.x = Math.sin(time * 0.9 + i) * 0.03; });
    }
    media.update(open && index === 1 && !to && !isVideoOpen(), now);
    camera.position.copy(pos); camera.lookAt(cur.target);
    camera.setViewOffset(W, H, -cur.offX, cur.offY, W, H);
    renderer.render(scene, camera);
  }
  let visible = true, running = false;
  const sync = () => {
    const want = open || visible;
    if (want !== running) { running = want; renderer.setAnimationLoop(want ? frame : null); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(desk);
  resize(); sync();

  // Pointer parallax
  window.addEventListener('pointermove', (e) => {
    const host = open ? tourStage : heroStage, r = host.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  }, { passive: true });

  // ----- open / close -----
  let lastFocus = null;
  function openTour() {
    if (open) return;
    lastFocus = document.activeElement;
    open = true;
    tour.hidden = false;
    tourStage.replaceChildren(canvas);
    document.documentElement.classList.add('tour-open');
    requestAnimationFrame(() => tour.classList.add('is-open'));
    resize();
    flyTo(0, true);
    sync();
    tour.querySelector('[data-tour-close]').focus({ preventScroll: true });
  }
  function closeTour() {
    if (!open) return;
    open = false;
    tour.classList.remove('is-open');
    document.documentElement.classList.remove('tour-open');
    heroStage.replaceChildren(canvas);
    tour.hidden = true;
    index = 0; to = null; resize(); sync();
    (lastFocus || openBtn).focus?.({ preventScroll: true });
  }
  const step = (d) => {
    if (d < 0 && index === 0) return closeTour();
    if (d > 0 && index === last) return;
    flyTo(index + d);
  };

  heroStage.addEventListener('click', openTour);
  openBtn.addEventListener('click', openTour);
  tour.querySelector('[data-tour-close]').addEventListener('click', closeTour);
  tour.querySelector('[data-tour-prev]').addEventListener('click', () => step(-1));
  tour.querySelector('[data-tour-next]').addEventListener('click', () => step(1));
  dots.forEach((d, k) => d.addEventListener('click', () => flyTo(k)));

  // Wheel: one stop per scroll gesture. Scrolling up moves forward, like swiping up on a phone.
  let acc = 0, lockUntil = 0, idle;
  tour.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = performance.now();
    clearTimeout(idle); idle = setTimeout(() => { acc = 0; }, 180);
    if (now < lockUntil) return;
    acc += Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX;
    if (Math.abs(acc) > 28) { step(Math.sign(acc)); acc = 0; lockUntil = now + 900; }
  }, { passive: false });

  // Touch: swipe up = next, swipe down = previous
  let touchY = null, touchX = null;
  tour.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; touchX = e.touches[0].clientX; }, { passive: true });
  tour.addEventListener('touchmove', (e) => { if (e.target.closest('[data-tour-stage]')) e.preventDefault(); }, { passive: false });
  tour.addEventListener('touchend', (e) => {
    if (touchY === null) return;
    const dy = touchY - e.changedTouches[0].clientY, dx = touchX - e.changedTouches[0].clientX;
    touchY = null;
    if (Math.max(Math.abs(dy), Math.abs(dx)) > 40) step(Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : Math.sign(dx));
  });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!open || isVideoOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); closeTour(); }
    else if (['ArrowUp', 'ArrowRight', 'PageUp'].includes(e.key) || (e.key === ' ' && !e.target.closest('a, button'))) { e.preventDefault(); step(1); }
    else if (['ArrowDown', 'ArrowLeft', 'PageDown'].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === 'Tab') {
      const f = [...tour.querySelectorAll('a[href], button')].filter((el) => !el.closest('[hidden]'));
      if (!f.length) return;
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });

  // Click inside the tour: the phone books a call; elsewhere moves to the next stop
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let downAt = null;
  tourStage.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
  tourStage.addEventListener('click', (e) => {
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hitPhone = ray.intersectObjects([anchors.phone, anchors.phoneBody], false).length > 0;
    const hitLaptop = ray.intersectObject(anchors.laptop, false).length > 0;
    if (hitLaptop && index === 1) openVideo();
    else if (hitLaptop) flyTo(1);
    else if (hitPhone && index === last) window.open(callUrl, '_blank', 'noopener');
    else if (hitPhone) flyTo(last);
    else step(1);
  });

  return true;
}
