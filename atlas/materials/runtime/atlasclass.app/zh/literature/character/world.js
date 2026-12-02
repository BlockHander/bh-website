// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Diagrams of how a text builds a character, not pictures of the stories: a passage is a leaf whose bars are its real
// lines; characters, speakers and listeners are paper pawns; a point of view is a translucent cone; what a detail
// tells us travels from the text as a token. Colour code: red is the character the page is about, and the evidence
// that reveals them (Scrooge, Darcy, the Duke, Cory, Hamlet, Louise Mallard, Sylvia, Eveline, Miss Brill); blue the
// second thing: another character, a group, or another way of seeing (the room, the town, a foil, private thoughts).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, curve, dot, rod, setRod } from '../kit.js';
import { leaf, pawns, swarm, slab, block, place, fader, TOKEN, arcAt, smooth, ends, lerp, mark, live } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { reveal: 0, cones: 34, speaker: 64, pedestal: 94, oyster: 122, motive: 150, arc: 180, shell: 212, epiphany: 244, opponents: 276, foil: 306, torn: 334, ring: 366, claim: 402 };

const TAU = 2 * Math.PI;
let seed = 1843;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T1 = V(), T2 = V(), T3 = V(), DOWN = V(0, -1, 0);

// a pawn that update can move and fade as one (its own material): body and head, standing on y = 0 of its group
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function figure(parent, pal, name, pos, s = 3, { o = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g);
  const mat = fader(pal, o);
  part(g, BODY, { mat, tone, name, pos: [0, 0.22, 0] }); part(g, HEAD, { mat, tone, name, pos: [0, 0.56, 0] });
  g.fade = v => { mat.uniforms.uOpacity.value = v; g.visible = v > 0.01; };
  g.head = (out = V()) => out.set(g.position.x, g.position.y + 0.56 * g.scale.y, g.position.z);
  g.chest = (out = V()) => out.set(g.position.x, g.position.y + 0.3 * g.scale.y, g.position.z);
  return g;
}
// a point of view: an open translucent cone from an eye toward what it sees (aim it each frame)
function cone(parent, name, { pal = 'blue', o = 0.16 } = {}) {
  const geo = new THREE.ConeGeometry(1, 1, 40, 1, true); geo.translate(0, -0.5, 0);
  const mat = shadeMat(pal, { opacity: o }); mat.side = THREE.DoubleSide;
  const m = part(parent, geo, { pal, tone: 'faint', name, mat }); m.userData.home = null; m.userData.o = o;
  return m;
}
function aim(m, A, B, spread = 0.3, show = 1) {
  T1.subVectors(B, A); const L = T1.length();
  m.position.copy(A); m.quaternion.setFromUnitVectors(DOWN, T1.normalize()); m.scale.set(L * spread, L, L * spread);
  m.material.uniforms.uOpacity.value = m.userData.o * show; m.visible = show > 0.01 && L > 0.01;
}
const floor = (parent, w, d, X, z = 0, name = "背景") => slab(parent, w, 0.3, d, [X, -0.15, z], { pal: 'base', tone: 'lo', name });
const BOXG = new THREE.BoxGeometry(0.24, 0.24, 0.24), CYLG = new THREE.CylinderGeometry(0.11, 0.11, 0.3, 14);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.A: evidence leaves the passage and builds Scrooge; then his own point of view opens ----------
  {
    const X = ST.reveal, L = M.CAROL_LINES;
    const ps = asm('passage', root, { title: "选文", sub: "A Christmas Carol, Stave One" });
    floor(ps, 17, 6, X);
    const lf = leaf(ps, L.map(l => l.text.length), { pos: [X - 3.8, 0, -0.6], width: 5.4, gap: 0.36, name: "选文", lineName: i => L[i].text ? `“${L[i].text}”` : "选段之间的间隔" });
    M.EVIDENCE.forEach(e => lf.mark(e.line, 'red'));
    const ch = asm('scrooge', root, { title: "Scrooge", sub: "由选文提供的内容构成" });
    const sc = figure(ch, 'red', "Scrooge", [X + 3.4, 0, 0], 3.6, { o: 0.15 });
    slab(ch, 2.6, 0.2, 2.6, [X + 3.4, 0.1, 0], { pal: 'paper', tone: 'lo', name: "Scrooge" });
    const ev = asm('evidence', root, { title: "证据", sub: "描写、对话、行为" });
    const geo = { description: TOKEN, dialogue: BOXG, behavior: CYLG }, N = 4;
    const sw = Object.fromEntries(M.KINDS.map(k => [k, swarm(ev, geo[k], 16, { pal: 'red', tone: 'hi', name: `证据：${k}`, o: [X, 3, 0], r: 10 })]));
    const vw = asm('view', root, { title: "他的视角", sub: "视角：他如何看待自己的世界" });
    const cn = cone(vw, "他的视角", { o: 0.2 });
    const eye = V(X + 3.4, 0.56 * 3.6, 0.2), look = V(X + 7.0, 1.4, 2.2);
    let p = M.revealU(0);
    // a label for each kind, beside its first line
    const first = k => L.findIndex(l => l.kind === k);
    labels.push(...M.KINDS.map(k => mark(k, () => lf.group.localToWorld(V(-3.4, lf.height - 0.5 - (first(k) + 0.5) * 0.36, 0.1)), 'tick')),
      ...M.EVIDENCE.map((e, i) => live(() => p.fly[i] > 0.98 && p.out < 0.5 ? V(X + 6.6, 4.4 - i * 0.62, 0) : null, () => `<b>${e.trait}</b>`, 'mark')),
      live(() => p.view > 0.5 && p.out < 0.5 ? V(X + 6.2, 0.5, 2.2) : null, () => "他的视角", "vec blue"),
      mark("Scrooge", () => V(X + 3.4, -0.5, 1.9), 'tick'));
    ups.push(s => {
      p = M.revealU(M.U(s, 'reveal'));
      const o = 1 - p.out, got = p.fly.reduce((a, b) => a + b, 0) / p.fly.length;
      sc.fade(o * (0.15 + 0.85 * got) + 0.15 * p.out);
      for (const k of M.KINDS) sw[k].begin();
      M.EVIDENCE.forEach((e, i) => {
        const A = lf.at(e.line), B = sc.chest(T2);
        for (let j = 0; j < N; j++) {
          const t = smooth(j * 0.18, j * 0.18 + 0.46, p.fly[i]);
          if (t <= 0.001 || t >= 0.999 || o < 0.02) continue;
          arcAt(A, B, 1.6, 1.2, t, T1); sw[e.kind].put(T1.x, T1.y, T1.z, 1.3);
        }
      });
      for (const k of M.KINDS) sw[k].end();
      aim(cn, eye, look, 0.28, p.view * o);
    });
  }

  // ---------- 1.A perspective: four ways of seeing Darcy at the assembly ----------
  {
    const X = ST.cones;
    const fl = asm('assembly', root, { title: "Meryton 的舞会", sub: "Pride and Prejudice, Chapter 3" });
    floor(fl, 17, 9, X);
    const dc = asm('darcy', root, { title: "Mr. Darcy", sub: "人人都在看的那个人" });
    const darcy = figure(dc, 'red', "Mr. Darcy", [X + 0.6, 0, -1.6], 3.4);
    const rm = asm('room', root, { title: "房间", sub: "一般人的看法" });
    const crowd = pawns(rm, 9, { pal: 'paper', name: "舞会上的众人", o: [X - 5.6, 0, 1.4], r: 4 });
    crowd.begin(); for (let i = 0; i < 9; i++) crowd.put(X - 6.8 + (i % 3) * 1.1 + (rand() - 0.5) * 0.3, 0, 0.4 + Math.floor(i / 3) * 1.0, 2.2); crowd.end();
    const mb = asm('mrsb', root, { title: "Mrs. Bennet", sub: "女儿被冷落的母亲" });
    const mrsb = figure(mb, 'paper', "Mrs. Bennet", [X + 5.8, 0, 1.2], 3);
    const el = asm('eliz', root, { title: "Elizabeth Bennet", sub: "被他冷落的年轻小姐" });
    const eliz = figure(el, 'blue', "Elizabeth Bennet", [X + 2.6, 0, 3.2], 3);
    const vs = asm('views', root, { title: "视角", sub: "各自由看的人塑造" });
    const cones = M.VIEWS.map(v => cone(vs, `${v.who}：一种视角`, { o: 0.2 }));
    const eyes = [V(X - 5.6, 1.6, 1.4), mrsb.head(), eliz.head(), darcy.head()];
    const sees = [darcy.chest(), darcy.chest(), darcy.chest(), eliz.chest()];
    let at = { k: 0, u: 0 };
    const verdict = () => { const v = M.VIEWS[at.k]; return v.before && at.u < 0.45 ? v.before : v.after; };
    labels.push(mark("房间里的人", () => V(X - 5.6, -0.6, 3.6), 'tick'), mark("Mrs. Bennet", () => V(X + 5.8, -0.5, 2.4), 'tick'),
      mark("伊丽莎白", () => V(X + 2.6, -0.5, 4.4), 'tick'), mark("Darcy", () => V(X + 0.6, -0.5, -0.4), 'tick'),
      live(() => V(X + 0.6, 4.6, -1.6), () => `${M.VIEWS[at.k].who}: ${verdict()}`, "vec red"),
      live(() => V(X + 0.6, 3.9, -1.6), () => `由 ${M.VIEWS[at.k].shaped} 塑造`, 'mark'));
    ups.push(s => {
      at = M.turn(s, 'cones', M.VIEWS.length);
      cones.forEach((c, i) => aim(c, eyes[i], sees[i], 0.22, i === at.k ? 0.25 + 0.75 * ends(at.u, 0.1) : 0.25));
    });
  }

  // ---------- 1.A “My Last Duchess”: what the Duke says about her comes back as what it says about him ----------
  {
    const X = ST.speaker;
    const gal = asm('gallery', root, { title: "画廊", sub: "Ferrara：公爵向一位来访者展示一幅肖像" });
    floor(gal, 16, 8, X);
    const pt = asm('portrait', root, { title: "肖像", sub: "“my last Duchess painted on the wall”" });
    slab(pt, 4.2, 5.0, 0.3, [X + 2.8, 2.9, -2.6], { pal: 'paper', name: "画框" });
    slab(pt, 3.6, 4.4, 0.1, [X + 2.8, 2.9, -2.4], { pal: 'base', tone: 'lo', name: "画布" });
    figure(pt, 'blue', "画中的公爵夫人", [X + 2.8, 1.0, -2.3], 3.2);
    const cu = asm('curtain', root, { title: "帘子", sub: "“none puts by / The curtain I have drawn for you, but I”" });
    const curtain = block(cu, 'dark', "公爵拉上的帘子");
    const dk = asm('duke', root, { title: "公爵", sub: "说话者，透露得比他想说的更多" });
    const duke = figure(dk, 'red', "Ferrara 公爵", [X - 2.0, 0, 0.6], 3.6);
    const en = asm('envoy', root, { title: "使者", sub: "沉默的听者，由一位伯爵派来" });
    figure(en, 'paper', "伯爵的使者", [X - 5.2, 0, 2.4], 3);
    const wd = asm('words', root, { title: "他的话", sub: "谈她，也谈他自己" });
    const tok = dot(wd, { r: 0.24, pal: 'blue', name: "他对她说的话" }), back = dot(wd, { r: 0.24, pal: 'red', name: "它揭示了他的什么" });
    tok.userData.home = back.userData.home = null;
    const P = V(X + 2.8, 3.4, -2.2), D = duke.head(V()).add(V(0.2, 0.3, 0));
    let at = { k: 0, u: 0 }, all = 0;
    labels.push(mark("公爵", () => V(X - 2.0, -0.5, 1.8), 'tick'), mark("使者", () => V(X - 5.2, -0.5, 3.6), 'tick'),
      live(() => at.u > 0.3 && at.u < 0.9 ? V(X + 2.8, 6.0, -2.4) : null, () => M.SAYS[at.k].said, "vec blue"),
      ...M.SAYS.map((w, i) => live(() => (i < at.k || (i === at.k && at.u > 0.82)) && all < 0.95 ? V(X - 5.4, 5.4 - i * 0.6, 0.6) : null, () => w.shows, "vec red")));
    ups.push(s => {
      at = M.turn(s, 'speaker', M.SAYS.length); all = M.U(s, 'speaker');
      const go = smooth(0.05, 0.38, at.u), ret = smooth(0.5, 0.82, at.u);
      tok.visible = go > 0.01 && ret < 0.01; back.visible = ret > 0.01 && ret < 0.99;
      if (tok.visible) arcAt(D, P, 1.4, 0.8, go, tok.position);
      if (back.visible) arcAt(P, V(X - 5.4, 5.4 - at.k * 0.6, 0.6), 1.2, 0.8, ret, back.position);
      // the curtain opens as he begins and closes when he is done: he decides who sees her
      const open = smooth(0.0, 0.05, all) * (1 - smooth(0.94, 0.99, all)), w = 3.8 * (1 - open) + 0.2;
      place(curtain, X + 0.9, X + 0.9 + w, 0.4, 5.4, -2.15, -2.0);
    });
  }

  // ---------- 1.A “Richard Cory”: the town's description builds a pedestal, and the last line empties it ----------
  {
    const X = ST.pedestal;
    const pv = asm('pavement', root, { title: "人行道", sub: "“We people on the pavement looked at him”" });
    floor(pv, 16, 9, X);
    const tw = asm('town', root, { title: "小镇", sub: "说话者是 “we”：看着他的人" });
    const town = pawns(tw, 12, { pal: 'paper', name: "镇上的人", o: [X, 0, 2.6], r: 6 });
    const tp = Array.from({ length: 12 }, (_, i) => [X - 6.4 + i * 1.15 + (rand() - 0.5) * 0.3, 0, 2.4 + (i % 2) * 0.9]);
    town.begin(); tp.forEach(q => town.put(q[0], 0, q[2], 2.2)); town.end();
    const pd = asm('pedestal', root, { title: "期待", sub: "由镇上人的描述一行一行地建立" });
    const blocks = M.CORY.map((c, i) => block(pd, 'blue', `Expectation: ${c.words}`));
    const cr = asm('cory', root, { title: "Richard Cory", sub: "只从外面看" });
    const cory = figure(cr, 'red', "Richard Cory", [X + 1, 0, -1.2], 3.4);
    const gz = asm('gaze', root, { title: "镇上人的目光", sub: "仰望" });
    const gazes = [1, 5, 9].map(i => ({ c: cone(gz, "镇上的人仰望着他", { o: 0.12 }), e: V(tp[i][0], 1.4, tp[i][2]) }));
    const H = 0.85;
    let p = M.coryU(0);
    labels.push(...M.CORY.map((c, i) => live(() => p.build[i] > 0.5 && p.out < 0.5 ? V(X - 3.6, (i + 0.5) * H + 0.5, -1.2) : null, () => c.words.split(' / ')[0] + (c.words.includes(' / ') ? '”' : ''), 'mark')),
      live(() => p.fall > 0.4 && p.out < 0.5 ? V(X + 1, 6.6, -1.2) : null, () => "“Went home and put a bullet through his head.”", "vec red"),
      mark("“we people on the pavement”", () => V(X, -0.6, 4.6), 'tick'));
    ups.push(s => {
      p = M.coryU(M.U(s, 'pedestal'));
      const o = 1 - p.out;
      let top = 0;
      blocks.forEach((b, i) => {
        const g = p.build[i] * o, w = 2.8 - i * 0.35, y0 = i * H;
        b.visible = g > 0.01; place(b, X + 1 - w / 2, X + 1 + w / 2, y0 + 0.02 + 3 * (1 - g), y0 + H - 0.02 + 3 * (1 - g), -1.2 - w / 3, -1.2 + w / 3);
        top += H * smooth(0.6, 1, g);
      });
      cory.position.y = top; cory.fade((1 - p.fall) * o + 0.001); cory.rotation.z = -0.5 * p.fall;
      gazes.forEach(({ c, e }) => aim(c, e, T3.set(X + 1, top + 1.4, -1.2), 0.1, o * smooth(0, 0.2, p.build[0])));
    });
  }

  // ---------- 1.A comparisons: flint and an oyster give Scrooge their traits ----------
  {
    const X = ST.oyster;
    const fl = asm('cmpfloor', root, { title: "两个比较", sub: "“Hard and sharp as flint … solitary as an oyster”" });
    floor(fl, 16, 6, X);
    const fn = asm('flint', root, { title: "燧石", sub: "用钢敲击，它会迸出火花" });
    part(fn, new THREE.IcosahedronGeometry(1.2, 0), { pal: 'dark', name: "燧石", pos: [X - 5.2, 1.2, 0] });
    const oy = asm('oyster', root, { title: "牡蛎", sub: "闭在壳里" });
    const shell = new THREE.SphereGeometry(1.3, 32, 12, 0, TAU, 0, Math.PI / 2);
    const top = part(oy, shell, { pal: 'paper', name: "闭着的牡蛎", pos: [X + 5.2, 0.55, 0] }); top.scale.set(1, 0.32, 0.8);
    const bot = part(oy, shell, { pal: 'paper', name: "闭着的牡蛎", pos: [X + 5.2, 0.55, 0], rot: [Math.PI, 0, 0] }); bot.scale.set(1, 0.32, 0.8);
    const sc = asm('scrooge2', root, { title: "Scrooge", sub: "被比较的人物" });
    const scr = figure(sc, 'red', "Scrooge", [X, 0, 0], 3.6);
    const tr = asm('traits', root, { title: "转移过去的特质", sub: "这个比较说他是什么样的人" });
    const list = M.COMPARE.flatMap((c, j) => c.traits.map((t, i) => ({ t, j, i, k: j * 3 + i })));
    const toks = list.map(l => { const m = dot(tr, { r: 0.18, pal: 'red', name: `特质：${l.t}` }); m.userData.home = null; return m; });
    const from = [V(X - 5.2, 2.6, 0), V(X + 5.2, 1.1, 0)], slot = k => V(X + (k < 3 ? -1.3 : 1.3), 3.4 - (k % 3) * 0.55, 0.4);
    let u = 0;
    const tt = k => smooth(0.05 + k * 0.13, 0.16 + k * 0.13, u);
    labels.push(...M.COMPARE.map((c, j) => mark(c.words, () => V(X + (j ? 5.2 : -5.2), -0.6, 2.2), 'mark')),
      ...list.map((l, n) => live(() => tt(l.k) > 0.05 && u < 0.94 ? toks[n].position.clone().add(V((l.j ? 1 : -1) * (0.75 + 0.1 * l.t.length), 0, 0)) : null, () => l.t, "vec red")),
      mark("Scrooge", () => V(X, -0.5, 1.8), 'tick'));
    ups.push(s => {
      u = M.U(s, 'oyster');
      const o = 1 - smooth(0.93, 1, u);
      list.forEach((l, n) => { const t = tt(l.k); toks[n].visible = t > 0.01 && o > 0.02; arcAt(from[l.j], slot(l.k), 1.2, 0.8, t, toks[n].position); toks[n].scale.setScalar(Math.max(o, 0.01)); });
      scr.fade(1);
    });
  }

  // ---------- 1.A Hamlet at prayer: the sword raised, lowered; the motive read from the inaction ----------
  {
    const X = ST.motive;
    const ch = asm('chapel', root, { title: "祈祷中的国王", sub: "Hamlet, Act 3, Scene 3" });
    floor(ch, 16, 8, X);
    slab(ch, 2.6, 0.5, 1.4, [X + 2.4, 0.25, -0.8], { pal: 'paper', name: "祈祷台" });
    const cl = asm('claudius', root, { title: "Claudius", sub: "跪着：“My words fly up, my thoughts remain below”" });
    const king = figure(cl, 'blue', "Claudius，跪着", [X + 2.4, 0.5, -1.6], 3.2); king.scale.y = 2.0;
    const hm = asm('hamlet', root, { title: "Hamlet", sub: "他父亲的儿子，剑已出鞘" });
    const ham = figure(hm, 'red', "Hamlet", [X - 1.6, 0, 0.8], 3.6);
    const sw = asm('sword', root, { title: "剑", sub: "“Up, sword, and know thou a more horrid hent”" });
    const sword = new THREE.Group(); sw.add(sword);
    part(sword, box(0.12, 2.2, 0.04, 0.01), { pal: 'ink', name: "剑", pos: [0, 1.25, 0] });
    part(sword, box(0.6, 0.1, 0.12, 0.02), { pal: 'ink', name: "剑", pos: [0, 0.15, 0] });
    const pa = asm('paths', root, { title: "两条路", sub: "现在行动，或者等待" });
    const act = rod(pa, { r: 0.05, pal: 'red', name: "现在行动" }), wait = rod(pa, { r: 0.05, pal: 'blue', name: "等待" });
    const H0 = V(X - 1.6, 0.05, 0.8), HA = V(X + 1.2, 0.05, -0.4), HW = V(X - 6.4, 0.05, 2.6);
    setRod(act, H0, HA); setRod(wait, H0, HW);
    let u = 0, p = M.motiveU(0);
    labels.push(live(() => V(X - 0.4, 6.4, 0), () => M.motiveStep(u), 'board'),
      mark("现在行动", () => V(X + 1.6, 0.3, 0.6), 'tick'), mark('wait', () => V(X - 6.0, 0.3, 3.4), 'tick'),
      live(() => p.walk > 0.3 && p.out < 0.5 ? V(X - 4.8, 5.2, 1.6) : null, () => "声称的动机：送他下地狱，而不是上天堂", "vec red"),
      live(() => p.walk > 0.6 && p.out < 0.5 ? V(X - 4.8, 4.6, 1.6) : null, () => "或者：怀疑？良心？拖延？", 'mark'),
      live(() => p.walk > 0.8 && p.out < 0.5 ? V(X + 2.6, 2.8, -1.6) : null, () => "“My words fly up, my thoughts remain below”", "vec blue"));
    ups.push(s => {
      u = M.U(s, 'motive'); p = M.motiveU(u);
      const back = p.out, w = p.walk * (1 - back);
      ham.position.set(lerp(X - 1.6, X - 5.4, w), 0, lerp(0.8, 2.2, w)); ham.fade(1);
      // the sword: held low, raised toward the King, lowered, then sheathed as he goes
      const up = p.raise * (1 - p.lower);
      sword.position.set(ham.position.x + 0.7, 1.2, ham.position.z + 0.2);
      sword.rotation.set(0, 0, lerp(2.6, -0.9, up)); sword.visible = w < 0.85;
    });
  }

  // ---------- 1.B dynamic and static: Scrooge's line climbs stave by stave; Fred's stays level ----------
  {
    const X = ST.arc;
    const B = graphBoard(root, { at: [X - 7.2, 0, 0], x: [1, M.STAVES], y: [0, 1], unit: [3.4, 5.6], grid: [1, 0.25], ticks: [1, 0.5], axes: false });
    const sa = asm('scroogeArc', root, { title: "Scrooge", sub: "动态人物：他在变，结局取决于此" });
    const red = liveCurve(B, sa, { pal: 'red', r: 0.07, name: "Scrooge，逐章（stave）" });
    const rd = dot(sa, { r: 0.22, pal: 'red', name: "此刻的 Scrooge" }); rd.userData.home = null;
    const fa = asm('fredArc', root, { title: "Fred，外甥", sub: "静态人物：从头到尾都很快乐" });
    const blue = liveCurve(B, fa, { pal: 'blue', r: 0.07, name: "Fred，逐章（stave）" });
    const bd = dot(fa, { r: 0.22, pal: 'blue', name: "此刻的 Fred" }); bd.userData.home = null;
    let x = 1;
    labels.push(...Array.from({ length: M.STAVES }, (_, i) => ({ cls: 'tick', html: `第 ${i + 1} 章（Stave）`, at: () => B.P(i + 1, 0).add(V(0.5, -0.35, 0)) })),
      mark("慷慨程度（一种解读）", () => B.P(1.7, 1).add(V(0, 0.45, 0)), 'mark'),
      mark("“kept the coal-box in his own room”", () => B.P(1, M.SCROOGE_ARC[0]).add(V(2.6, -0.45, 0.2)), 'mark'),
      live(() => x > 4.8 ? B.P(4.2, M.SCROOGE_ARC[4]).add(V(0, 0.4, 0.2)) : null, () => "“Make up the fires”", "vec red"),
      live(() => x > 2.2 ? B.P(2, M.FRED_ARC[1]).add(V(0, 0.45, 0.2)) : null, () => "Fred：静态", "vec blue"),
      live(() => x > 2.6 ? B.P(3.4, M.arcAt(M.SCROOGE_ARC, 3.4)).add(V(0.6, -0.7, 0.2)) : null, () => "Scrooge：动态", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'arc'), o = 1 - smooth(0.94, 1, u); x = M.arcX(u);
      const xe = Math.max(x, 1.001);
      red.set(t => M.arcAt(M.SCROOGE_ARC, t), 1, xe); blue.set(t => M.arcAt(M.FRED_ARC, t), 1, xe);
      red.visible = blue.visible = o > 0.05 && x > 1.01;
      rd.position.copy(B.P(x, M.arcAt(M.SCROOGE_ARC, x), 0.1)); bd.position.copy(B.P(x, M.arcAt(M.FRED_ARC, x), 0.1));
      rd.visible = bd.visible = o > 0.05;
    });
  }

  // ---------- 1.B “The Story of an Hour”: an outer change (widow, then wife again) and an inner one (free) ----------
  {
    const X = ST.shell;
    const rm = asm('room3', root, { title: "她的房间", sub: "“facing the open window, a comfortable, roomy armchair”" });
    floor(rm, 15, 8, X);
    slab(rm, 4.2, 6, 0.3, [X - 4.6, 3, -3], { pal: 'paper', tone: 'lo', name: "墙" });
    slab(rm, 4.2, 6, 0.3, [X + 4.6, 3, -3], { pal: 'paper', tone: 'lo', name: "墙" });
    slab(rm, 5.0, 1.4, 0.3, [X, 0.7, -3], { pal: 'paper', tone: 'lo', name: "墙" });
    slab(rm, 5.0, 1.2, 0.3, [X, 5.4, -3], { pal: 'paper', tone: 'lo', name: "墙" });
    slab(rm, 1.8, 0.7, 1.6, [X, 0.35, -0.6], { pal: 'base', name: "扶手椅" });
    slab(rm, 1.8, 1.6, 0.3, [X, 1.1, 0.25], { pal: 'base', name: "扶手椅" });
    const lm = asm('louise', root, { title: "Louise Mallard", sub: "内部：她的感受" });
    const lou = figure(lm, 'paper', "Louise Mallard", [X, 0.7, -0.6], 3.2);
    const core = part(lm, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'hi', name: "她的感受：“free, free, free!”", mat: fader('red') }); core.userData.home = null;
    const ci = asm('circ', root, { title: "她的处境", sub: "外部：妻子、寡妇、妻子" });
    const ring = part(ci, cyl(1.3, 2.6, 48), { pal: 'blue', tone: 'faint', name: "她的处境", mat: fader('blue', 0.2) }); ring.userData.home = null;
    const sp = asm('spring', root, { title: "窗外", sub: "“the new spring life”, “patches of blue sky”" });
    const air = swarm(sp, TOKEN, 14, { pal: 'red', tone: 'hi', name: "春天的空气", o: [X, 2, -2], r: 6 });
    const nw = asm('news', root, { title: "新闻", sub: "一场铁路事故：Brently Mallard 名列 “killed” 之中" });
    const note = dot(nw, { r: 0.22, pal: 'blue', name: "新闻" }); note.userData.home = null;
    const br = asm('brently', root, { title: "Brently Mallard", sub: "原来并没有死" });
    const bren = figure(br, 'blue', "Brently Mallard", [X + 6, 0, 2.6], 3.2);
    const ph = Array.from({ length: 14 }, () => [rand(), rand() - 0.5, rand() - 0.5]);
    let u = 0, p = M.hourU(0);
    labels.push(live(() => V(X - 0.2, 7.2, -3), () => M.hourStep(u).step, 'board'),
      live(() => p.out < 0.5 && p.die < 0.5 && u > 0.04 ? V(X + 2.2, 3.2, -0.6) : null, () => `outside: ${M.hourStep(u).outer}`, "vec blue"),
      live(() => p.free > 0.5 && p.back < 0.5 ? V(X - 2.4, 2.4, -0.6) : null, () => "内部：“free”", "vec red"),
      mark("敞开的窗户", () => V(X + 0.6, 4.5, -3.3), 'tick'));
    ups.push(s => {
      u = M.U(s, 'shell'); p = M.hourU(u);
      const o = 1 - p.out, alive = 1 - p.die;
      lou.fade(Math.max(o * (0.25 + 0.75 * alive), 0.02)); lou.scale.y = 3.2 * (1 - 0.12 * p.weep);
      const c = lou.chest(T1); core.position.copy(c); core.scale.setScalar(Math.max(p.free * (1 - p.back) * o, 0.01));
      core.material.uniforms.uOpacity.value = 0.9; core.visible = p.free * (1 - p.back) * o > 0.02;
      ring.position.set(X, 0.7 + 1.3, -0.6); ring.material.uniforms.uOpacity.value = 0.2 * o * smooth(0.04, 0.14, u) * alive; ring.visible = ring.material.uniforms.uOpacity.value > 0.01;
      note.visible = p.news > 0.01 && p.news < 0.99; arcAt(V(X + 6, 1.5, 2.6), c, 1.2, 0.5, p.news, note.position);
      air.begin();
      if (p.inflow > 0.01 && p.back < 0.99) ph.forEach(([d, a, b]) => { const t = M.frac(p.inflow * 2 + d); arcAt(V(X + a * 3, 3 + b * 2, -3.3), c, 0.6, 0.4, t, T2); air.put(T2.x, T2.y, T2.z, (1 - p.back) * smooth(0, 0.1, t) * o); });
      air.end();
      bren.position.set(X + 6 - 2.2 * p.back, 0, 2.6); bren.fade(smooth(0.66, 0.72, u) * o);
    });
  }

  // ---------- 1.B “Araby”: a quest that brightens, then an epiphany drops it all at once ----------
  {
    const X = ST.epiphany;
    const B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, 1], y: [0, 1], unit: [14, 6], grid: [0.1, 0.25], ticks: [1, 0.5], axes: false });
    const qa = asm('quest', root, { title: "男孩的追寻", sub: "它在他眼中有多明亮（一种解读）" });
    const red = liveCurve(B, qa, { pal: 'red', r: 0.07, name: "追寻在他眼中的样子" });
    const hd = dot(qa, { r: 0.22, pal: 'red', name: "此刻" }); hd.userData.home = null;
    const gr = asm('gradual', root, { title: "渐变", sub: "作对比：缓慢的幻灭会是什么样子" });
    curve(B, gr, t => t < 0.55 ? NaN : 0.86 - (0.86 - 0.08) * (t - 0.55) / 0.45, 0, 1, { pal: 'blue', r: 0.035, name: "渐变，作对比" });
    const lp = asm('lamp', root, { title: "光", sub: "“the light was out”" });
    const lampOn = part(lp, box(0.9, 0.5, 0.5, 0.05), { pal: 'paper', name: "大厅里的灯", mat: fader('paper') }); lampOn.position.copy(B.P(0.9, 1.1, 0.3)); lampOn.userData.home = null;
    let t = 0;
    labels.push(...M.ARABY.map(a => live(() => t >= a.t + 0.01 ? B.P(a.t, a.y).add(V(a.t > 0.7 ? -0.4 : a.t === 0 ? 1.8 : 0.6, 0.45, 0.2)) : null, () => a.words, 'mark')),
      live(() => t >= M.EPIPHANY_T + 0.02 ? B.P(M.EPIPHANY_T, 0.08).add(V(-3.2, 0.5, 0.2)) : null, () => "“driven and derided by vanity”", "vec red"),
      mark("追寻看起来有多明亮（一种解读）", () => B.P(0.2, 1).add(V(0, 0.45, 0)), 'mark'),
      { cls: 'tick', html: "故事，从头到尾", at: () => B.P(1, 0).add(V(0, -0.4, 0)) },
      mark('gradual', () => B.P(0.72, 0.58).add(V(0.5, 0, 0.2)), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'epiphany'), o = 1 - smooth(0.94, 1, u); t = M.arabyT(u);
      red.set(M.arabyY, 0, Math.max(t, 0.002)); red.visible = o > 0.05 && t > 0.003;
      hd.position.copy(B.P(t, M.arabyY(t), 0.1)); hd.visible = o > 0.05;
      lampOn.material.uniforms.uOpacity.value = t >= M.EPIPHANY_T ? 0.15 : 1;
    });
  }

  // ---------- 1.C the protagonist and four kinds of antagonist; a balance of values ----------
  {
    const X = ST.opponents;
    const wd = asm('woods', root, { title: "树林", sub: "A White Heron" });
    floor(wd, 17, 10, X);
    const sy = asm('sylvia', root, { title: "Sylvia", sub: "主角" });
    const syl = figure(sy, 'red', "Sylvia", [X, 0, 0.4], 3.4);
    const ot = asm('other', root, { title: "另一个人物", sub: "年轻的猎人" });
    figure(ot, 'blue', "猎人", [X - 5.4, 0, -0.6], 3.4);
    const gp = asm('group', root, { title: "社会或群体", sub: "“the great world”" });
    const grp = pawns(gp, 7, { pal: 'blue', name: "群体：社会", o: [X - 2.2, 0, -3.6], r: 4 });
    grp.begin(); for (let i = 0; i < 7; i++) grp.put(X - 3.4 + (i % 4) * 0.8, 0, -4.2 + Math.floor(i / 4) * 0.9, 2.0); grp.end();
    const na = asm('nature', root, { title: "《论自然》", sub: "一种无人能与之争辩的力量" });
    part(na, cyl(0.3, 2.4, 16), { pal: 'dark', name: "《论自然》", pos: [X + 2.6, 1.2, -3.8] });
    part(na, new THREE.ConeGeometry(1.4, 3.6, 24), { pal: 'paper', name: "《论自然》", pos: [X + 2.6, 3.8, -3.8] });
    const sf = asm('self', root, { title: "自我", sub: "主角内心的冲突" });
    figure(sf, 'red', "Sylvia 的另一个自己", [X + 5.4, 0, -0.6], 3.4, { o: 0.3 });
    const from = [V(X - 4.6, 1.6, -0.4), V(X - 2.0, 1.4, -3.0), V(X + 2.0, 1.6, -3.0), V(X + 4.6, 1.6, -0.4)];
    const ar = asm('opposition', root, { title: "对立", sub: "对手在向她施压" });
    const push = arrow(ar, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: "对立" });
    const bl = asm('balance', root, { title: "她的价值观在天平上", sub: "“ten dollars” 对 “the heron’s life”" });
    part(bl, cyl(0.12, 1.6, 16), { pal: 'ink', name: "天平", pos: [X + 4.2, 0.8, 3.4] });
    const beam = new THREE.Group(); beam.position.set(X + 4.2, 1.65, 3.4); bl.add(beam);
    part(beam, box(5.2, 0.12, 0.2, 0.03), { pal: 'ink', name: "天平" });
    const panL = part(beam, box(1.2, 0.5, 1.0, 0.05), { pal: 'blue', name: "十美元", pos: [-2.4, -0.35, 0] });
    const panR = part(beam, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', name: "苍鹭的生命", pos: [2.4, -0.4, 0] });
    panL.userData.home = panR.userData.home = null;
    let at = { k: 0, u: 0 }, tilt = 0;
    labels.push(live(() => from[at.k].clone().add(V(0, 2.2, 0)), () => `<b>${M.OPPOSE[at.k].name}</b>`, "vec blue"),
      live(() => from[at.k].clone().add(V(0, 1.6, 0)), () => M.OPPOSE[at.k].ex, 'mark'),
      mark("Sylvia", () => V(X, -0.5, 1.6), 'tick'),
      live(() => beam.localToWorld(V(-2.4, -1.0, 0.6)), () => `“${M.VALUES.hunter}”`, "vec blue"),
      live(() => beam.localToWorld(V(2.4, -1.1, 0.6)), () => M.VALUES.sylvia, "vec red"));
    ups.push(s => {
      at = M.turn(s, 'opponents', M.OPPOSE.length);
      const u = M.U(s, 'opponents'), A = from[at.k], B = syl.chest(T1);
      setArrow(push, A, T2.subVectors(B, A).multiplyScalar(0.72 * smooth(0.08, 0.4, at.u)), ends(at.u, 0.08));
      // the beam tips toward the heron when the conflict inside her is decided
      tilt = smooth(0.78, 0.88, u) * (1 - smooth(0.94, 1, u));
      beam.rotation.z = lerp(0.18, -0.22, tilt);
      panL.rotation.z = -beam.rotation.z; panR.rotation.z = -beam.rotation.z;
    });
  }

  // ---------- 1.C foils: Hamlet and Laertes share a cause and part on how they answer it ----------
  {
    const X = ST.foil;
    const st = asm('court2', root, { title: "Elsinore", sub: "两个儿子，两位亡父" });
    floor(st, 16, 6, X);
    const hm = asm('hamletF', root, { title: "Hamlet", sub: "“by the image of my cause I see / The portraiture of his”" });
    figure(hm, 'red', "Hamlet", [X - 3.4, 0, 0], 3.6);
    const la = asm('laertes', root, { title: "Laertes", sub: "衬托人物（foil）" });
    figure(la, 'blue', "Laertes", [X + 3.4, 0, 0], 3.6);
    const mr = asm('mirror', root, { title: "对比", sub: "起因相同，回应相反" });
    slab(mr, 0.12, 4.2, 3.2, [X, 2.1, 0], { pal: 'base', tone: 'lo', name: "对比", opacity: 0.35 });
    const sh = asm('sharedc', root, { title: "他们的共同点", sub: "相同的处境" });
    const shared = M.SHARED.flatMap((_, i) => [-1, 1].map(sd => { const m = block(sh, 'dark', `Shared: ${M.SHARED[i]}`); return { m, i, sd }; }));
    const br = asm('bars', root, { title: "各自如何回应", sub: "行动与反思" });
    const bars = [['hamlet', 'red', -1], ['laertes', 'blue', 1]].flatMap(([who, pal, sd]) => [0, 1].map(j => ({ m: block(br, pal, `${who === 'hamlet' ? "Hamlet" : "Laertes"}: ${j ? 'reflection' : "行动的迅速"}`), sd, j, h: (who === 'laertes') === (j === 0) ? 2.8 : 0.6 })));
    let p = M.foilU(0);
    labels.push(...M.SHARED.map((t, i) => live(() => p.shared > 0.3 + i * 0.3 && p.out < 0.5 ? V(X, 5.0 - i * 0.55, 0) : null, () => t, 'mark')),
      live(() => p.split > 0.5 && p.out < 0.5 ? V(X + 3.4, 6.2, 0) : null, () => M.FOILS.laertes.words, "vec blue"),
      live(() => p.split > 0.5 && p.out < 0.5 ? V(X - 3.4, 6.2, 0) : null, () => M.FOILS.hamlet.words, "vec red"),
      ...[-1, 1].flatMap(sd => ['act', 'think'].map((n, j) => live(() => p.split > 0.5 && p.out < 0.5 ? V(X + sd * (5.0 + j * 0.9), -0.45, 1.4) : null, () => n, 'tick'))),
      mark("Hamlet", () => V(X - 3.4, -0.5, 1.9), 'tick'), mark("Laertes", () => V(X + 3.4, -0.5, 1.9), 'tick'));
    ups.push(s => {
      p = M.foilU(M.U(s, 'foil'));
      const o = 1 - p.out;
      shared.forEach(({ m, i, sd }) => { const g = smooth(i * 0.4, 0.6 + i * 0.4, p.shared) * o, x = X + sd * (1.6), y = 0.3 + i * 0.55 + 3 * (1 - g); m.visible = g > 0.01; place(m, x - 0.4, x + 0.4, y, y + 0.4, -0.4, 0.4); });
      bars.forEach(({ m, sd, j, h }) => { const g = p.split * o, x = X + sd * (5.0 + j * 0.9); m.visible = g > 0.01; place(m, x - 0.3, x + 0.3, 0, 0.02 + h * g, 0.8, 1.4); });
    });
  }

  // ---------- 1.E “Eveline”: her thoughts go to the ship; her hands keep the railing ----------
  {
    const X = ST.torn;
    const qy = asm('quay', root, { title: "North Wall 的码头", sub: "开往 Buenos Ayres 的船" });
    floor(qy, 17, 7, X);
    const rl = asm('railing', root, { title: "铁栏杆", sub: "“She gripped with both hands at the iron railing”" });
    for (let i = 0; i < 6; i++) part(rl, cyl(0.05, 1.5, 10), { pal: 'ink', name: "铁栏杆", pos: [X - 5 + i * 1.0, 0.75, 1.0] });
    const top = rod(rl, { r: 0.06, pal: 'ink', name: "铁栏杆" }); setRod(top, V(X - 5.2, 1.5, 1.0), V(X + 0.2, 1.5, 1.0));
    const sh = asm('ship', root, { title: "船", sub: "“lying in beside the quay wall, with illumined portholes”" });
    const ship = new THREE.Group(); sh.add(ship);
    part(ship, box(7, 1.4, 2.2, 0.2), { pal: 'dark', name: "船", pos: [0, 0.7, 0] });
    part(ship, box(3.2, 1.2, 1.6, 0.08), { pal: 'paper', name: "船", pos: [-0.4, 2.0, 0] });
    for (let i = 0; i < 5; i++) part(ship, new THREE.SphereGeometry(0.14, 12, 8), { pal: 'paper', name: "舷窗", pos: [-2.4 + i * 1.2, 0.85, 1.12] });
    const ev = asm('eveline', root, { title: "Eveline", sub: "她的行动" });
    const eve = figure(ev, 'red', "Eveline", [X - 2.4, 0, 0.3], 3.4);
    const fk = asm('frank', root, { title: "Frank", sub: "“Come!”" });
    const frank = figure(fk, 'blue', "Frank", [X - 0.6, 0, -0.4], 3.4);
    const th = asm('thoughts', root, { title: "她心里的想法", sub: "她对自己说的话" });
    const toks = M.THOUGHTS.map(t => { const m = dot(th, { r: 0.2, pal: 'blue', name: `想法：${t}` }); m.userData.home = null; return m; });
    let p = M.tornU(0);
    const tAt = (i, out) => { const g = smooth(i * 0.25, i * 0.25 + 0.5, p.think) * (1 - p.grip); return arcAt(eve.head(T3).add(V(0, 0.3, 0)), V(X + 1.0 + i * 2.4, 3.2 + i * 0.9, -2.2), 1.0, 0.4, g, out); };
    labels.push(...M.THOUGHTS.map((t, i) => live(() => p.think > i * 0.25 + 0.3 && p.grip < 0.5 && p.out < 0.5 ? toks[i].position.clone().add(V(0, 0.55, 0)) : null, () => t, "vec blue")),
      live(() => p.grip > 0.5 && p.out < 0.5 ? V(X - 2.6, 4.6, 0.6) : null, () => "“She gripped with both hands at the iron railing”", "vec red"),
      live(() => p.come > 0.5 && p.out < 0.5 ? frank.head(V()).add(V(0, 1.0, 0)) : null, () => '“Come!”', 'mark'),
      mark("Eveline", () => V(X - 2.4, -0.5, 1.8), 'tick'));
    ups.push(s => {
      p = M.tornU(M.U(s, 'torn'));
      const o = 1 - p.out;
      eve.position.x = X - 2.4 + 0.9 * p.lean * (1 - p.grip); eve.fade(1);
      toks.forEach((m, i) => { tAt(i, m.position); m.visible = p.think > i * 0.25 + 0.02 && p.grip < 0.99 && o > 0.02; });
      const u = M.U(s, 'torn');
      frank.position.set(lerp(X - 0.6, X + 2.4, p.sail), 0, lerp(-0.4, -1.8, p.sail)); frank.fade(smooth(0, 0.04, u) * (1 - smooth(0.8, 0.9, u)) + 0.001);
      // the boat sails off; at the loop's end it glides back to the quay
      ship.position.set(X + 4.6 + 7 * p.sail * (1 - p.out), 0, -2.6);
    });
  }

  // ---------- 1.D and 1.E “Miss Brill”: inside the company, put out of it, and home to the fur box ----------
  {
    const X = ST.ring, N = M.RING_N, CX = X - 2, R = 4.2, me = Math.PI / 2;
    const jd = asm('jardins', root, { title: "Jardins Publiques", sub: "星期日下午，乐队在演奏" });
    floor(jd, 22, 11, X + 1);
    part(jd, cyl(1.5, 0.8, 32), { pal: 'paper', name: "乐队演奏亭", pos: [CX, 0.4, -0.4] });
    part(jd, new THREE.ConeGeometry(1.8, 1.0, 32), { pal: 'paper', name: "乐队演奏亭", pos: [CX, 2.6, -0.4] });
    for (let i = 0; i < 4; i++) part(jd, cyl(0.06, 1.4, 8), { pal: 'dark', name: "乐队演奏亭", pos: [CX + 1.2 * Math.cos(i * TAU / 4 + 0.8), 1.5, -0.4 + 1.2 * Math.sin(i * TAU / 4 + 0.8)] });
    slab(jd, 2.6, 0.4, 0.8, [CX, 0.2, -0.4 + R * 0.62 + 0.2], { pal: 'base', name: "她的长椅" });
    const co = asm('company', root, { title: "公司", sub: "她以为自己属于的群体" });
    const crowd = pawns(co, N, { pal: 'blue', name: "星期日的人群", o: [CX, 0, 0], r: 7 });
    const ang = Array.from({ length: N }, (_, i) => me + TAU * (i + 1) / (N + 1));
    const bm = asm('brill', root, { title: "Miss Brill", sub: "她以为自己有 “a part”" });
    const brill = figure(bm, 'red', "Miss Brill", [CX, 0, 0], 3);
    const cp = asm('couple', root, { title: "男孩和女孩", sub: "“The hero and heroine, of course”" });
    const boy = figure(cp, 'blue', "男孩", [CX + 1.2, 0, 2.6], 3), girl = figure(cp, 'blue', "女孩", [CX + 1.9, 0, 2.6], 3);
    const wd = asm('remark', root, { title: "那句话", sub: "“Why doesn’t she keep her silly old mug at home?”" });
    const word = dot(wd, { r: 0.22, pal: 'blue', name: "那句话" }); word.userData.home = null;
    const rx = X + 7.4;
    const hm = asm('room2', root, { title: "她的房间", sub: "“the little dark room—her room like a cupboard”" });
    slab(hm, 3.2, 3.2, 0.2, [rx, 1.6, -1.6], { pal: 'paper', tone: 'lo', name: "她的房间" });
    slab(hm, 0.2, 3.2, 3.0, [rx - 1.5, 1.6, -0.2], { pal: 'paper', tone: 'lo', name: "她的房间" });
    slab(hm, 0.2, 3.2, 3.0, [rx + 1.5, 1.6, -0.2], { pal: 'paper', tone: 'lo', name: "她的房间" });
    slab(hm, 3.2, 0.2, 3.0, [rx, 3.2, -0.2], { pal: 'paper', tone: 'lo', name: "她的房间" });
    slab(hm, 2.2, 0.5, 1.2, [rx + 0.2, 0.25, -0.6], { pal: 'red', name: "床和红色的鸭绒被" });
    const fb = asm('furbox', root, { title: "盒子", sub: "“she thought she heard something crying”" });
    slab(fb, 0.9, 0.36, 0.6, [rx + 0.5, 0.68, -0.6], { pal: 'paper', name: "装毛皮的盒子" });
    const lid = part(fb, box(0.94, 0.08, 0.64, 0.02), { pal: 'paper', name: "盖子" }); lid.userData.home = null;
    let u = 0, p = M.ringU(0);
    const slot = (a, r = R) => [CX + r * Math.cos(a), -0.4 + r * 0.62 * Math.sin(a)];
    labels.push(live(() => V(X - 7.6, 6.6, -1), () => M.ringStep(u).step, 'board'),
      live(() => p.sing > 0.5 ? V(CX, 4.2, -0.4) : null, () => "同一群人，“all on the stage”", "vec blue"),
      live(() => p.words > 0.5 && p.leave < 0.3 ? V(CX + 1.6, 3.4, 2.6) : null, () => "“who wants her?”", "vec blue"),
      live(() => p.lid > 0.5 && p.out < 0.5 ? V(rx + 0.5, 2.0, 0.6) : null, () => "“something crying”", "vec red"),
      mark("Miss Brill", () => brill.position.clone().add(V(0, -0.5, 1.2)), 'tick'));
    ups.push(s => {
      u = M.U(s, 'ring'); p = M.ringU(u);
      const o = 1 - p.out, gap = 1 - p.leave;
      // the ring closes the gap she leaves
      crowd.begin();
      ang.forEach((a, i) => { const a2 = me + TAU * (i + 0.5) / N, aa = lerp(a2, a, gap); const [x, z] = slot(aa); crowd.put(x, 0.2 * p.sing * Math.max(Math.sin(TAU * 4 * u + i * 0.0), 0), z, 2.0); });
      crowd.end();
      // her path: into her place on the bench, out of the ring, across to her room
      const [bx, bz] = slot(me), inR = p.join;
      let x = lerp(CX + 3.2, bx, inR), z = lerp(bz + 2.4, bz, inR);
      if (p.leave > 0) { x = lerp(bx, bx + 4.8, p.leave); z = lerp(bz, bz + 1.4, p.leave); }
      if (p.home > 0) { x = lerp(bx + 4.8, rx - 0.6, p.home); z = lerp(bz + 1.4, -0.4, p.home); }
      brill.position.set(x, 0, z); brill.fade(Math.max(o, 0.02));
      boy.fade(p.couple * (1 - p.leave) + 0.001); girl.fade(p.couple * (1 - p.leave) + 0.001);
      boy.position.set(bx + 1.0, 0, bz); girl.position.set(bx + 1.7, 0, bz);
      word.visible = p.words > 0.02 && p.words < 0.98; arcAt(boy.head(T1), brill.head(T2), 0.6, 0.4, p.words, word.position);
      const l = p.lid * o; lid.position.set(rx + 0.5, 0.9 + 0.5 * (1 - l), -0.6 - 0.3 * (1 - l)); lid.rotation.x = -1.2 * (1 - l);
    });
  }

  // ---------- 1.E from character to claim: the details become evidence, commentary and a thesis ----------
  {
    const X = ST.claim, L = M.BRILL_LINES;
    const ps = asm('passage2', root, { title: "选文", sub: "“Miss Brill”，最后一段" });
    floor(ps, 17, 6, X);
    const lf = leaf(ps, L.map(l => l.length), { pos: [X - 5, 0, -0.6], width: 5, gap: 0.4, name: "选文", lineName: i => `“${L[i]}”` });
    M.CLAIM_MARKS.forEach(i => lf.mark(i, 'red'));
    const es = asm('essay', root, { title: "证据与评述", sub: `${M.EXAM.points} 分中的 ${M.RUBRIC[1].pts} 分` });
    const evb = M.CLAIM_EV.map((w, i) => block(es, 'blue', `证据：“${w}”`));
    const tk = dot(es, { r: 0.2, pal: 'red', name: "一个细节" }); tk.userData.home = null;
    const ts = asm('thesis', root, { title: "论点", sub: `站得住脚的论断：${M.RUBRIC[0].pts} 分` });
    const thesis = block(ts, 'red', "论点");
    const so = asm('soph', root, { title: "深度见解（Sophistication）", sub: `${M.RUBRIC[2].pts} 分：复杂性` });
    const cap = block(so, 'dark', "深度见解（Sophistication）");
    let p = M.claimU(0);
    const bx = i => X + 1.4 + i * 1.5;
    // the rubric's rows, beside the layer each one builds
    labels.push(live(() => p.ev[3] > 0.5 && p.out < 0.5 ? V(X + 3.6, -0.8, 1.2) : null, () => `证据与评述 · ${M.RUBRIC[1].pts} 分`, "vec blue"),
      live(() => p.thesis > 0.5 && p.out < 0.5 ? V(X + 3.6, 2.8, 0.4) : null, () => `论点 · ${M.RUBRIC[0].pts} 分`, "vec red"),
      live(() => p.cap > 0.5 && p.out < 0.5 ? V(X + 3.6, 3.5, 0.4) : null, () => `深度见解 · ${M.RUBRIC[2].pts} 分`, 'mark'));
    ups.push(s => {
      p = M.claimU(M.U(s, 'claim'));
      const o = 1 - p.out;
      evb.forEach((m, i) => { const g = p.ev[i] * o; m.visible = g > 0.01; place(m, bx(i) - 0.6, bx(i) + 0.6, 0, 0.02 + 1.2 * g, -0.5, 0.5); });
      const k = p.ev.findIndex(v => v < 0.999), cur = k < 0 ? 3 : k;
      tk.visible = k >= 0 && p.ev[cur] > 0.01 && o > 0.02;
      if (tk.visible) arcAt(lf.at(M.CLAIM_MARKS[cur]), V(bx(cur), 1.4, 0), 1.4, 1, p.ev[cur], tk.position);
      const th = p.thesis * o; thesis.visible = th > 0.01; place(thesis, X + 0.6, X + 0.6 + 6.0 * th, 1.3, 1.9, -0.6, 0.6);
      const c = p.cap * o; cap.visible = c > 0.01; place(cap, X + 0.6, X + 0.6 + 6.0 * c, 1.95, 2.15, -0.5, 0.5);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
