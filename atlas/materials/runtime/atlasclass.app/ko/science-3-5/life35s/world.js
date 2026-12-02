// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// butterfly's life cycle in a ring, a cat family, two bean plants, a school of fish and its hunter, moths on a tree,
// and a cliff of rock with sea shells in it.
// Colour code: red for what the page is about (the stage being lived, the lines of inheritance, the watered plant, the
// school, the dark moths that survive, the fossil shells); blue for the second thing (water, the light moths, the sea).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, mover, ends, ground, ball, ring, tube, slab, seeded, ghost, bar, setBar } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
// an HTML label whose text can change (text: () => html)
const lab = (html, at, cls, text) => ({ cls, html, at, text });

export const ST = { cycle: 0, traits: 30, plants: 60, school: 90, moths: 120, fossils: 150 };

// a cat: body, head, two ears and a tail, standing on y = 0 of its group; s: size
function cat(parent, { pal = 'paper', s = 1, name = "고양이" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, ball, { pal, tone: 'mid', pos: [0, 0.55 * s, 0], name }).scale.set(0.7 * s, 0.42 * s, 0.4 * s);
  part(g, ball, { pal, tone: 'mid', pos: [0.62 * s, 0.95 * s, 0], name }).scale.setScalar(0.3 * s);
  for (const z of [-0.14, 0.14]) part(g, new THREE.ConeGeometry(0.1 * s, 0.24 * s, 12), { pal, tone: 'mid', pos: [0.66 * s, 1.27 * s, z * s], name });
  part(g, cyl(0.05 * s, 0.8 * s, 8), { pal, tone: 'mid', pos: [-0.8 * s, 0.85 * s, 0], rot: [0, 0, 0.5], name });
  for (const x of [-0.35, 0.35]) for (const z of [-0.18, 0.18]) part(g, cyl(0.07 * s, 0.4 * s, 8), { pal, tone: 'mid', pos: [x * s, 0.2 * s, z * s], name });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 2.1: a butterfly's life cycle, four stages round a ring ----------
  {
    const x0 = ST.cycle, R = 4;
    const at = i => { const a = Math.PI / 2 - i * Math.PI / 2; return V(x0 + R * Math.cos(a), R * Math.sin(a), 0); };
    const rg = asm('ring1', root, { title: "한살이", sub: "알, 애벌레, 번데기, 어른벌레, 그리고 다시 처음으로" });
    ring(rg, V(x0, 0, 0), R, { tilt: 90, pal: 'dark', tone: 'lo', name: "한살이" });
    const st = [];
    // egg on a leaf
    { const g = asm('egg1', root, { title: "난자", sub: "애벌레가 먹을 수 있는 잎에 어른이 낳아요" }); const p = at(0);
      part(g, box(1.4, 0.06, 0.9, 0.03), { pal: 'base', tone: 'lo', pos: [p.x, p.y - 0.25, 0], rot: [0.4, 0, 0], name: "잎" });
      st.push(part(g, ball, { pal: 'paper', tone: 'hi', pos: [p.x, p.y - 0.05, 0.1], name: "난자" })); st[0].scale.set(0.16, 0.22, 0.16); }
    // caterpillar: a chain of balls
    { const g = asm('larva1', root, { title: "애벌레(유충)", sub: "먹고 자라며, 커질 때 허물을 벗어요" }); const p = at(1), seg = new THREE.Group(); seg.position.copy(p); g.add(seg);
      for (let i = 0; i < 7; i++) part(seg, ball, { pal: 'paper', tone: 'mid', pos: [-0.9 + 0.3 * i, 0.08 * Math.sin(i * 1.3), 0], name: "애벌레" }).scale.setScalar(i === 6 ? 0.22 : 0.18);
      st.push(seg); }
    // chrysalis hanging from a twig
    { const g = asm('pupa1', root, { title: "번데기(용)", sub: "안에서 애벌레의 몸이 나비로 다시 만들어져요" }); const p = at(2);
      part(g, cyl(0.04, 1.6, 8), { pal: 'dark', tone: 'mid', pos: [p.x, p.y + 0.9, 0], rot: [0, 0, Math.PI / 2], name: "잔가지" });
      const m = part(g, ball, { pal: 'paper', tone: 'mid', pos: [p.x, p.y + 0.15, 0], name: "번데기" }); m.scale.set(0.3, 0.6, 0.3); st.push(m); }
    // adult butterfly: a body and four wings that flap
    const wings = [];
    { const g = asm('adult1', root, { title: "어른 나비", sub: "날아다니고, 짝을 찾고, 알을 낳아요. 한살이가 다시 시작돼요" }); const p = at(3), bf = new THREE.Group(); bf.position.copy(p); g.add(bf);
      part(bf, cyl(0.07, 1.0, 10), { pal: 'ink', tone: 'mid', name: "차체" });
      for (const sd of [-1, 1]) { const w = new THREE.Group(); bf.add(w); wings.push([w, sd]);
        part(w, slab([[0, 0], [0.9, 0.6], [1.1, 0.1], [0.5, -0.1]], 0.03).rotateX(Math.PI / 2).scale(sd, 1, 1), { pal: 'paper', tone: 'mid', name: "날개" });
        part(w, slab([[0, 0], [0.7, -0.15], [0.6, -0.6], [0.15, -0.45]], 0.03).rotateX(Math.PI / 2).scale(sd, 1, 1), { pal: 'paper', tone: 'mid', name: "날개" }); }
      bf.rotation.x = Math.PI / 2; st.push(bf); }
    // the marker: a red ball going round, one stage per quarter
    const lg = asm('now1', root, { title: "지금 있는 곳", sub: "지금 지내는 단계, 한살이를 따라 돌아요" });
    const dot = mover(lg, ball, { pal: 'red', tone: 'hi', name: "현재" });
    const base = st.map(m => m.scale.clone());
    ups.push(c => {
      const a = Math.PI / 2 - 2 * Math.PI * (M.U(c) - 1 / 8);   // centred on each stage while it is lived
      dot.position.set(x0 + R * Math.cos(a), R * Math.sin(a), 0.2); dot.scale.setScalar(0.18);
      const k = M.stageAt(c);
      st.forEach((m, i) => m.scale.copy(base[i]).multiplyScalar(i === k ? 1.35 : 1));
      const flap = 0.7 * Math.sin(2 * Math.PI * c / 0.5);   // 0.5 s divides the run
      for (const [w, sd] of wings) w.rotation.y = sd * flap;
    });
    M.BUTTERFLY.forEach((n, i) => { const p = at(i), out = p.clone().sub(V(x0, 0, 0)).multiplyScalar(0.45); labels.push(mark(n, () => p.clone().add(out), 'mark')); });
  }

  // ---------- 2.2 traits from parents: two cats and a litter of kittens, each like one parent or the other ----------
  {
    const x0 = ST.traits;
    const fl = asm('floor2', root, { title: "바닥", sub: "고양이 가족이 앉아 있는 곳" });
    ground(fl, x0, 14, 5);
    const pa = asm('parents2', root, { title: "부모", sub: "회색 엄마와 흰색 아빠" });
    const mom = cat(pa, { pal: 'dark', s: 1.3, name: "엄마 고양이" }); mom.position.set(x0 - 2.4, 0, -1.2);
    const dad = cat(pa, { pal: 'paper', s: 1.3, name: "아빠 고양이" }); dad.position.set(x0 + 2.4, 0, -1.2); dad.rotation.y = Math.PI;
    const kg = asm('kittens2', root, { title: "새끼 고양이", sub: "양쪽 부모에게서 특징을 받아서, 닮았지만 똑같지는 않아요" });
    const kits = M.KIT_FUR.map((pal, i) => { const k = cat(kg, { pal, s: 0.6 + 0.06 * (i % 3), name: pal === 'dark' ? "회색 새끼 고양이" : "흰색 새끼 고양이" }); k.position.set(x0 - 3 + 2 * i, 0, 1.5); k.children.forEach(m => { m.userData.home = null; }); return k; });
    const lin = asm('lines2', root, { title: "유전되는 특징", sub: "부모에게서 새끼에게 전해져요" });
    const lines = kits.map((k, i) => tube(lin, [V(x0 + (M.KIT_FUR[i] === 'dark' ? -2.4 : 2.4), 1.9, -1.2), V(x0 - 3 + 2 * i, 2.5, 0.3), V(x0 - 3 + 2 * i, 1.3, 1.5)], { r: 0.035, pal: 'red', tone: 'hi', name: "부모에게서 물려받음" }));
    ups.push(c => { const n = M.kitShown(c); kits.forEach((k, i) => k.scale.setScalar(i < n ? 1 : 0.001)); lines.forEach((l, i) => { l.visible = i < n; }); });
    labels.push(mark('mother', () => V(x0 - 2.6, 2.4, -1.2), 'mark'), mark('father', () => V(x0 + 2.6, 2.4, -1.2), 'mark'),
      mark('kittens', () => V(x0, -0.4, 2.6), 'tick'));
  }

  // ---------- 2.3 the environment: two bean plants from one packet, one watered and one dry ----------
  {
    const x0 = ST.plants, H = 7 / M.WET_CM;   // figure units per cm: the watered plant's 30 cm is 7 units tall
    const tb = asm('table3', root, { title: "창가", sub: "둘 다 같은 빛과 같은 흙" });
    ground(tb, x0, 12, 4, { name: "창가" });
    const plant = (dx, key, title, sub, pal, cm) => {
      const g = asm(key, root, { title, sub });
      part(g, cyl(0.9, 1.2, 24, 0.7), { pal: 'base', tone: 'mid', pos: [x0 + dx, 0.6, 0], name: "냄비" });
      const stem = mover(g, cyl(0.07, 1, 10), { pal, tone: 'hi', name: "줄기" });
      const leaves = [0, 1, 2, 3].map(i => mover(g, ball, { pal, tone: 'mid', name: "잎" }));
      return h => { const top = 1.2 + h; stem.scale.y = Math.max(h, 0.001); stem.position.set(x0 + dx, 1.2 + h / 2, 0);
        leaves.forEach((L, i) => { const y = 1.2 + h * (0.4 + 0.18 * i), s = Math.min(1, h / 2) * (cm === M.WET_CM ? 0.5 : 0.3); L.position.set(x0 + dx + (i % 2 ? 0.45 : -0.45) * (s / 0.5 + 0.2), Math.min(y, top), 0); L.scale.set(s, s * 0.35, s * 0.6); }); };
    };
    const wet = plant(-2.6, 'wet3', "매일 물을 줬어요", `${M.WEEKS}주 뒤 키 ${M.WET_CM} cm(지어낸 값)`, 'red', M.WET_CM);
    const dry = plant(2.6, 'dry3', "물을 거의 안 줬어요", `${M.WEEKS}주 뒤 키 ${M.DRY_CM} cm(지어낸 값)`, 'paper', M.DRY_CM);
    const wg = asm('water3', root, { title: "물", sub: "달랐던 단 한 가지" });
    const drops = [0, 1, 2, 3, 4].map(i => mover(wg, ball, { pal: 'blue', tone: 'hi', name: "물방울" }));
    ups.push(c => { const g = M.grow(c); wet(g * M.WET_CM * H); dry(g * M.DRY_CM * H);
      drops.forEach((d, i) => { const t = M.frac(c / 1 + i / 5); d.position.set(x0 - 2.6 + 0.3 * (i - 2), 9.2 - 7.8 * t, 0.3); d.scale.set(0.09, 0.14, 0.09); d.visible = t < 0.95; }); });
    labels.push(mark('watered', () => V(x0 - 2.6, -0.5, 1.6), 'mark'), mark('dry', () => V(x0 + 2.6, -0.5, 1.6), 'mark'),
      lab('', () => V(x0 - 4.2, 1.2 + M.grow(now) * M.WET_CM * H, 0), 'tick', () => `${Math.round(M.grow(now) * M.WET_CM)} cm`),
      lab('', () => V(x0 + 4.0, 1.2 + M.grow(now) * M.DRY_CM * H, 0), 'tick', () => `${Math.round(M.grow(now) * M.DRY_CM)} cm`));
  }

  // ---------- 2.4 a school of fish turning together, and a hunter that gives up ----------
  {
    const x0 = ST.school, rand = seeded(11);
    const wt = asm('sea4', root, { title: "탁 트인 물", sub: "무리 속 말고는 숨을 곳이 없어요" });
    part(wt, box(16, 0.1, 8, 0.02), { pal: 'blue', tone: 'faint', pos: [x0, -1.2, 0], name: "해저", mat: ghost('blue', 0.25) });
    const sg = asm('school4', root, { title: "The school", sub: `물고기 ${M.FISH}마리가 한 몸처럼 헤엄쳐요: 눈이 많고, 한 마리만 골라내기 어려워요` });
    const fishGeo = new THREE.SphereGeometry(1, 14, 10);
    const fish = [...Array(M.FISH)].map((_, i) => ({ r: 0.4 + 1.2 * rand(), y: (rand() - 0.5) * 1.6, ph: rand() * Math.PI * 2, m: mover(sg, fishGeo, { pal: 'red', tone: 'hi', name: "물고기" }) }));
    const hg = asm('hunter4', root, { title: "사냥꾼", sub: "혼자 있는 물고기 한 마리를 찾는 큰 물고기" });
    const hu = new THREE.Group(); hg.add(hu);
    part(hu, ball, { pal: 'ink', tone: 'mid', name: "사냥꾼" }).scale.set(1.3, 0.45, 0.4);
    part(hu, new THREE.ConeGeometry(0.4, 0.7, 4).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [-1.5, 0, 0], name: "꼬리날개" });
    hu.children.forEach(m => { m.userData.home = null; });
    const cx = x0 - 1;
    ups.push(c => {
      const a = 2 * Math.PI * M.SCHOOL_TURNS * M.U(c);
      fish.forEach(F => { const r = 2 + F.r * 0.6, b = a + F.ph * 0.25; F.m.position.set(cx + r * Math.cos(b), 0.8 + F.y, r * Math.sin(b) * 0.7); F.m.rotation.y = -b; F.m.scale.set(0.12, 0.12, 0.34); });
      const h = M.hunter(c); hu.position.set(x0 + 7.5 - 3.5 * h, 0.8, 0); hu.rotation.y = 0;
    });
    labels.push(mark("물고기 떼", () => V(cx, 3.4, 0), 'mark'), mark('hunter', () => V(x0 + 7.5 - 3.5 * M.hunter(now), 1.8, 0), 'mark'));
  }

  // ---------- 2.5 variation: dark and light moths on dark bark, and how many are left as the summer goes ----------
  {
    const x0 = ST.moths, rand = seeded(5);
    const tr = asm('tree5', root, { title: "짙은 색 나무껍질의 나무", sub: "나방이 낮에 쉬는 곳" });
    part(tr, cyl(1.3, 9, 32, 1.5), { pal: 'ink', tone: 'mid', pos: [x0 - 2, 4.5, 0], name: "나무 줄기" });
    ground(tr, x0, 14, 5);
    const wing = new THREE.CircleGeometry(0.45, 3);
    const mk = (key, title, sub, pal, n) => { const g = asm(key, root, { title, sub });
      return [...Array(n)].map(() => { const a = (rand() - 0.5) * 2.2, y = 1 + 7 * rand(), m = mover(g, wing, { pal, tone: pal === 'paper' ? 'hi' : 'lo', name: pal === 'paper' ? "연한 나방" : "검은 나방" });
        m.position.set(x0 - 2 + 1.42 * Math.sin(a), y, 1.42 * Math.cos(a)); m.rotation.y = a; m.rotation.z = Math.PI / 6; m.scale.set(1, 0.7, 1); return m; }); };
    const dark = mk('dark5', "검은 나방", "짙은 나무껍질 위에서는 새가 보기 어려워요", 'dark', M.MOTHS.dark);
    const light = mk('light5', "연한 나방", "짙은 나무껍질 위에서는 새가 쉽게 찾아내요", 'paper', M.MOTHS.light);
    const cg = asm('count5', root, { title: "남은 나방", sub: "여름이 지나면서 센 수(지어낸 값)" });
    const bD = bar(cg, x0 + 3.2, { pal: 'red', name: "남은 짙은색 나방" }), bL = bar(cg, x0 + 4.6, { pal: 'blue', name: "남은 옅은색 나방" });
    ups.push(c => { const nd = M.alive('dark', c), nl = M.alive('light', c);
      dark.forEach((m, i) => { m.visible = i < nd; }); light.forEach((m, i) => { m.visible = i < nl; });
      setBar(bD, 0.5 * nd); setBar(bL, 0.5 * nl); });
    labels.push(lab('', () => V(x0 + 3.2, 0.5 * M.alive('dark', now) + 0.5, 0.6), "vec red", () => `${M.alive('dark', now)} dark`),
      lab('', () => V(x0 + 4.6, 0.5 * M.alive('light', now) + 0.5, 0.6), "vec blue", () => `${M.alive('light', now)} light`));
  }

  // ---------- 2.6 fossils: sea shells in the rock of a dry hill, and the sea that once covered it ----------
  {
    const x0 = ST.fossils, W = 10, D = 3;
    const rk = asm('rock6', root, { title: "바위 층", sub: "가장 아래층이 아주 오래전에 가장 먼저 만들어졌어요" });
    const pals = ['dark', 'base', 'paper', 'base'], hs = [1.2, 1.0, 1.1, 0.9];
    let y = 0; hs.forEach((h, i) => { part(rk, box(W, h, D, 0.02), { pal: pals[i], tone: 'mid', pos: [x0, y + h / 2, 0], name: i === 1 ? "조개껍데기가 있는 층" : "바위 층" }); y += h; });
    const top = y;
    const sh = asm('shells6', root, { title: "조개껍데기 화석", sub: "돌이 된 바다 동물: 이 땅은 한때 바다 밑이었어요" });
    for (let i = 0; i < 5; i++) part(sh, new THREE.TorusGeometry(0.22, 0.09, 8, 16), { pal: 'red', tone: 'hi', pos: [x0 - 3.6 + 1.8 * i, 1.7, D / 2 + 0.02], name: "조개껍데기 화석" });
    const sg = asm('sea6', root, { title: "아주 오래전의 바다", sub: "조개껍데기 층이 만들어질 때 이곳을 덮고 있었어요" });
    const water = mover(sg, box(W + 0.4, 1, D + 0.4, 0.02), { pal: 'blue', tone: 'lo', name: "옛날 바다", mat: ghost('blue', 0.3) });
    const today = asm('land6', root, { title: "오늘", sub: "풀이 덮인 마른 땅" });
    for (let i = 0; i < 9; i++) part(today, cyl(0.03, 0.4, 6), { pal: 'dark', tone: 'mid', pos: [x0 - 4 + i, top + 0.2, 0.4 * ((i % 3) - 1)], name: "풀" });
    ups.push(c => { const s = M.sea(c), h = 0.001 + s * 3.4; water.scale.y = h; water.position.set(x0, 1.2 + h / 2, 0); water.visible = s > 0.01; });
    labels.push(mark("조개껍데기 화석", () => V(x0 + 5.8, 1.7, D / 2), 'mark'), mark("아주 오래전 바다", () => M.sea(now) > 0.5 ? V(x0, 5.2, 0) : null, "vec blue"),
      mark('oldest', () => V(x0 - 5.9, 0.6, D / 2), 'tick'), mark('youngest', () => V(x0 - 5.9, top - 0.4, D / 2), 'tick'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
