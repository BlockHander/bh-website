// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Works are generic, invented paper sculptures on plinths (stacked, arched, twisted, pierced, turned, coiled); the
// photographs of them are panels on a board; the written fields are bars as long as their character limits.
// Colour code: red is what the page is about (the view being taken and view 1, the works of one family, the frame of a
// photograph, the words written, the synthesized form, the score reached, the transformed work); blue the second thing
// (view 2, works also in the Sustained Investigation, materials, processes and ideas before they fuse, the cap a
// decision rule sets, the preexisting source).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, liveTube, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { shelf: 0, choose: 34, views: 64, photo: 94, fields: 124, twig: 154, synth: 182, rubric: 210, integrity: 240, submit: 268 };

const TAU = 2 * Math.PI, DEG = Math.PI / 180, { smooth } = M;
const T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const block = (parent, pal, name, { mat } = {}) => { const m = part(parent, unitBox, { pal, name, mat }); m.userData.home = null; return m; };
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };

// ---------- the works: generic forms standing on y = 0, about 2.4 wide and 3 tall ----------
const FORMS = {
  stack(g, pal, name) { for (let i = 0; i < 5; i++) { const w = 1.9 - 0.28 * i; part(g, box(w, 0.5, w * 0.8, 0.04), { pal, name, pos: [0.18 * (i % 2 ? 1 : -1), 0.25 + 0.52 * i, 0], rot: [0, 0.35 * i, 0] }); } },
  arch(g, pal, name) {
    part(g, box(2.4, 0.3, 1.0, 0.04), { pal, name, pos: [0, 0.15, 0] });
    part(g, new THREE.TorusGeometry(0.95, 0.24, 14, 40, Math.PI), { pal, name, pos: [0, 0.3, 0] });
    part(g, new THREE.SphereGeometry(0.34, 20, 14), { pal, name, pos: [0.35, 0.64, 0] });
  },
  twist(g, pal, name, turn = 1, h = 2.8) { const n = 9; for (let i = 0; i < n; i++) part(g, box(1.7, h / n * 0.8, 0.5, 0.03), { pal, name, pos: [0, (i + 0.5) * h / n, 0], rot: [0, turn * i / (n - 1) * Math.PI / 2, 0] }); },
  // a mass pierced by a void: occupied and unoccupied space
  frame(g, pal, name) {
    part(g, box(2.2, 0.5, 1.2, 0.04), { pal, name, pos: [0, 0.25, 0] }); part(g, box(2.2, 0.5, 1.2, 0.04), { pal, name, pos: [0, 2.45, 0] });
    for (const x of [-0.85, 0.85]) part(g, box(0.5, 1.7, 1.2, 0.04), { pal, name, pos: [x, 1.35, 0] });
    part(g, new THREE.SphereGeometry(0.34, 20, 14), { pal, name, pos: [0.15, 1.3, 0] });
  },
  vessel(g, pal, name) { part(g, new THREE.LatheGeometry([[0, 0], [0.7, 0], [0.95, 0.6], [0.8, 1.5], [0.45, 2.2], [0.55, 2.7], [0, 2.75]].map(([x, y]) => new THREE.Vector2(x, y)), 40), { pal, name }); },
  coil(g, pal, name) {
    const pts = Array.from({ length: 120 }, (_, i) => { const t = i / 119; return V(0.8 * Math.cos(t * TAU * 4), 0.2 + t * 2.4, 0.8 * Math.sin(t * TAU * 4)); });
    part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.13, 8), { pal, name });
  },
};
const form = (parent, kind, { pal = 'paper', name = "Sebuah karya", at = [0, 0, 0], s = 1, args = [] } = {}) => {
  const g = new THREE.Group(); parent.add(g); g.position.set(...at); g.scale.setScalar(s); FORMS[kind](g, pal, name, ...args); return g;
};
// a camera: body, viewfinder and lens; lookAt() turns its lens (+z) toward the work
function camSolid(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s);
  part(g, box(0.9, 0.62, 0.5, 0.06), { pal, name });
  part(g, cyl(0.2, 0.42, 24).rotateX(Math.PI / 2), { pal: 'dark', name, pos: [0, 0, 0.42] });
  part(g, box(0.3, 0.16, 0.24, 0.03), { pal, name, pos: [-0.2, 0.38, 0] });
  return g;
}
const plinth = (parent, x, z, { w = 2.6, h = 0.6 } = {}) => slab(parent, w, h, w, [x, h / 2, z], { pal: 'base', tone: 'lo', name: "Alas" });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and summary: five works, a camera taking two views of each, ten images on the board ----------
  {
    const X = ST.shelf, KINDS = ['stack', 'arch', 'twist', 'frame', 'vessel'], wx = k => X + (k - 2) * 4.2, WZ = 1.6, PH = 0.6;
    const wk = asm('works', root, { title: "Lima karya", sub: "Selected Works: masing-masing ditampilkan dalam dua sudut pandang" });
    KINDS.forEach((kd, k) => { plinth(wk, wx(k), WZ); form(wk, kd, { name: `Karya ${k + 1}`, at: [wx(k), PH, WZ] }); });
    const im = asm('images', root, { title: "Sepuluh gambar", sub: "dua sudut pandang tiap lima karya" });
    slab(im, 22, 6.4, 0.2, [X, 6.9, -3], { pal: 'base', tone: 'lo', name: "Kesepuluh gambar" });
    const RY = [8.4, 5.4];   // view 1 above, view 2 below
    const panels = [];
    for (let j = 0; j < M.IMAGES; j++) {
      const k = j >> 1, v = j & 1, x = wx(k), y = RY[v];
      slab(im, 3.5, 2.5, 0.08, [x, y, -2.85], { pal: 'board', tone: 'faint', name: `Karya ${k + 1}, sudut pandang ${v + 1}` });
      const flash = part(im, box(3.5, 2.5, 0.08, 0.04), { name: "Gambar yang baru diambil", pos: [x, y, -2.78], mat: fader(v ? 'blue' : 'red') }); flash.userData.home = null;
      slab(im, 2.6, 0.12, 0.6, [x, y - 1.06, -2.5], { pal: 'base', tone: 'faint', name: "Tebing" });
      const mini = form(im, KINDS[k], { name: `Karya ${k + 1}, sudut pandang ${v + 1}`, at: [x, y - 1.0, -2.5], s: 0.42 });
      mini.rotation.y = -(v ? M.SHOT.a2 : M.SHOT.a1) * DEG;   // the image shows the work as the camera saw it
      panels.push({ flash, mini, t: k * M.SHOT.step + (v ? 0.72 : 0.3) * M.SHOT.step });
    }
    const cm = asm('camera', root, { title: "Kamera", sub: "dua sudut pandang tiap karya, berbeda seperempat putaran" });
    const cam = camSolid(cm, 'red', "Kamera");
    const sight = rod(cm, { r: 0.03, pal: 'red', name: "Garis pandang" });
    const R = 5.4, H = 2.2, REST = V(X, 3.0, 9.5), C = k => V(wx(k), PH + 1.4, WZ);
    const station = (k, az, out) => out.set(wx(k) + R * Math.sin(az * DEG), PH + H, WZ + R * Math.cos(az * DEG));
    let at = M.shotAt({ c: 0 });
    labels.push(mark("sudut pandang 1", () => V(X - 11.6, RY[0], -2.7), 'tick'), mark("sudut pandang 2", () => V(X - 11.6, RY[1], -2.7), 'tick'),
      ...KINDS.map((_, k) => mark(`work ${k + 1}`, () => V(wx(k), -0.3, WZ + 1.7), 'tick')),
      live(() => V(X - 11, 10.6, -3), () => `${at.taken} dari ${M.IMAGES} gambar: ${M.SW.works} karya × ${M.SW.views} sudut pandang`, 'board'),
      mark("sudut pandang 1", () => at.k < M.SW.works && at.u > 0.2 && at.u < 0.5 ? cam.position.clone().add(V(0, 0.9, 0)) : null, "vec red"),
      mark("sudut pandang 2", () => at.k < M.SW.works && at.u >= 0.5 && at.u < 0.8 ? cam.position.clone().add(V(0, 0.9, 0)) : null, "vec blue"));
    ups.push(s => {
      at = M.shotAt(s);
      const { k, u, c } = at;
      if (k < M.SW.works) {
        station(k, M.shotAz(u), T1);
        // moving on: from the last station (or rest) to this work, turning from the last work to this one
        const m = smooth(0, 0.28, u), aim = k ? C(k - 1).lerp(C(k), m) : C(k);
        if (u < 0.3) { if (k) station(k - 1, M.SHOT.a2, T2); else T2.copy(REST); T1.lerpVectors(T2, station(k, M.SHOT.a1, V()), m); }
        cam.position.copy(T1); cam.lookAt(aim);
        setRod(sight, cam.position, C(k)); sight.visible = u > 0.24 && u < 0.8;
      } else {
        station(M.SW.works - 1, M.SHOT.a2, T2); const m = smooth(0, 1.4, c - M.SHOT_END); cam.position.lerpVectors(T2, REST, m); cam.lookAt(C(M.SW.works - 1).lerp(C(0), m)); sight.visible = false;
      }
      panels.forEach((p, j) => {
        const on = j < at.taken ? 1 - at.out : 0;
        p.mini.visible = on > 0.02; p.mini.scale.setScalar(0.42 * on);
        setFade(p.flash, j < at.taken ? 0.9 * (1 - smooth(0.2, 1.6, c - p.t)) : 0);
      });
    });
  }

  // ---------- choosing the five: one family, five strangers, or both; some also in the Sustained Investigation ----------
  {
    const X = ST.choose, sx = i => X + (i - 2) * 3.6, OTHER = ['stack', 'arch', 'frame', 'vessel', 'coil'];
    const pl = asm('plinths', root, { title: "Lima tempat", sub: "kelima Selected Works" });
    const fm = asm('family', root, { title: "Karya berkaitan", sub: "satu wujud, bervariasi: kelompok karya yang berkaitan" });
    const ot = asm('others', root, { title: "Karya tak berkaitan", sub: "masing-masing punya wujud dan gagasan sendiri" });
    const tg = asm('sitag', root, { title: "Juga dalam Sustained Investigation", sub: "diperbolehkan, tidak diwajibkan" });
    const slots = OTHER.map((kd, i) => {
      plinth(pl, sx(i), 0);
      const tw = form(fm, 'twist', { pal: 'red', name: `Karya berkaitan ${i + 1}`, at: [sx(i), 0.6, 0], args: [0.5 + 0.3 * i, 2.2 + 0.3 * (i % 3)] });
      const other = form(ot, kd, { name: `Karya tak berkaitan ${i + 1}`, at: [sx(i), 0.6, 0] });
      const tag = slab(tg, 1.0, 0.36, 0.1, [sx(i), 0.3, 1.36], { pal: 'blue', name: "Juga di SI" }); tag.userData.home = null;
      return { tw, other, tag };
    });
    let at = M.setAt({ c: 0 });
    const prev = k => M.SETS[(k + M.SETS.length - 1) % M.SETS.length];
    labels.push(live(() => V(X - 9, 5.6, 0), () => M.SETS[at.k].name, 'board'),
      ...slots.map((_, i) => live(() => M.SETS[at.k].si.includes(i) && at.u > 0.2 ? V(sx(i), -0.35, 1.6) : null, () => "juga di SI", 'tick')));
    ups.push(s => {
      at = M.setAt(s);
      const S = M.SETS[at.k], P = prev(at.k), e = smooth(0, 0.16, at.u);
      slots.forEach((sl, i) => {
        const was = P.fam[i], is = S.fam[i], f = e < 0.5 ? was : is, sc = was === is ? 1 : Math.abs(1 - 2 * e);
        sl.tw.scale.setScalar(f ? sc : 0); sl.tw.visible = f && sc > 0.01;
        sl.other.scale.setScalar(f ? 0 : sc); sl.other.visible = !f && sc > 0.01;
        const tw = P.si.includes(i), ti = S.si.includes(i), t = e < 0.5 ? tw : ti, ts = tw === ti ? 1 : Math.abs(1 - 2 * e);
        sl.tag.scale.setScalar(t ? ts : 0); sl.tag.visible = t && ts > 0.01;
      });
    });
  }

  // ---------- two views: view 1 square on; view 2 swings from 15° (almost the same picture) to 90° ----------
  {
    const X = ST.views, CY = 2.0, R = 7.5, CEN = V(X, CY, 0);
    const sb = asm('subject', root, { title: "Karya patung bulat", sub: "rekaan: sebuah bidang di depan, bola dan lengan di belakangnya" });
    plinth(sb, X, 0, { w: 3.4, h: 0.5 });
    slab(sb, 2.6, 3.2, 0.3, [X, 2.1, 1.0], { name: "Bidang depan", ex: [0, 0, 1.2] });
    part(sb, new THREE.SphereGeometry(0.62, 28, 18), { name: "Bola di belakang bidang", pos: [X + 0.2, 1.4, -0.7], ex: [0, 0, -1.2] });
    slab(sb, 0.36, 0.36, 2.4, [X - 0.9, 3.2, -0.3], { name: "Lengan menjangkau ke belakang", ex: [0, 0.8, -0.6] });
    const c1 = asm('view1', root, { title: "Sudut pandang 1", sub: "tegak lurus dari depan" });
    const k1 = camSolid(c1, 'red', "Sudut pandang 1"); k1.position.set(X, CY + 0.6, R); k1.lookAt(CEN);
    const s1 = rod(c1, { r: 0.03, pal: 'red', name: "Sudut pandang 1: garis pandang" }); setRod(s1, k1.position, CEN);
    const c2 = asm('view2', root, { title: "Sudut pandang 2", sub: "diputar mengelilingi karya dari sudut pandang 1" });
    const k2 = camSolid(c2, 'blue', "Sudut pandang 2");
    const s2 = rod(c2, { r: 0.03, pal: 'blue', name: "Sudut pandang 2: garis pandang" });
    const arcGeo = liveTube(40, 0.035, 6), arc = part(c2, arcGeo, { pal: 'ink', tone: 'hi', name: "Sudut antara kedua sudut pandang" }); arc.userData.home = null;
    const pts = Array.from({ length: 41 }, () => V());
    const dt = asm('detail', root, { title: "Sebuah detail", sub: "close-up: bukan sudut pandang kedua" });
    const kd = camSolid(dt, 'dark', "Foto detail", 0.8); kd.position.set(X + 2.6, 1.6, -2.4); kd.lookAt(X + 0.2, 1.4, -0.7);
    let d = M.VIEW.near;
    const p2 = () => V(X + R * Math.sin(d * DEG), CY + 0.6, R * Math.cos(d * DEG));
    labels.push(mark("sudut pandang 1", () => V(X, CY + 1.6, R), "vec red"), live(() => p2().add(V(0, 1.0, 0)), () => "sudut pandang 2", "vec blue"),
      live(() => V(X + 3.6 * Math.sin(d / 2 * DEG), 0.3, 3.6 * Math.cos(d / 2 * DEG)), () => `${Math.round(d)}°`, 'mark'),
      mark('detail', () => V(X + 3.4, 2.4, -2.8), 'tick'));
    ups.push(s => {
      d = M.view2(M.U(s, 'views'));
      k2.position.copy(p2()); k2.lookAt(CEN); setRod(s2, k2.position, CEN);
      for (let i = 0; i <= 40; i++) { const a = d * DEG * i / 40; pts[i].set(X + 3.4 * Math.sin(a), 0.08, 3.4 * Math.cos(a)); }
      arcGeo.update(pts);
    });
  }

  // ---------- photographing: clear the background, fill the frame, check light, focus and clarity ----------
  {
    const X = ST.photo;
    const sw = asm('sweep', root, { title: "Latar polos", sub: "satu permukaan rata di belakang dan di bawah karya" });
    slab(sw, 10, 0.16, 6, [X, -0.08, -0.5], { pal: 'base', tone: 'lo', name: "Lantai latar" });
    const wall = part(sw, box(10, 6, 0.16, 0.04), { name: "Dinding polos", pos: [X, 3, -3.5], mat: fader('base', 0) }); wall.userData.home = null;
    const cl = asm('clutter', root, { title: "Latar yang mengganggu", sub: "apa yang tidak seharusnya perlu dilewati pandangan penilai" });
    const junk = [[-3.4, 1.2, 0.9, 2.4], [-1.6, 0.7, 1.6, 1.4], [1.9, 1.0, 1.0, 2.0], [3.5, 0.6, 1.4, 1.2], [0.4, 0.4, 2.4, 0.8], [-2.6, 0.5, 0.8, 3.2]]
      .map(([x, w, dd, h], i) => { const m = part(cl, box(w, h, dd, 0.04), { name: ["Sebuah kursi", "Sebuah kotak", "Sebuah rak", "Sebuah tas", "Sebuah bangku", "Sebuah dudukan lampu"][i], pos: [X + x, h / 2, -2.4 + 0.3 * (i % 3)], mat: fader('dark') }); m.userData.home = null; return m; });
    const pw = asm('photowork', root, { title: "Karya", sub: "difoto utuh, dari tepi ke tepi" });
    plinth(pw, X, 0, { w: 2.6, h: 0.4 });
    form(pw, 'twist', { name: "Karya", at: [X, 0.4, 0], args: [1.2, 2.6] });
    const fr = asm('frame', root, { title: "Bingkai", sub: "apa yang akan dimuat foto" });
    const sides = [0, 1, 2, 3].map(() => rod(fr, { r: 0.045, pal: 'red', name: "Tepi bingkai" }));
    const pc2 = asm('photocam', root, { title: "Kamera", sub: "tegak lurus pada karya, setinggi karya" });
    const kc = camSolid(pc2, 'paper', "Kamera"); kc.position.set(X, 1.8, 8); kc.lookAt(X, 1.8, 0);
    let u = 0;
    labels.push(live(() => V(X - 5, 7.0, -3.5), () => M.photoStep(u), 'board'),
      live(() => V(X, 1.8 + M.frameW(u) / 2 + 0.4, 1.2), () => `karya mengisi ${M.pc(M.fill(u))} lebar bingkai`, 'mark'));
    ups.push(s => {
      u = M.U(s, 'photo');
      const p = M.photoU(u), clear = p.clear * (1 - p.reset);
      junk.forEach(m => setFade(m, 1 - clear)); setFade(wall, clear);
      const w = M.frameW(u), h = w, cy = 1.8, z = 1.2, x0 = X - w / 2, x1 = X + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
      [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].forEach(([a, b, c, dd], i) => setRod(sides[i], T1.set(a, b, z), T2.set(c, dd, z)));
    });
  }

  // ---------- the written fields: five bars as long as their limits, filled as one hypothetical work's text is typed ----------
  {
    const X = ST.fields, SC = 0.03, x0 = X - 4.5, row = i => 6.4 - i * 1.4;
    const lm = asm('limits', root, { title: "Lima kolom", sub: "bukti tertulis tiap karya, dengan batasnya" });
    slab(lm, 12.8, 8.4, 0.2, [x0 + 1.75, 3.6, -0.4], { pal: 'board', tone: 'faint', name: "Kolom tulisan" });
    const ty = asm('typed', root, { title: "Apa yang ditulis seorang siswa", sub: "rekaan: kolom-kolom satu karya" });
    const fills = M.FIELDS.map((f, i) => {
      slab(lm, f.max * SC, 0.6, 0.3, [x0 + f.max * SC / 2, row(i), 0], { pal: 'paper', tone: 'lo', name: `${f.name}: ${f.max} karakter` });
      return block(ty, 'red', `${f.name}: apa yang ditulis`);
    });
    let s0 = { c: 0 };
    const now = () => M.FIELDS[Math.min(M.fieldAt(s0).k, M.FIELDS.length - 1)];
    labels.push(...M.FIELDS.map((f, i) => mark(f.name, () => V(x0 - 0.3, row(i), 0.3), 'tick')),
      ...M.FIELDS.map((f, i) => live(() => V(x0 + f.max * SC + 0.3, row(i), 0.3), () => `${Math.round(M.LEN[f.key] * M.typed(s0, i))} / ${f.max}`, 'board')),
      live(() => V(x0, -0.2, 0.3), () => { const f = now(), i = M.FIELDS.indexOf(f); return `“${M.EXAMPLE[f.key].slice(0, Math.round(M.LEN[f.key] * M.typed(s0, i)))}”`; }, 'board'));
    ups.push(s => {
      s0 = s;
      M.FIELDS.forEach((f, i) => { const L = M.LEN[f.key] * SC * M.typed(s, i); fills[i].visible = L > 0.01; place(fills[i], x0, x0 + L, row(i) - 0.22, row(i) + 0.22, 0.12, 0.26); });
    });
  }

  // ---------- EK 3.A.3: a burned twig draws a tree on found paper; the plain words give way to the specific ones ----------
  {
    const X = ST.twig;
    const sh = asm('sheet', root, { title: "Kertas temuan", sub: "kertas yang dipungut dari tanah (contoh CED)" });
    slab(sh, 7, 0.4, 5, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Meja" });
    part(sh, box(5, 0.05, 3.6, 0.02), { name: "Kertas temuan", pos: [X, 0.03, 0], rot: [0, 0.08, 0] });
    // the tree, drawn from above: trunk, then the branches, one stroke
    const path = [[0, 1.4], [0, 0.4], [-0.9, -0.5], [-1.2, -1.1], [-0.9, -0.5], [0, 0.4], [0, -0.2], [0.2, -1.3], [0, -0.2], [0, 0.1], [1.0, -0.6], [1.3, -0.9]];
    const N = 120, seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1])), TOT = seg.reduce((a, b) => a + b);
    const along = (t, out) => { let r = t * TOT; for (let i = 0; i < seg.length; i++) { if (r <= seg[i] || i === seg.length - 1) { const f = Math.min(r / seg[i], 1); return out.set(X + lerp(path[i][0], path[i + 1][0], f), 0.08, lerp(path[i][1], path[i + 1][1], f)); } r -= seg[i]; } return out; };
    const geo = liveTube(N, 0.035, 6), stroke = part(sh, geo, { pal: 'ink', tone: 'hi', name: "Menggambar dari pengamatan" }); stroke.userData.home = null;
    const pts = Array.from({ length: N + 1 }, () => V());
    const tw = asm('twig', root, { title: "Ranting terbakar", sub: "ujung hangusnya adalah alat gambar" });
    const tg = new THREE.Group(); tw.add(tg);
    part(tg, cyl(0.07, 3.0, 12, 0.05), { pal: 'dark', name: "Ranting", pos: [0, 1.55, 0] });
    part(tg, cyl(0.075, 0.5, 12, 0.03), { pal: 'red', name: "Ujung terbakar", pos: [0, 0.25, 0] });
    for (const [y, a] of [[1.6, 0.8], [2.4, -0.7]]) part(tg, cyl(0.03, 0.6, 8), { pal: 'dark', name: "Ranting", pos: [0.2 * Math.sign(a), y, 0], rot: [0, 0, a] });
    tg.rotation.set(0.35, 0, -0.45);
    let p = M.twigU(0);
    labels.push(live(() => V(X - 3.4, 4.6, 0), () => p.swap < 0.5 ? `bahan: <s>${M.TWIG.plain.materials}</s>` : `materials: ${M.TWIG.specific.materials}`, 'board'),
      live(() => V(X - 3.4, 3.8, 0), () => p.swap < 0.5 ? `proses: <s>${M.TWIG.plain.processes}</s>` : `processes: ${M.TWIG.specific.processes}`, 'board'));
    ups.push(s => {
      p = M.twigU(M.U(s, 'twig'));
      const t = p.draw * (1 - p.out);
      for (let i = 0; i <= N; i++) along(t * i / N, pts[i]);
      geo.update(pts); stroke.visible = t > 0.01;
      along(t, T1); tg.position.set(T1.x, 0.06, T1.z);
    });
  }

  // ---------- EK 2.C.1: materials, processes and ideas apart, related, then synthesized into one form ----------
  {
    const X = ST.synth;
    const bs = asm('synthbase', root, { title: "Dasar karya", sub: "tempat bagian-bagian bertemu" });
    slab(bs, 9, 0.3, 4.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Basa" });
    const cp = asm('components', root, { title: "Bahan, proses, gagasan", sub: "masing-masing sendirian, lalu berkaitan" });
    const comp = [
      { m: part(cp, box(1.2, 1.2, 1.2, 0.05), { pal: 'blue', name: "Sebuah bahan" }), a: [-3.2, 0.6, 1.0, 0.6], b: [-1.25, 0.6, 0, 0], label: "bahan" },
      { m: part(cp, cyl(0.5, 1.6, 28), { pal: 'blue', name: "Sebuah proses" }), a: [0.2, 1.4, -1.4, 1.1], b: [0, 0.8, 0, 0], label: "proses" },
      { m: part(cp, new THREE.SphereGeometry(0.62, 28, 18), { pal: 'blue', name: "Sebuah gagasan" }), a: [3.1, 0.62, 0.7, 0], b: [1.25, 0.62, 0, 0], label: "gagasan" },
    ];
    comp.forEach(c => { c.m.userData.home = null; });
    const un = asm('unified', root, { title: "Karya tersintesis", sub: "bahan, proses, dan gagasan sebagai satu hasil" });
    const ug = new THREE.Group(); un.add(ug); ug.position.set(X, 0, 0);
    part(ug, box(1.6, 1.0, 1.6, 0.05), { pal: 'red', name: "Karya yang tersintesis", pos: [0, 0.5, 0] });
    part(ug, cyl(0.46, 2.4, 28), { pal: 'red', name: "Karya yang tersintesis", pos: [0, 1.6, 0] });
    part(ug, new THREE.SphereGeometry(0.66, 28, 18), { pal: 'red', name: "Karya yang tersintesis", pos: [0, 3.0, 0] });
    let st = 0, p = M.synthU(0);
    labels.push(live(() => V(X - 4.4, 5.2, 0), () => `${M.SYN[st].name}: rubrik C, ${M.SYN[st].c.toLowerCase()}`, 'board'),
      ...comp.map(c => live(() => p.fuse < 0.5 ? c.m.position.clone().add(V(0, 1.2, 0)) : null, () => c.label, "vec blue")));
    ups.push(s => {
      const u = M.U(s, 'synth'); p = M.synthU(u); st = M.synStage(u);
      const r = p.relate * (1 - p.out), f = p.fuse * (1 - p.out);
      comp.forEach(c => {
        c.m.position.set(X + lerp(c.a[0], c.b[0], r), lerp(c.a[1], c.b[1], r), lerp(c.a[2], c.b[2], r));
        c.m.rotation.set(0, lerp(c.a[3], c.b[3], r), lerp(c.a[3] * 0.4, 0, r));
        c.m.scale.setScalar(1 - f); c.m.visible = f < 0.99;
      });
      ug.scale.setScalar(Math.max(f, 1e-3)); ug.visible = f > 0.01; ug.rotation.y = 0.6 * f;
    });
  }

  // ---------- the 1–5 rubric as five steps; a marker climbs to the score point its evidence reaches, unless capped ----------
  {
    const X = ST.rubric, sx = p => X - 4.4 + (p - 1) * 2.2, top = p => 0.8 * p;
    const sp = asm('steps', root, { title: "Poin skor 1–5", sub: "rubrik Selected Works, dinilai secara holistik" });
    for (let p = 1; p <= 5; p++) slab(sp, 2.2, top(p), 3, [sx(p), top(p) / 2, 0], { pal: p === 5 ? 'base' : 'paper', name: `Poin skor ${p}: keterampilan ${M.RUBRIC[p - 1].skill.toLowerCase()}` });
    const cp = asm('cap', root, { title: "Sebuah aturan keputusan", sub: "paling tinggi poin skor 2" });
    const wall = part(cp, box(0.18, 6, 3.4, 0.03), { name: "Batas pada 2", pos: [(sx(2) + sx(3)) / 2, 3, 0], mat: fader('blue') }); wall.userData.home = null;
    const ev = asm('evidence', root, { title: "Apa yang ditunjukkan karya", sub: "kolom yang cocok dengan bukti visual" });
    const ghost = part(ev, new THREE.SphereGeometry(0.34, 24, 16), { name: "Tempat bukti visual saja akan menempatkannya", mat: fader('dark', 0.5) }); ghost.userData.home = null;
    const mk = asm('marker', root, { title: "Skor", sub: "poin skor tertinggi yang dapat dicapai portofolio ini" });
    const ball = part(mk, new THREE.SphereGeometry(0.4, 24, 16), { pal: 'red', name: "Skor" }); ball.userData.home = null;
    let at = M.caseAt({ c: 0 }), f = 1;
    labels.push(...[1, 2, 3, 4, 5].map(p => mark(`${p}`, () => V(sx(p), -0.4, 1.7), 'mark')),
      live(() => V(X - 8, 8.4, 0), () => `hypothetical: ${M.CASES[at.k].name}`, 'board'),
      live(() => ball.position.clone().add(V(0, 0.8, 0)), () => `${Math.round(f)}`, "vec red"),
      live(() => M.capped(M.CASES[at.k]) ? V((sx(2) + sx(3)) / 2, 6.3, 0) : null, () => M.CASES[at.k].identifies ? "tulisan tak berkaitan: maksimum 2" : "tulisan tidak mengenali: hanya 1–2", "vec blue"));
    ups.push(s => {
      at = M.caseAt(s);
      const c = M.CASES[at.k], o = ends(at.u, 0.05), cl = M.climb(at.u);
      f = 1 + (M.best(c) - 1) * cl;
      const i = Math.floor(f), fr = f - i;
      ball.position.set(sx(f), top(Math.min(i + (fr > 0.5), 5)) + 0.4 + 0.5 * Math.sin(Math.PI * fr), 0.4);
      ball.scale.setScalar(Math.max(o, 1e-3));
      ghost.position.set(sx(c.level), top(c.level) + 0.36, -0.7); setFade(ghost, 0.5 * o * smooth(0.05, 0.15, at.u));
      setFade(wall, M.capped(c) ? 0.55 * o : 0);
    });
  }

  // ---------- integrity: a cited source (blue) transformed, slice by slice, into a new work (red) ----------
  {
    const X = ST.integrity;
    const so = asm('source', root, { title: "Sumber yang sudah ada", sub: "dikutip lengkap" });
    slab(so, 3.2, 2.4, 0.12, [X - 4, 2.2, 0], { pal: 'blue', name: "Citra yang sudah ada" });
    part(so, cyl(0.6, 0.06, 32).rotateX(Math.PI / 2), { pal: 'paper', name: "Lingkarannya", pos: [X - 4, 2.2, 0.1] });
    const tag = part(so, box(1.4, 0.4, 0.1, 0.03), { name: "Sitasi", pos: [X - 4, 0.6, 0.1], mat: fader('paper', 0) }); tag.userData.home = null;
    const tf = asm('transformed', root, { title: "Karya siswa", sub: "sumber yang diubah secara teramati" });
    slab(tf, 3.2, 0.3, 3.2, [X + 2.6, 0.15, 0], { pal: 'base', tone: 'lo', name: "Alas" });
    const slices = Array.from({ length: M.LAYERS }, (_, i) => {
      const m = part(tf, new THREE.TorusGeometry(0.9 - 0.05 * i, 0.16, 10, 36), { pal: 'red', name: `Karya baru: lapisan ${i + 1}` });
      m.userData.home = null; return m;
    });
    const ar = arrow(tf, 'red', { r: 0.05, head: 0.4, headR: 0.16, name: "Transformasi" });
    let p = M.integU(0), n = 0;
    labels.push(live(() => p.cite > 0.5 ? V(X - 4, 0.0, 0.3) : null, () => 'cited', 'tick'),
      live(() => V(X - 5.6, 5.4, 0), () => `${n} dari ${M.LAYERS} lapisan: dikutip, dan diubah secara teramati`, 'board'));
    ups.push(s => {
      p = M.integU(M.U(s, 'integrity'));
      const o = 1 - p.out; setFade(tag, p.cite * o);
      n = Math.round(p.rise * M.LAYERS);
      slices.forEach((m, i) => {
        const g = smooth(i / M.LAYERS, (i + 1) / M.LAYERS, p.rise);
        m.visible = g > 0.01; m.scale.setScalar(Math.max(g, 1e-3));
        m.position.set(X + 2.6 + 0.3 * Math.sin(i * 0.7), 0.45 + i * 0.36, 0); m.rotation.set(Math.PI / 2 + 0.25 * Math.sin(i), 0.2 * i, 0);
      });
      setArrow(ar, V(X - 2.2, 2.2, 0), V(2.6, 0, 0), smooth(0.04, 0.16, M.U(s, 'integrity')) * o);
    });
  }

  // ---------- submitting: ten images fly into the AP Digital Portfolio ----------
  {
    const X = ST.submit, gp = j => V(X - 5.6 + (j >> 1) * 1.5, j & 1 ? 1.6 : 3.1, 0), GR = j => V(X + 2.28 + (j >> 1) * 0.66, j & 1 ? 0.7 : 1.4, 1.54);
    const pf = asm('portfolio', root, { title: "AP Digital Portfolio", sub: `${M.SUBMIT.site}` });
    slab(pf, 3.6, 2.0, 3, [X + 3.6, 1.0, 0], { name: "Portofolio digital" });
    slab(pf, 2.0, 0.12, 0.4, [X + 3.6, 2.04, 0], { pal: 'ink', name: "Slot unggah" });
    const up = asm('uploads', root, { title: "Sepuluh gambar", sub: "sudut pandang 1 (merah) dan sudut pandang 2 (biru) dari lima karya" });
    const ims = Array.from({ length: M.IMAGES }, (_, j) => { const m = part(up, box(1.2, 0.9, 0.06, 0.02), { pal: j & 1 ? 'blue' : 'red', name: `Karya ${(j >> 1) + 1}, sudut pandang ${(j & 1) + 1}` }); m.userData.home = null; return m; });
    let u = 0;
    labels.push(live(() => V(X - 5.9, 5.0, 0), () => `${M.uploaded(u)} dari ${M.IMAGES} gambar terunggah · tenggat ${M.SUBMIT.due}, ${M.SUBMIT.time}`, 'board'),
      mark("sudut pandang 1", () => V(X - 6.4, 3.1, 0), 'tick'), mark("sudut pandang 2", () => V(X - 6.4, 1.6, 0), 'tick'));
    ups.push(s => {
      u = M.U(s, 'submit');
      const t = smooth(0.05, 0.8, u) * M.IMAGES, back = smooth(0.94, 1, u);
      // each image arcs over to its place in the portfolio's grid (its front face), and all fly back to close the loop
      ims.forEach((m, j) => {
        const f = u < 0.94 ? Math.min(Math.max(t - j, 0), 1) : 1 - back;
        T1.lerpVectors(gp(j), GR(j), f); T1.y += 2.2 * Math.sin(Math.PI * f);
        m.position.copy(T1); m.scale.setScalar(lerp(1, 0.45, f));
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
