// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// People are small paper pawns; studies are drawn as their apparatus (the line cards, the shock generator) or as their
// published results on graph paper; theories are paper solids with tokens moving between them. Colour code: red is
// what the page is about (the participant, the explanation, the $1 group, obedience, the impulse, the difficult
// task); blue the second thing (the group pressing on them, the situation, the other conditions, the easy task).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, rod, setRod, dot, bars } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { asch: 0, attrib: 32, locus: 62, compare: 92, groups: 122, dissonance: 154, elm: 184, milgram: 216, bystander: 250, polar: 282, matrix: 312, iceberg: 342, pyramid: 372, triad: 402, big5: 432, yd: 462, lewin: 494, emotion: 526 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1954;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;

// many copies of one small solid (pawns, tokens): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// people as pawns: a body and a head, standing on y
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawns(parent, n, { pal = 'paper', name = "Một người", o, r, tone = 'lo' } = {}) {
  const b = swarm(parent, BODY, n, { pal, tone, name, o, r }), h = swarm(parent, HEAD, n, { pal, tone, name, o, r });
  return { begin() { b.begin(); h.begin(); }, put(x, y, z, s = 1) { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); }, end() { b.end(); h.end(); } };
}
const TOKEN = new THREE.SphereGeometry(0.16, 16, 12);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const pc = x => `${Math.round(100 * x)}%`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.3 Asch: six confederates give the same wrong answer before the participant ----------
  {
    const X = ST.asch, A = M.ASCH, xs = Array.from({ length: A.n }, (_, i) => X - 4.5 + i * 1.5), Z = 1.4;
    const tb = asm('table', root, { title: "Bảng số liệu", sub: "bảy người ngồi quanh bàn, lần lượt nói to đáp án về các đoạn thẳng" });
    slab(tb, 12, 0.3, 3.2, [X, -0.15, 1.2], { pal: 'base', tone: 'lo', name: "Bảng số liệu" });
    const sd = asm('standard', root, { title: "Đoạn thẳng chuẩn", sub: "đoạn thẳng nào bên phải khớp với nó?" });
    slab(sd, 2.4, 5, 0.15, [X - 4.2, 3.4, -2.4], { name: "Thẻ chuẩn", ex: [-0.8, 0, 0] });
    const std = rod(sd, { r: 0.07, pal: 'ink', name: "Đoạn thẳng chuẩn" });
    const y0 = 1.6;
    setRod(std, V(X - 4.2, y0, -2.28), V(X - 4.2, y0 + A.standard, -2.28));
    const cp = asm('comparison', root, { title: "Các đoạn thẳng so sánh", sub: `một đoạn khớp; khi ở một mình, đáp án rất rõ (sai dưới ${pc(A.alone)})` });
    slab(cp, 4.6, 5, 0.15, [X + 2.4, 3.4, -2.4], { name: "Thẻ so sánh", ex: [0.8, 0, 0] });
    const LX = A.lines.map((_, j) => X + 1.0 + j * 1.4);
    A.lines.forEach(([l, len], j) => setRod(rod(cp, { r: 0.07, pal: 'ink', name: `Đoạn ${l}` }), V(LX[j], y0, -2.28), V(LX[j], y0 + len, -2.28)));
    const lineTop = l => { const j = A.lines.findIndex(a => a[0] === l); return V(LX[j], y0 + A.lines[j][1] * 0.6, -2.25); };
    const gp = asm('group', root, { title: "Những người cộng tác", sub: "sáu diễn viên, được dặn đưa ra cùng một đáp án sai" });
    const conf = pawns(gp, A.n - 1, { pal: 'blue', name: "Một người cộng tác", o: [X, 0, Z], r: 6 });
    const say = rod(gp, { r: 0.035, pal: 'blue', name: "Đáp án của một người cộng tác" });
    const sb = asm('subject', root, { title: "Người tham gia", sub: "người tham gia thật duy nhất, trả lời thứ sáu" });
    const subj = pawns(sb, 1, { pal: 'red', name: "Người tham gia", o: [X, 0, Z], r: 3 });
    const mine = rod(sb, { r: 0.045, pal: 'red', name: "Đáp án của người tham gia" });
    let u = 0;
    const head = (i, lift = 0) => V(xs[i], 0.75 + lift, Z);
    labels.push(...A.lines.map(([l], j) => mark(l, () => V(LX[j], 1.15, -2.2), 'tick')), mark('standard', () => V(X - 4.2, 1.15, -2.2), 'tick'),
      ...xs.map((x, i) => live(() => M.aschSays(i, u) ? head(i, 0.75) : null, () => A.wrong, i === A.subject ? "vec red" : "vec blue")),
      live(() => u > M.aschAt(A.subject) - 0.08 && u < M.aschAt(A.subject) ? head(A.subject, 0.75) : null, () => '?', 'qmark'),
      live(() => V(X - 5.6, 6.6, -2.4), () => u < M.aschAt(A.subject) - 0.08 ? "nhóm trả lời trước" : u < M.aschAt(A.subject) ? "đến lượt người tham gia" : `người tham gia nói ${A.wrong}`, 'board'));
    ups.push(s => {
      u = M.U(s, 'asch');
      // whoever is speaking leans up, and a line from them points at the line they name
      let speak = -1;
      for (let i = 0; i < A.n; i++) { const t = M.aschAt(i); if (u >= t && u < t + 0.09) speak = i; }
      conf.begin(); subj.begin();
      xs.forEach((x, i) => (i === A.subject ? subj : conf).put(x, i === speak ? 0.12 : 0, Z));
      conf.end(); subj.end();
      const end = lineTop(A.wrong);
      if (speak >= 0 && speak !== A.subject) setRod(say, head(speak), end); else say.visible = false;
      if (speak === A.subject) setRod(mine, head(speak), end); else mine.visible = false;
    });
  }

  // ---------- 4.1 attribution: the observer's explanation weighs the person; the actor's, the situation ----------
  {
    const X = ST.attrib, PV = V(X, 3.6, 0), L = 4.2;
    const bl = asm('balance', root, { title: "Lời giải thích", sub: "cân nhắc giữa con người và hoàn cảnh" });
    part(bl, cyl(1.0, 3.6, 4, 0.1), { name: "Trục xoay", pos: [X, 1.8, 0], rot: [0, Math.PI / 4, 0] });
    slab(bl, 6, 0.2, 3, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Đáy" });
    const beam = part(bl, box(2 * L + 0.6, 0.22, 0.7, 0.04), { name: "Thanh đòn" }); beam.userData.home = null;
    const pans = [-1, 1].map(sx => { const p = part(bl, box(2.6, 0.16, 2.0, 0.04), { pal: 'base', name: "Một đĩa cân" }); p.userData.home = null; return p; });
    const hangs = [-1, 1].flatMap(() => [0, 1].map(() => rod(bl, { r: 0.02, pal: 'dark', name: "Dây của đĩa cân" })));
    const pe = asm('person', root, { title: "Quy kết theo khuynh hướng", sub: "nguyên nhân nằm ở con người: đặc điểm, năng lực, nỗ lực" });
    const pb = [0, 1, 2].map(() => block(pe, 'red', "Một nguyên nhân thuộc khuynh hướng"));
    const si = asm('situation', root, { title: "Quy kết theo hoàn cảnh", sub: "nguyên nhân nằm ở hoàn cảnh: vận may, người khác, điều kiện" });
    const sbk = [0, 1, 2].map(() => block(si, 'blue', "Một nguyên nhân thuộc hoàn cảnh"));
    let u = 0, w = M.attrU(0);
    const panAt = (sx, tilt) => V(PV.x + sx * L * Math.cos(tilt), PV.y + sx * L * Math.sin(tilt) - 1.5, 0);
    labels.push(mark('person', () => panAt(-1, 0).add(V(0, -0.6, 1.4)), "vec red"), mark('situation', () => panAt(1, 0).add(V(0, -0.6, 1.4)), "vec blue"),
      live(() => V(X - 5, 6.4, 0), () => u < 0.5 ? `${M.ATTR[0].who}: ${M.ATTR[0].says}` : `${M.ATTR[1].who}: ${M.ATTR[1].says}`, 'board'));
    ups.push(s => {
      u = M.U(s, 'attrib'); w = M.attrU(u);
      const tilt = 0.16 * (w.person - w.situation);
      beam.position.copy(PV); beam.rotation.z = tilt;
      [-1, 1].forEach((sx, j) => {
        const c = panAt(sx, tilt); pans[j].position.copy(c);
        const e = V(PV.x + sx * L * Math.cos(tilt), PV.y + sx * L * Math.sin(tilt), 0);
        setRod(hangs[2 * j], e, V(c.x - 1.1, c.y, 0)); setRod(hangs[2 * j + 1], e, V(c.x + 1.1, c.y, 0));
        const list = j ? sbk : pb, n = 3 * (j ? w.situation : w.person);
        list.forEach((m, k) => { const g = Math.min(Math.max(n - k, 0), 1); m.visible = g > 0.01; place(m, c.x - 0.45, c.x + 0.45, c.y + 0.08 + k * 0.62, c.y + 0.08 + k * 0.62 + 0.58 * g, -0.45, 0.45); });
      });
    });
  }

  // ---------- 4.1 explanatory style: three dimensions of the explanation for a bad event ----------
  {
    const X = ST.locus, W = 9;
    const tr = asm('tracks', root, { title: "Ba chiều", sub: "thuộc về bản thân, lâu dài, lan rộng" });
    const ex = asm('explain', root, { title: "Lời giải thích", sub: "vị trí của nó trên từng chiều" });
    const ys = [4.4, 2.6, 0.8];
    const marks = ys.map((y, i) => {
      slab(tr, W + 0.6, 0.2, 0.8, [X, y - 0.3, 0], { pal: 'base', tone: 'lo', name: `Chiều ${M.STYLE[i].key}` });
      return block(ex, 'red', "Lời giải thích");
    });
    let w = 0;
    labels.push(...M.STYLE.flatMap((d, i) => [mark(d.key, () => V(X - W / 2 - 0.7, ys[i] - 0.2, 0), 'tick'),
      mark(d.bad, () => V(X - W / 2, ys[i] + 0.55, 0), 'tick'), mark(d.good, () => V(X + W / 2 + 0.3, ys[i] + 0.55, 0), 'tick')]),
      mark('pessimistic', () => V(X - W / 2 - 0.4, 6.0, 0), "vec red"), mark('optimistic', () => V(X + W / 2 - 0.2, 6.0, 0), "vec blue"));
    ups.push(s => {
      w = M.styleW(M.clk(s, 'locus'));
      marks.forEach((m, i) => { const x = lerp(X - W / 2 + 0.5, X + W / 2 - 0.5, smooth(i * 0.12, 0.76 + i * 0.12, w)); place(m, x - 0.45, x + 0.45, ys[i] - 0.2, ys[i] + 0.35, -0.35, 0.35); });
    });
  }

  // ---------- 4.1 social comparison: the same pay, set against a lower group and then a higher one ----------
  {
    const X = ST.compare, C = M.COMP, k = 1 / 20, n = C.up.length;
    const yo = asm('you', root, { title: "Bạn", sub: `cùng một mức lương suốt: $${C.you}k` });
    slab(yo, 0.9, C.you * k, 0.9, [X, C.you * k / 2, 1.6], { pal: 'red', name: "Lương của bạn" });
    const me = pawns(yo, 1, { pal: 'red', name: "Bạn", o: [X, 0, 1.6], r: 4 });
    me.begin(); me.put(X, C.you * k, 1.6, 1.3); me.end();
    const ot = asm('others', root, { title: "Nhóm so sánh", sub: "những người bạn dùng để đo chính mình" });
    const xs = Array.from({ length: n }, (_, i) => X - 5 + i * 2);
    const cols = xs.map(() => block(ot, 'paper', "Lương của họ"));
    const them = pawns(ot, n, { pal: 'blue', name: "Một người khác", o: [X, 2, -1.4], r: 8 });
    const av = rod(ot, { r: 0.04, pal: 'blue', name: "Mức trung bình của họ" });
    let w = 0;
    const avg = () => M.mean(C.down.map((d, i) => lerp(d, C.up[i], w)));
    labels.push(mark(`bạn: $${C.you}k`, () => V(X + 0.9, C.you * k + 0.9, 1.6), "vec red"),
      live(() => V(X + 6.6, avg() * k, -1.4), () => `mức trung bình của họ: $${Math.round(avg())}k`, "vec blue"),
      live(() => V(X - 6, 6.8, 0), () => w < 0.5 ? "so sánh đi xuống: bạn thấy mình khá giả hơn" : "so sánh đi lên: sự thiếu hụt tương đối", 'board'));
    ups.push(s => {
      w = M.compW(M.clk(s, 'compare'));
      them.begin();
      xs.forEach((x, i) => { const h = lerp(C.down[i], C.up[i], smooth(i * 0.05, 0.75 + i * 0.05, w)) * k; place(cols[i], x - 0.4, x + 0.4, 0, h, -1.8, -1.0); them.put(x, h, -1.4); });
      them.end();
      setRod(av, V(X - 5.8, avg() * k, -1.4), V(X + 5.8, avg() * k, -1.4));
    });
  }

  // ---------- 4.2 in-group and out-group: the out-group, as the in-group sees it, all alike ----------
  {
    const X = ST.groups, N = M.GROUP.n;
    const mk = () => Array.from({ length: N }, (_, i) => ({ x: (i % 3 - 1) * 1.3 + (rand() - 0.5) * 0.8, z: (Math.floor(i / 3) - 1) * 1.2 + (rand() - 0.5) * 0.6, s: 0.75 + rand() * 0.7 }));
    const inG = mk(), outG = mk();
    const ig = asm('ingroup', root, { title: "Nội nhóm", sub: "“chúng ta”: được nhìn như những cá nhân đa dạng" });
    slab(ig, 5.4, 0.25, 4.4, [X - 4, -0.12, 0], { pal: 'base', tone: 'lo', name: "Nội nhóm" });
    const ip = pawns(ig, N, { pal: 'red', name: "Một thành viên nội nhóm", o: [X - 4, 0, 0], r: 4 });
    ip.begin(); inG.forEach(p => ip.put(X - 4 + p.x, 0, p.z, p.s)); ip.end();
    const og = asm('outgroup', root, { title: "Ngoại nhóm", sub: "“họ”: bị coi là giống hệt nhau" });
    slab(og, 5.4, 0.25, 4.4, [X + 4, -0.12, 0], { pal: 'base', tone: 'lo', name: "Ngoại nhóm" });
    const op = pawns(og, N, { pal: 'blue', name: "Một thành viên ngoại nhóm", o: [X + 4, 0, 0], r: 4 });
    let w = 0;
    labels.push(mark("nội nhóm: “chúng ta”", () => V(X - 4, -0.7, 2.8), "vec red"), mark("ngoại nhóm: “họ”", () => V(X + 4, -0.7, 2.8), "vec blue"),
      live(() => V(X - 6.5, 4.4, 0), () => w < 0.5 ? "cả hai nhóm đúng như thực tế: đa dạng" : "ngoại nhóm trong mắt nội nhóm: giống hệt nhau", 'board'));
    ups.push(s => {
      w = M.groupW(M.clk(s, 'groups'));
      op.begin();
      outG.forEach((p, i) => op.put(X + 4 + lerp(p.x, (i % 3 - 1) * 1.3, w), 0, lerp(p.z, (Math.floor(i / 3) - 1) * 1.2, w), lerp(p.s, 1.1, w)));
      op.end();
    });
  }

  // ---------- 4.2 cognitive dissonance: Festinger and Carlsmith's ratings ----------
  {
    const X = ST.dissonance, F = M.FC;
    const B = graphBoard(root, { at: [X - 3.3, 3.0, 0], x: [0, 3], y: [-1, 2], unit: [2.2, 1.8], grid: [0, 0.5], ticks: [1, 1] });
    const bs = F.rows.map(r => {
      const g = asm(r.key, root, { title: r.paid ? `Được trả ${r.name} để nói dối` : "Nhóm đối chứng", sub: r.paid === 1 ? "quá ít để biện minh cho lời nói dối: thái độ đã thay đổi" : r.paid ? "đủ để biện minh cho lời nói dối: không cần thay đổi" : "không nói với ai rằng các việc đó thú vị" });
      return bars(B, g, 1, { pal: r.paid === 1 ? 'red' : 'blue', name: `${r.name}: điểm đánh giá`, depth: 0.3, opacity: 1 });
    });
    let gr = M.fcU(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "thú vị đến mức nào? (−5 đến +5)" }),
      ...F.rows.map((r, i) => mark(r.name, () => B.P(i + 0.5, -1).add(V(0, -0.35, 0)), r.paid === 1 ? "vec red" : "vec blue")),
      ...F.rows.map((r, i) => live(() => gr[i] > 0.95 ? B.P(i + 0.5, r.rating).add(V(0, r.rating > 0 ? 0.35 : -0.35, 0.3)) : null, () => `${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`, 'tick')));
    ups.push(s => {
      gr = M.fcU(M.U(s, 'dissonance'));
      bs.forEach((b, i) => b.set([[i + 0.2, i + 0.8, F.rows[i].rating * gr[i]]]));
    });
  }

  // ---------- 4.2 the elaboration likelihood model: a lasting change by the central route, a brief one by the peripheral ----------
  {
    const X = ST.elm, x0 = X - 6.5, x1 = X + 5, ZC = -1.6, ZP = 1.6;
    const ms = asm('message', root, { title: "Thông điệp", sub: "một lời kêu gọi thuyết phục" });
    slab(ms, 1.6, 1.6, 4.6, [x0 - 1.2, 0.8, 0], { name: "Thông điệp" });
    const rt = asm('routes', root, { title: "Hai con đường", sub: "trung tâm: suy nghĩ về các lập luận; ngoại biên: dấu hiệu bề ngoài" });
    slab(rt, x1 - x0 + 1, 0.12, 1.0, [(x0 + x1) / 2, 0.06, ZC], { pal: 'base', tone: 'lo', name: "Con đường trung tâm" });
    slab(rt, x1 - x0 + 1, 0.12, 1.0, [(x0 + x1) / 2, 0.06, ZP], { pal: 'base', tone: 'lo', name: "Con đường ngoại biên" });
    const GX = [-3.5, 0, 3.5].map(d => X - 1 + d);
    GX.forEach((x, i) => { part(rt, box(0.2, 1.8, 0.2, 0.03), { name: M.ELM.central[i], pos: [x, 0.9, ZC - 0.55] }); part(rt, box(0.2, 1.8, 0.2, 0.03), { name: M.ELM.central[i], pos: [x, 0.9, ZC + 0.55] }); part(rt, box(0.2, 0.2, 1.3, 0.03), { name: M.ELM.central[i], pos: [x, 1.85, ZC] }); });
    GX.forEach((x, i) => slab(rt, 0.7, 0.7, 0.7, [x, 0.35, ZP + 1.1], { pal: 'paper', name: `Một dấu hiệu: ${M.ELM.peripheral[i]}` }));
    const at = asm('attitude', root, { title: "Sự thay đổi thái độ", sub: "trung tâm: bền vững; ngoại biên: ngắn ngủi" });
    const cc = block(at, 'red', "Thay đổi thái độ theo con đường trung tâm"), pcol = block(at, 'blue', "Thay đổi thái độ theo con đường ngoại biên");
    const tk = asm('arg', root, { title: "Lập luận", sub: "đi theo con đường này hoặc con đường kia" });
    const tc = dot(tk, { r: 0.28, pal: 'red', name: "Thông điệp được suy nghĩ kỹ" }); tc.userData.home = null;
    const tp = dot(tk, { r: 0.28, pal: 'blue', name: "Thông điệp được tiếp nhận qua dấu hiệu bề ngoài" }); tp.userData.home = null;
    let e = M.elmU(0);
    labels.push(mark("con đường trung tâm", () => V(x0 + 1.6, 0.2, ZC - 1.1), "vec red"), mark("con đường ngoại biên", () => V(x0 + 1.8, -0.4, ZP + 0.9), "vec blue"),
      ...GX.map((x, i) => mark(M.ELM.central[i], () => V(x, 2.4, ZC), 'tick')), ...GX.map((x, i) => mark(M.ELM.peripheral[i], () => V(x + 0.4, 1.0, ZP + 1.1), 'tick')),
      live(() => e.cRise > 0.5 ? V(x1 + 1.0, 0.4 + 3.2 * e.cRise * (1 - e.out), ZC) : null, () => 'lasting', 'mark'),
      live(() => e.pRise > 0.5 && e.pFade < 0.95 ? V(x1 + 1.0, 0.4 + 2.6 * e.pRise * (1 - e.pFade), ZP) : null, () => e.pFade > 0.3 ? 'fading' : 'brief', 'mark'));
    ups.push(s => {
      e = M.elmU(M.U(s, 'elm'));
      const o = 1 - e.out;
      // the central token stops at each gate; the peripheral one runs straight past the cues
      const steps = 4, k = Math.min(Math.floor(e.c * steps), steps - 1), f = smooth(0.1, 0.9, e.c * steps - k), stops = [x0, ...GX, x1];
      tc.position.set(lerp(stops[k], stops[k + 1], e.c >= 1 ? 1 : f), 0.42 + 0.3 * Math.sin(Math.PI * f), ZC); tc.visible = e.c > 0.005 && e.cRise < 0.98;
      tp.position.set(lerp(x0, x1, e.p), 0.42, ZP); tp.visible = e.p > 0.005 && e.pRise < 0.98;
      const hc = 3.2 * e.cRise * o, hp = 2.6 * e.pRise * (1 - e.pFade);
      cc.visible = hc > 0.01; place(cc, x1 + 0.2, x1 + 1.0, 0.12, 0.12 + hc, ZC - 0.4, ZC + 0.4);
      pcol.visible = hp > 0.01; place(pcol, x1 + 0.2, x1 + 1.0, 0.12, 0.12 + hp, ZP - 0.4, ZP + 0.4);
    });
  }

  // ---------- 4.3 Milgram: the generator's 30 switches and how many of the 40 were still obeying at each ----------
  {
    const X = ST.milgram, L = M.MIL;
    const B = graphBoard(root, { at: [X - 8, 1.0, 0], x: [0, L.max], y: [0, L.n], unit: [16 / L.max, 0.12], grid: [75, 10], ticks: [75, 10] });
    const ob = asm('obey', root, { title: "Vẫn phục tùng", sub: `trong ${L.n} người; ${M.MIL_FULL} người đi đến ${L.max} volt` });
    // the step curve: level until each refusal, then down
    const pts = [[0, L.n]];
    L.stops.forEach(([v, k]) => { const y = pts[pts.length - 1][1]; pts.push([v, y], [v, y - k]); });
    pts.push([L.max, M.MIL_FULL]);
    for (let i = 1; i < pts.length; i++) setRod(rod(ob, { r: 0.05, pal: 'red', name: "Những người tham gia vẫn phục tùng" }), B.P(...pts[i - 1], 0.05), B.P(...pts[i], 0.05));
    const now = dot(ob, { r: 0.18, pal: 'red', name: "Hiện tại" }); now.userData.home = null;
    const gn = asm('generator', root, { title: "Máy phát sốc", sub: `${M.MIL_SW} công tắc, từ ${L.step} đến ${L.max} volt (không có cú sốc thật nào được thực hiện)` });
    slab(gn, 17, 0.9, 1.4, [X, -0.75, 0.3], { pal: 'base', name: "Máy phát" });
    const caps = Array.from({ length: M.MIL_SW }, (_, k) => {
      const x = B.P((k + 1) * L.step, 0).x;
      part(gn, box(0.34, 0.2, 0.5, 0.03), { name: `${(k + 1) * L.step} V: ${L.bands[M.milBand(k)]}`, pos: [x, -0.22, 0.7] });
      return block(gn, 'red', `công tắc ${(k + 1) * L.step} V, đã bấm`);
    });
    const cur = rod(gn, { r: 0.02, pal: 'dark', name: "Điện áp hiện tại" });
    let v = 0;
    labels.push(...B.tickLabels({ xName: 'volts', yName: "vẫn phục tùng" }),
      mark(`${L.step} V: ${L.bands[0]}`, () => V(X - 5.8, -1.6, 1.0), 'tick'), mark(`${L.max} V: ${L.bands[L.bands.length - 1]}`, () => V(X + 8.6, -1.6, 1.0), 'tick'),
      live(() => B.P(v, M.milLeft(v)).add(V(0, 0.55, 0.2)), () => `${M.milLeft(v)} of ${L.n}`, "vec red"),
      live(() => V(X - 8, 7.0, 0), () => `${Math.floor(v / L.step) * L.step || L.step} V: ${L.bands[M.milBand(Math.max(Math.floor(v / L.step) - 1, 0))]}`, 'board'));
    ups.push(s => {
      v = M.milV(M.U(s, 'milgram'));
      now.position.copy(B.P(v, M.milLeft(v), 0.1));
      caps.forEach((m, k) => { const x = B.P((k + 1) * L.step, 0).x; m.visible = v >= (k + 1) * L.step; place(m, x - 0.17, x + 0.17, -0.12, 0.0, 0.45, 0.95); });
      setRod(cur, B.P(v, 0, 0.05), B.P(v, L.n, 0.05));
    });
  }

  // ---------- 4.3 the bystander effect: fewer helped, and later, the more others were there ----------
  {
    const X = ST.bystander, D = M.BYS;
    const B = graphBoard(root, { at: [X - 4, 0, 0], x: [0, 3], y: [0, 1], unit: [2.6, 5], grid: [0, 0.25], ticks: [1, 0.25] });
    const hp = asm('help', root, { title: "Đã giúp trước khi cơn co giật kết thúc", sub: "Darley và Latané (1968)" });
    const b = bars(B, hp, D.length, { pal: 'red', name: "Tỷ lệ giúp kịp thời", depth: 0.3, opacity: 1 });
    const cr = asm('crowd', root, { title: "Người tham gia nghĩ ai đang nghe", sub: "một mình, với một người khác, với bốn người khác" });
    slab(cr, 8.6, 0.25, 1.6, [X - 0.1, -1.6, 0.8], { pal: 'base', tone: 'lo', name: "Các nhóm" });
    const me = pawns(cr, 3, { pal: 'red', name: "Người tham gia", o: [X, -1.5, 0.8], r: 6 });
    const ot = pawns(cr, 5, { pal: 'blue', name: "Một người nghe khác (bản ghi âm)", o: [X, -1.5, 0.8], r: 6 });
    me.begin(); ot.begin();
    D.forEach((d, i) => { const cx = B.P(i + 0.5, 0).x, n = d.others + 1; for (let k = 0; k < n; k++) (k ? ot : me).put(cx + (k - (n - 1) / 2) * 0.48, -1.47, 0.8); });
    me.end(); ot.end();
    let g = M.bysU(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "giúp kịp thời" }).filter(l => l.cls !== 'tick'),
      ...[0.25, 0.5, 0.75, 1].map(y => mark(pc(y), () => B.P(0, y).add(V(-0.1, 0, 0)), 'tick')),
      ...D.map((d, i) => mark(d.others ? (d.others > 1 ? `cùng ${d.others} người khác` : `cùng ${d.others} người khác`) : 'alone', () => B.P(i + 0.5, 0).add(V(0, -2.5, 0.8)), 'tick')),
      ...D.map((d, i) => live(() => g[i] > 0.95 ? B.P(i + 0.5, d.helped).add(V(0, 0.35, 0.3)) : null, () => pc(d.helped), "vec red")));
    ups.push(s => { g = M.bysU(M.U(s, 'bystander')); b.set(D.map((d, i) => [i + 0.2, i + 0.8, d.helped * g[i]])); });
  }

  // ---------- 4.3 group polarization: two groups each move further their own way after discussion ----------
  {
    const X = ST.polar, P = M.POL;
    const B = graphBoard(root, { at: [X, 0.2, 0], x: [-3, 3], y: [0, 2], unit: [1.6, 1.4], grid: [1, 0], ticks: [1, 1] });
    const mk = (key, pal, xs, y, title, sub) => {
      const g = asm(key, root, { title, sub });
      const ds = xs.map(() => { const d = dot(g, { r: 0.15, pal, name: "Thái độ của một thành viên" }); d.userData.home = null; return d; });
      const mn = rod(g, { r: 0.04, pal, name: "Mức trung bình của nhóm" });
      return { ds, mn, xs, y };
    };
    const G = [mk('pro', 'red', P.pro, 1.4, "Một nhóm nghiêng về ủng hộ", "sau thảo luận: ủng hộ hơn"), mk('con', 'blue', P.con, 0.6, "Một nhóm nghiêng về phản đối", "sau thảo luận: phản đối hơn")];
    let w = 0;
    labels.push(mark("phản đối mạnh", () => B.P(-3, 0).add(V(0.4, -0.65, 0)), 'tick'), mark("ủng hộ mạnh", () => B.P(3, 0).add(V(0.6, -0.65, 0)), 'tick'),
      ...[-3, -2, -1, 0, 1, 2, 3].map(x => mark(x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0', () => B.P(x, 0).add(V(0.1, -0.25, 0)), 'tick')),
      ...G.map((g, j) => live(() => B.P(M.mean(g.xs.map(x => M.polAt(x, w))), g.y + 0.45), () => { const m = M.mean(g.xs.map(x => M.polAt(x, w))); return `average ${m > 0 ? '+' : '−'}${Math.abs(m).toFixed(1)}`; }, j ? "vec blue" : "vec red")),
      live(() => B.P(-3, 2).add(V(0, 0.6, 0)), () => w < 0.5 ? "trước khi các nhóm thảo luận" : "sau khi mỗi nhóm thảo luận với nhau", 'board'));
    ups.push(s => {
      w = M.polW(M.clk(s, 'polar'));
      G.forEach(g => {
        g.ds.forEach((d, i) => d.position.copy(B.P(M.polAt(g.xs[i], w), g.y, 0.12)));
        const m = M.mean(g.xs.map(x => M.polAt(x, w)));
        setRod(g.mn, B.P(m, g.y - 0.3, 0.1), B.P(m, g.y + 0.3, 0.1));
      });
    });
  }

  // ---------- 4.3 a social trap: the prisoner's dilemma, each reasoning for themselves ----------
  {
    const X = ST.matrix, C = 3.4, k = 0.3;
    const cell = key => V(X + (key[1] === 'c' ? -C / 2 : C / 2), 0, key[0] === 'c' ? -C / 2 : C / 2);   // other's choice across, yours toward you
    const bd = asm('payoffs', root, { title: "Các mức án", sub: "số năm tù cho từng cặp lựa chọn (giả định)" });
    slab(bd, 2 * C + 0.4, 0.25, 2 * C + 0.4, [X, -0.125, 0], { pal: 'base', tone: 'lo', name: "Ma trận kết quả nhận được" });
    for (const key of ['cc', 'cd', 'dc', 'dd']) slab(bd, C - 0.3, 0.1, C - 0.3, [cell(key).x, 0.05, cell(key).z], { pal: 'paper', tone: 'lo', name: `Bạn ${key[0] === 'c' ? "im lặng" : 'confess'}; họ ${key[1] === 'c' ? "im lặng" : 'confess'}` });
    const yu = asm('pdyou', root, { title: "Số năm của bạn", sub: "đỏ: phần bạn nhận" }), th = asm('pdother', root, { title: "Số năm của họ", sub: "xanh: phần người kia nhận" });
    for (const key of ['cc', 'cd', 'dc', 'dd']) {
      const c = cell(key), [a, b] = M.PD[key];
      if (a) slab(yu, 0.7, a * k, 0.7, [c.x - 0.5, 0.1 + a * k / 2, c.z], { pal: 'red', name: (a > 1 ? `Bạn: ${a} năm` : `Bạn: ${a} năm`) });
      if (b) slab(th, 0.7, b * k, 0.7, [c.x + 0.5, 0.1 + b * k / 2, c.z], { pal: 'blue', name: (b > 1 ? `Người kia: ${b} năm` : `Người kia: ${b} năm`) });
    }
    const mk = asm('pdnow', root, { title: "Các lựa chọn dẫn đến đâu", sub: "từ hợp tác đến cái bẫy" });
    const ring = part(mk, new THREE.TorusGeometry(1.45, 0.07, 10, 48), { pal: 'ink', tone: 'hi', name: "Kết quả", rot: [Math.PI / 2, 0, 0] }); ring.userData.home = null;
    let at = { k: 0, u: 0 };
    labels.push(mark("họ im lặng", () => V(X - C / 2, 0.1, -C - 0.6), 'tick'), mark("họ khai", () => V(X + C / 2, 0.1, -C - 0.6), 'tick'),
      mark("bạn im lặng", () => V(X - C - 0.4, 0.1, -C / 2), 'tick'), mark("bạn khai", () => V(X - C - 0.4, 0.1, C / 2), 'tick'),
      ...['cc', 'cd', 'dc', 'dd'].map(key => mark(`${M.PD[key][0]} · ${M.PD[key][1]}`, () => cell(key).add(V(0, 0.2, 1.35)), 'tick')),
      live(() => V(X - C, 5.4, 0), () => M.PD_PATH[at.k][1], 'board'));
    ups.push(s => {
      at = M.pdAt(s);
      const a = cell(M.PD_PATH[at.k][0]), b = cell(M.PD_PATH[(at.k + 1) % M.PD_PATH.length][0]), t = smooth(0.82, 1, at.u);
      ring.position.set(lerp(a.x, b.x, t), 0.16 + 0.8 * Math.sin(Math.PI * t), lerp(a.z, b.z, t));
    });
  }

  // ---------- 4.4 the psychodynamic mind: an iceberg; an impulse rises from the id and a defense turns it ----------
  {
    const X = ST.iceberg;
    const wa = asm('water', root, { title: "Mặt nước của ý thức", sub: "phía trên: có ý thức; phía dưới: ngoài ý thức" });
    slab(wa, 14, 0.06, 8, [X, 0, 0], { pal: 'blue', tone: 'faint', name: "Mặt nước của ý thức", opacity: 0.22 });
    const ic = asm('mind', root, { title: "Tâm trí", sub: "Các tầng ý thức của Freud" });
    part(ic, cyl(1.5, 1.6, 7, 0.4), { name: "Ý thức", pos: [X, 0.8, 0], ex: [0, 1.2, 0] });
    part(ic, cyl(2.1, 1.0, 7, 1.5), { pal: 'base', name: "Tiền ý thức", pos: [X, -0.5, 0], ex: [0, 0.4, 0] });
    part(ic, cyl(1.2, 4.6, 7, 2.1), { pal: 'paper', tone: 'lo', name: "Vô thức", pos: [X, -3.3, 0], ex: [0, -0.6, 0], mat: shadeMat('paper', { opacity: 0.55 }) });
    const eg = asm('ego', root, { title: "Bản ngã", sub: "làm trung gian giữa đòi hỏi của id, siêu ngã và thực tại" });
    const gate = slab(eg, 3.2, 0.16, 2.4, [X, -1.2, 0], { pal: 'ink', name: "Các cơ chế phòng vệ của bản ngã" });
    gate.userData.home = null;
    const out = asm('outlet', root, { title: "Một lối thoát được xã hội chấp nhận", sub: "nơi thăng hoa đưa xung động đến" });
    slab(out, 1.6, 1.4, 1.6, [X + 5.2, 0.7, 0], { pal: 'blue', name: "Một lối thoát được xã hội chấp nhận" });
    const im = asm('impulse', root, { title: "Một xung động", sub: "từ id, đòi được thỏa mãn ngay" });
    const tok = dot(im, { r: 0.3, pal: 'red', name: "Một xung động từ id" }); tok.userData.home = null;
    let at = { k: 0, u: 0 };
    labels.push(mark('conscious', () => V(X - 4.6, 1.0, 0), 'tick'), mark('preconscious', () => V(X - 4.6, -0.5, 0), 'tick'), mark('unconscious', () => V(X - 4.6, -3.2, 0), 'tick'),
      mark('id', () => V(X + 0.9, -4.6, 1.3), "vec red"), mark('ego', () => V(X + 2.1, -1.2, 1.2), 'mark'), mark('superego', () => V(X + 1.4, 0.9, 1.0), 'mark'),
      live(() => V(X - 5, 3.6, 0), () => `${M.DEF[at.k].name}: ${M.DEF[at.k].text}`, 'board'));
    const A = V(X, -5.0, 0.4), G = V(X, -1.5, 0.4), O = V(X + 5.2, 1.7, 0);
    ups.push(s => {
      at = M.defAt(s);
      const u = at.u, rise = smooth(0.06, 0.4, u), o = (1 - smooth(0.88, 0.98, u)) * smooth(0.02, 0.06, u);
      if (at.k === 0) { const back = smooth(0.5, 0.85, u); T1.lerpVectors(A, G, rise * (1 - back)); }
      else { const go = smooth(0.48, 0.82, u); T1.lerpVectors(A, G, rise); if (go > 0) { T2.lerpVectors(G, O, go); T1.copy(T2); T1.y += 1.6 * Math.sin(Math.PI * go); } }
      tok.position.copy(T1); tok.visible = o > 0.05; tok.scale.setScalar(Math.max(o, 0.05));
      gate.position.set(X, -1.2 + 0.08 * Math.sin(TAU * smooth(0.38, 0.5, u)), 0);
    });
  }

  // ---------- 4.4 Maslow's hierarchy: needs met from the bottom up ----------
  {
    const X = ST.pyramid, H = 1.0, R0 = 4.4, dR = 0.82;
    const nd = asm('needs', root, { title: "Tháp nhu cầu", sub: "Maslow: nhu cầu thấp trước, tự hiện thực hóa ở đỉnh" });
    const mt = asm('met', root, { title: "Các nhu cầu đã được đáp ứng", sub: "mỗi bậc, khi các bậc dưới nó đã được thỏa mãn" });
    const over = M.MASLOW.map((n, i) => {
      const geo = cyl(R0 - i * dR, H * 0.96, 4, R0 - (i + 1) * dR), y = i * H + H / 2;
      part(nd, geo, { name: n, pos: [X, y, 0], rot: [0, Math.PI / 4, 0], ex: [0, i * 0.35, 0] });
      const m = part(mt, geo, { pal: 'red', name: `Đã đáp ứng: ${n}`, pos: [X, y, 0], rot: [0, Math.PI / 4, 0], mat: fader('red', 0) }); m.userData.home = null; m.scale.setScalar(1.015);
      return m;
    });
    let f = 0;
    labels.push(...M.MASLOW.map((n, i) => mark(n, () => V(X + (R0 - (i + 0.5) * dR) * 0.75 + 0.6, i * H + H / 2, 0), i === 4 ? "vec red" : 'mark')));
    ups.push(s => { f = M.maslowFill(M.U(s, 'pyramid')); over.forEach((m, i) => setFade(m, Math.min(Math.max(f - i, 0), 1))); });
  }

  // ---------- 4.5 reciprocal determinism: person, behavior and environment each act on the others ----------
  {
    const X = ST.triad, P = [V(X, 4.6, 0), V(X - 4.4, 0.6, 0), V(X + 4.4, 0.6, 0)];
    M.TRIAD.forEach((n, i) => { const g = asm(`rd${i}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: i === 0 ? "suy nghĩ, niềm tin, năng lực bản thân, đặc điểm" : i === 1 ? "những gì người đó làm" : "hoàn cảnh, những người khác, phần thưởng" }); slab(g, 2.6, 1.3, 1.6, [P[i].x, P[i].y, 0], { name: n[0].toUpperCase() + n.slice(1) }); });
    const fl = asm('influence', root, { title: "Ảnh hưởng", sub: "chạy theo cả hai chiều dọc mỗi cạnh" });
    for (let i = 0; i < 3; i++) setRod(rod(fl, { r: 0.03, pal: 'dark', name: "Một ảnh hưởng hai chiều" }), P[i], P[(i + 1) % 3]);
    const cw = swarm(fl, TOKEN, 3, { pal: 'red', tone: 'hi', name: "Ảnh hưởng theo một chiều", o: [X, 2.5, 0], r: 6 });
    const ccw = swarm(fl, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "Ảnh hưởng theo chiều ngược lại", o: [X, 2.5, 0], r: 6 });
    labels.push(...M.TRIAD.map((n, i) => mark(n, () => P[i].clone().add(V(0, 1.1, 0)), 'board')));
    const along = (t, dir, out) => { const s = ((t % 1) + 1) % 1 * 3, i = Math.floor(s), f = s - i, a = dir > 0 ? i : (3 - i) % 3, b = dir > 0 ? (i + 1) % 3 : (5 - i) % 3; return out.lerpVectors(P[a], P[b], f); };
    ups.push(s => {
      const c = M.clk(s, 'triad') / M.TRIAD_P / 3;
      cw.begin(); ccw.begin();
      for (let j = 0; j < 3; j++) { along(c + j / 3, 1, T1); cw.put(T1.x, T1.y, T1.z + 0.4); along(c + j / 3 + 1 / 6, -1, T1); ccw.put(T1.x, T1.y, T1.z - 0.4); }
      cw.end(); ccw.end();
    });
  }

  // ---------- 4.5 the Big Five: two made-up profiles ----------
  {
    const X = ST.big5;
    const B = graphBoard(root, { at: [X - 4.5, 0, 0], x: [0, 5], y: [0, 100], unit: [1.8, 0.05], grid: [0, 25], ticks: [1, 25] });
    const pf = asm('profile', root, { title: "Một hồ sơ nhân cách", sub: "vị trí điểm số của một người trên từng nhân tố, theo bách phân vị" });
    const b = bars(B, pf, 5, { pal: 'red', name: "Điểm của một đặc điểm", depth: 0.3, opacity: 1 });
    const av = asm('average', root, { title: "Giá trị trung bình", sub: "bách phân vị thứ 50" });
    setRod(rod(av, { r: 0.03, pal: 'ink', name: "Bách phân vị thứ 50" }), B.P(0, 50, 0.4), B.P(5, 50, 0.4));
    let w = 0;
    const val = i => lerp(M.PROF[0].p[i], M.PROF[1].p[i], w);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'percentile' }),
      ...M.BIG5.map((n, i) => mark(n[0], () => B.P(i + 0.5, 0).add(V(0, -0.4, 0)), "vec red")),
      ...M.BIG5.map((n, i) => live(() => B.P(i + 0.5, val(i)).add(V(0, 0.3, 0.3)), () => `${Math.round(val(i))}`, 'tick')),
      live(() => B.P(0, 100).add(V(0, 0.6, 0)), () => w < 0.5 ? M.PROF[0].name : M.PROF[1].name, 'board'));
    ups.push(s => { w = M.big5W(M.clk(s, 'big5')); b.set(M.BIG5.map((_, i) => [i + 0.2, i + 0.8, val(i)])); });
  }

  // ---------- 4.6 the Yerkes–Dodson law: best performance at moderate arousal, lower for a hard task ----------
  {
    const X = ST.yd, Y = M.YD;
    const B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, 10], y: [0, 1.1], unit: [1.4, 5], grid: [1, 0.25], ticks: [2, 0.5] });
    const hd = asm('hard', root, { title: "Một nhiệm vụ khó", sub: "tốt nhất ở mức kích thích thấp hơn" });
    curve(B, hd, x => M.ydPerf(x, Y.hard), 0, 10, { pal: 'red', name: "Thành tích ở nhiệm vụ khó", r: 0.06 });
    const dh = dot(hd, { r: 0.2, pal: 'red', name: "Hiện tại" }); dh.userData.home = null;
    const ez = asm('easy', root, { title: "Một nhiệm vụ dễ hoặc đã luyện thành thạo", sub: "tốt nhất ở mức kích thích cao hơn" });
    curve(B, ez, x => M.ydPerf(x, Y.easy), 0, 10, { pal: 'blue', name: "Thành tích ở nhiệm vụ dễ", r: 0.06 });
    const de = dot(ez, { r: 0.2, pal: 'blue', name: "Hiện tại" }); de.userData.home = null;
    let x = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: 'arousal', yName: 'performance' }).filter(l => l.cls === 'axis'),
      mark('low', () => B.P(0.6, 0).add(V(0, -0.4, 0)), 'tick'), mark('high', () => B.P(9.8, 0).add(V(0, -0.4, 0)), 'tick'),
      mark("nhiệm vụ khó", () => B.P(Y.hard, 1).add(V(-0.6, 0.55, 0)), "vec red"), mark("nhiệm vụ dễ", () => B.P(Y.easy, 1).add(V(1.0, 0.55, 0)), "vec blue"));
    ups.push(s => { x = M.ydX(M.clk(s, 'yd')); dh.position.copy(B.P(x, M.ydPerf(x, Y.hard), 0.1)); de.position.copy(B.P(x, M.ydPerf(x, Y.easy), 0.1)); });
  }

  // ---------- 4.6 Lewin's motivational conflicts: pulled by goals, pushed by threats ----------
  {
    const X = ST.lewin, GX = 4.5;
    const ch = asm('chooser', root, { title: "Người đó", sub: "bị kẹt giữa các mục tiêu" });
    const pw = pawns(ch, 1, { pal: 'paper', name: "Người đó", o: [X, 0, 0], r: 4, tone: 'mid' });
    slab(ch, 12, 0.2, 3, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Cánh đồng" });
    const gl = asm('goals', root, { title: "Các mục tiêu", sub: "đỏ: hấp dẫn; xanh: không hấp dẫn" });
    const goal = (pal, x, y0, y1, name) => { const m = part(gl, box(1.6, y1 - y0, 1.6, 0.04), { name, pos: [X + x, (y0 + y1) / 2, 0], mat: fader(pal, 0) }); m.userData.home = null; return m; };
    const G = [[goal('red', -GX, 0, 1.6, "Một mục tiêu hấp dẫn"), goal('red', GX, 0, 1.6, "Một mục tiêu hấp dẫn")],
      [goal('blue', -GX, 0, 1.6, "Một phương án không hấp dẫn"), goal('blue', GX, 0, 1.6, "Một phương án không hấp dẫn")],
      [goal('red', GX, 0.8, 1.6, "Sức hấp dẫn của mục tiêu"), goal('blue', GX, 0, 0.8, "Nhược điểm của mục tiêu")]];
    const fo = asm('forces', root, { title: "Hướng tới và tránh", sub: "mũi tên đỏ kéo về phía mục tiêu; mũi tên xanh đẩy ra xa" });
    const pull = [0, 1].map(() => arrow(fo, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Hướng tới" }));
    const push = [0, 1].map(() => arrow(fo, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Tránh" }));
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X - 6, 4.2, 0), () => `${M.LEWIN[at.k].name}: ${M.LEWIN[at.k].text}`, 'board'));
    ups.push(s => {
      at = M.lewinAt(s);
      const u = at.u, k = at.k, o = smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u)), back = 1 - smooth(0.88, 1, u);
      G.forEach((gs, j) => gs.forEach(m => setFade(m, j === k ? o : 0)));
      // where the person stands: wavering, then (approach–approach only) committing
      let x;
      if (k === 0) x = (-0.9 * Math.sin(TAU * 2 * smooth(0.1, 0.6, u)) - (GX - 1.3) * smooth(0.62, 0.84, u)) * back;
      else if (k === 1) x = 0.8 * Math.sin(TAU * 3 * smooth(0.1, 0.86, u));
      else x = (1.4 + 1.2 * Math.sin(TAU * 2 * smooth(0.1, 0.86, u) - Math.PI / 2)) * smooth(0.04, 0.2, u) * back;
      pw.begin(); pw.put(X + x, 0, 0, 1.4); pw.end();
      const me = V(X + x, 0.9, 0.9);
      if (k === 0) [-GX, GX].forEach((g, i) => setArrow(pull[i], me, V((g - x) * 0.35, 0, 0), o)); else if (k === 2) { setArrow(pull[0], me, V((GX - x) * 0.4, 0.4, 0), o); pull[1].visible = false; } else pull.forEach(a => { a.visible = false; });
      if (k === 1) [-GX, GX].forEach((g, i) => { const from = V(X + g - Math.sign(g) * 0.9, 0.9, 0.9); setArrow(push[i], from, V((x - g) * 0.45, 0, 0), o); });
      else if (k === 2) { const from = V(X + GX - 0.9, 0.45, 0.9); setArrow(push[0], from, V(-(1.6 - 0.3 * (GX - x)), 0, 0), o * smooth(0.15, 0.35, u)); push[1].visible = false; }
      else push.forEach(a => { a.visible = false; });
    });
  }

  // ---------- 4.7 theories of emotion: which comes first ----------
  {
    const X = ST.emotion, S = { stim: V(X - 7, 2.3, 0), arousal: V(X - 0.5, 4.6, 0), cognition: V(X - 0.5, 0.0, 0), emotion: V(X + 6, 2.3, 0) };
    const NAME = { stim: "Kích thích", arousal: "Kích thích sinh lý", cognition: "Nhận thức (đánh giá, gán nhãn)", emotion: "Cảm xúc (cảm giác)" };
    const SUB = { stim: "một con chó đang gầm gừ", arousal: "tim đập nhanh, thở gấp", cognition: "suy nghĩ: đây là gì, và nó có ý nghĩa gì?", emotion: "sợ hãi, được cảm nhận" };
    Object.keys(S).forEach(k => { const g = asm(k, root, { title: NAME[k], sub: SUB[k] }); slab(g, 2.6, 1.3, 1.4, [S[k].x, S[k].y, 0], { name: NAME[k], pal: k === 'emotion' ? 'base' : 'paper' }); });
    const pt = asm('path', root, { title: "Thứ tự các sự kiện", sub: "theo từng thuyết" });
    const links = [['stim', 'arousal'], ['stim', 'emotion'], ['arousal', 'emotion'], ['arousal', 'cognition'], ['cognition', 'emotion'], ['stim', 'cognition'], ['cognition', 'arousal']];
    const ar = new Map(links.map(([a, b]) => [`${a}>${b}`, arrow(pt, 'red', { r: 0.07, head: 0.5, headR: 0.24, name: `${NAME[a]} → ${NAME[b]}` })]));
    const off = (a, b) => { const d = T2.subVectors(S[b], S[a]), ax = Math.abs(d.x) > 1e-6 ? 1.45 / Math.abs(d.x) : 1e9, ay = Math.abs(d.y) > 1e-6 ? 0.8 / Math.abs(d.y) : 1e9; return Math.min(ax, ay); };
    let at = { k: 0, u: 0 };
    labels.push(...Object.keys(S).map(k => mark(k === 'stim' ? 'stimulus' : k === 'cognition' ? 'cognition' : k, () => S[k].clone().add(V(0, 0.95, 0)), k === 'emotion' ? "vec red" : 'mark')),
      live(() => V(X - 7.5, 6.6, 0), () => `${M.EMO[at.k].name}: ${M.EMO[at.k].text}`, 'board'));
    ups.push(s => {
      at = M.emoAt(s);
      const th = M.EMO[at.k], on = new Map();
      th.steps.forEach((st, k) => st.forEach(([a, b]) => on.set(`${a}>${b}`, M.emoGrow(th, k, at.u))));
      for (const [key, m] of ar) {
        const g = on.get(key) || 0, [a, b] = key.split('>');
        if (g < 0.01) { m.visible = false; continue; }
        const f = off(a, b), A = S[a].clone().lerp(S[b], f), Bp = S[b].clone().lerp(S[a], f);
        setArrow(m, A.setZ(0.9), Bp.setZ(0.9).sub(A).multiplyScalar(g), 1);
      }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
