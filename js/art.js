// Looping 3D objects on the project cards, one per project. Colours and shapes live here.
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

const W = 720, H = 540;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mat = (color, rough = .28) => new T.MeshPhysicalMaterial({ color, roughness: rough, clearcoat: .8, clearcoatRoughness: .2 });
const ORANGE = mat('#f0701c'), PEACH = mat('#ffc48c', .4), DEEP = mat('#a83c06', .5), CREAM = mat('#fff0df', .45);

const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); return o; };
const group = (...o) => { const g = new T.Group(); g.add(...o); return g; };
const ball = (r, m, ...p) => mesh(new T.SphereGeometry(r, 48, 32), m, ...p);
const rod = (a, b, r, m) => {
  const d = b.clone().sub(a), o = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 16), m);
  o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return o;
};
const extrude = (s, depth, m, ...p) => {
  const g = new T.ExtrudeGeometry(s, { depth, bevelSize: .05, bevelThickness: .05, bevelSegments: 5, curveSegments: 40 });
  g.translate(0, 0, -depth / 2); return mesh(g, m, ...p);
};
const slab = (w, h, d, r, m, ...p) => {
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return extrude(s, d, m, ...p);
};
const sway = (g, t, a = .5) => { g.rotation.y = Math.sin(t * .9) * a; g.rotation.x = .15 + Math.sin(t * .7) * .12; };

// each returns [object, animate(t)]
const SCENES = {
  'market-intel'() { // pickleball
    const g = group(ball(1.15, ORANGE));
    for (let i = 0; i < 26; i++) {
      const y = 1 - (i + .5) / 13, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      const v = new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), h = mesh(new T.CircleGeometry(.14, 28), DEEP);
      h.position.copy(v).multiplyScalar(1.152); h.lookAt(v.multiplyScalar(3)); g.add(h);
    }
    return [g, t => { g.rotation.y = t * .6; g.rotation.x = Math.sin(t * .5) * .3; }];
  },
  'padel-intel'() { // racket and ball
    const s = new T.Shape(); s.absellipse(0, 0, .88, 1, 0, Math.PI * 2);
    for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x * x + y * y < 6) { const h = new T.Path(); h.absarc(x * .27, y * .28, .055, 0, Math.PI * 2, true); s.holes.push(h); }
    const r = group(extrude(s, .16, ORANGE, 0, .45), mesh(new T.CapsuleGeometry(.14, .8, 8, 24), DEEP, 0, -1.1)), b = ball(.27, CREAM);
    r.rotation.z = -.45;
    const g = group(r, b);
    return [g, t => { sway(g, t, .6); b.position.set(1.35, .15 + Math.abs(Math.sin(t * 1.8)) * .7, .5); }];
  },
  'reclub-hosts'() { // linked hosts
    const g = group(ball(.55, ORANGE)), o = new T.Vector3();
    for (let i = 0; i < 9; i++) {
      const y = 1 - (i + .5) / 4.5, r = Math.sqrt(1 - y * y), a = i * 2.4, v = new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(1.4);
      g.add(rod(o, v, .035, DEEP), ball(.16 + i % 3 * .06, i % 2 ? CREAM : ORANGE, v.x, v.y, v.z));
    }
    return [g, t => { g.rotation.y = t * .5; g.rotation.x = .25; }];
  },
  'bd-calendar'() { // five sheets folding into one
    const sheets = [0, 1, 2, 3, 4].map(i => slab(1.8, 1.8, .05, .2, i % 2 ? PEACH : ORANGE));
    const top = sheets[4]; top.material = CREAM; top.add(slab(1.7, .32, .04, .1, ORANGE, 0, .66, .06));
    for (let x = 0; x < 4; x++) for (let y = 0; y < 3; y++) top.add(slab(.2, .2, .03, .05, x === 2 && y === 1 ? DEEP : PEACH, -.57 + x * .38, .2 - y * .38, .06));
    const g = group(...sheets);
    return [g, t => { const k = .3 + .16 * Math.sin(t * 1.2); sheets.forEach((s, i) => s.position.z = (i - 2) * k); g.rotation.set(.3, -.7 + Math.sin(t * .6) * .15, 0); }];
  },
  'attendance-bot'() { // bell
    const pts = [[0, 1], [.2, .98], [.45, .82], [.58, .5], [.64, 0], [.78, -.4], [1.02, -.66], [1.04, -.78], [.9, -.8]].map(p => new T.Vector2(...p));
    const body = mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(60), 64), ORANGE); body.material = ORANGE.clone(); body.material.side = T.DoubleSide;
    const c = ball(.25, DEEP, 0, -.92), g = group(body, c, mesh(new T.TorusGeometry(.17, .06, 16, 40), DEEP, 0, 1.12));
    return [g, t => { const s = Math.sin(t * 2.4) * .28; g.rotation.set(.15, t * .3, s); c.position.x = -s * .8; }];
  },
  'noa-procurement'() { // stock boxes
    const box = (m, x, y, z, s) => { const b = group(slab(s, s, s - .1, .06, m), slab(.2, s + .03, s - .07, .02, DEEP)); b.position.set(x, y, z); return b; };
    const b = box(CREAM, 0, .72, 0, .9), g = group(box(ORANGE, -.58, -.45, 0, 1), box(PEACH, .62, -.45, .1, 1), b);
    return [g, t => { g.rotation.set(.35, t * .4, 0); b.position.y = .72 + Math.abs(Math.sin(t * 1.3)) * .35; }];
  },
  'wfh-wiki'() { // magnifier over a page
    const page = slab(1.7, 2.1, .06, .14, CREAM); [.7, .4, .1, -.2, -.5].forEach((y, i) => page.add(slab(i % 2 ? .9 : 1.2, .06, .02, .03, PEACH, i % 2 ? -.15 : 0, y, .07)));
    const lens = group(mesh(new T.TorusGeometry(.55, .1, 24, 64), ORANGE), rod(new T.Vector3(.42, -.42, 0), new T.Vector3(1.05, -1.05, 0), .11, DEEP)), g = group(page, lens);
    return [g, t => { sway(g, t, .35); lens.position.set(.25 + Math.sin(t) * .35, .1 + Math.cos(t * 1.3) * .35, .6); }];
  },
  'hr-onboarding'() { // padlock
    const sh = group(mesh(new T.TorusGeometry(.5, .13, 24, 48, Math.PI), CREAM, 0, .35), rod(new T.Vector3(-.5, -.4, 0), new T.Vector3(-.5, .36, 0), .13, CREAM), rod(new T.Vector3(.5, -.4, 0), new T.Vector3(.5, .36, 0), .13, CREAM));
    const g = group(slab(1.7, 1.35, .5, .28, ORANGE, 0, -.5), mesh(new T.CircleGeometry(.17, 32), DEEP, 0, -.4, .31), slab(.06, .3, .01, .02, DEEP, 0, -.65, .28), sh);
    return [g, t => { sway(g, t, .65); sh.position.y = .3 + Math.max(0, Math.sin(t * 1.1)) * .22; }];
  }
};

const gl = new T.WebGLRenderer({ antialias: true, alpha: true });
gl.setSize(W, H, false); gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.25;
// soft studio: bright panels reflected in the glossy surfaces
const studio = new T.Scene(); studio.background = new T.Color('#c9a78b');
[[0, 6, 0, 6, .2, 6, 5], [-6, 1, 2, .2, 5, 3, 3], [6, 0, 3, .2, 3, 4, 2]].forEach(([x, y, z, w, h, d, k]) =>
  studio.add(mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(k, k, k) }), x, y, z)));
const env = new T.PMREMGenerator(gl).fromScene(studio, .03).texture;
const cam = new T.PerspectiveCamera(32, W / H, .1, 50); cam.position.z = 6.6;

const cards = [...document.querySelectorAll('canvas[data-art]')].filter(c => SCENES[c.dataset.art]).map(c => {
  c.width = W; c.height = H;
  const scene = new T.Scene(), key = new T.DirectionalLight('#fff', 1.6), [obj, tick] = SCENES[c.dataset.art]();
  key.position.set(-3, 4, 5); scene.environment = env; scene.add(key, obj);
  return { ctx: c.getContext('2d'), slide: c.closest('.slide'), art: c.parentNode, scene, obj, tick };
});
const draw = (c, t) => {
  c.tick(t); c.obj.position.y = Math.sin(t * 1.1) * .07;
  gl.render(c.scene, cam); c.ctx.clearRect(0, 0, W, H); c.ctx.drawImage(gl.domElement, 0, 0);
};
cards.forEach(c => { draw(c, 1); c.art.classList.add('ready'); });
if (!calm && cards.length) {
  let on = false;
  const loop = ms => { if (!on) return; cards.forEach(c => +c.slide.dataset.d <= 1 && draw(c, 1 + ms / 1000)); requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(loop); }).observe(document.querySelector('#ring'));
}
