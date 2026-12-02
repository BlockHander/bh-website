// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// An argument is built, like a building, out of a text: a passage is a leaf whose bars are its real lines; the lines that
// carry the idea are marked and travel from it as tokens to what they support (a claim, a sentence, a pillar); claims and
// theses are paper solids; sentences are bars as long as the real ones. Colour code: red is the text's own words, the
// evidence (marked lines, quotation tokens, evidence blocks, the reading time); blue is the writer's reasoning, the
// commentary (mortar and arrows tying evidence to claims, the path between claims, transitions, the writing time, and
// the points a rubric awards). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { smooth, ends, lerp, mark, live, swarm, pawn, TOKEN, block, place, slab, fader, setFade, arcAt, leaf } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { arch: 0, claim: 30, defend: 60, para: 90, loop: 120, thesis: 150, path: 180, embed: 210, cohere: 240, clock: 286, prompt: 316, whole: 346, rubric: 376 };

const TAU = 2 * Math.PI, T1 = V(), T2 = V(), T3 = V();
const lens = lines => lines.map(l => l.length);
const q = t => `“${t}”`;
// a line's words, set beside the leaf (left-aligned just past its right edge, level with the line)
const beside = (L, i, x) => () => { const p = L.at(i); p.x = x; return p; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener and 7.C: an argument as architecture ----------
  // a thesis slab on three claim pillars, each standing on evidence blocks drawn from the passage; commentary (blue)
  // ties two pillars to their evidence; the third has none, and wobbles under the thesis
  {
    const X = ST.arch, PX = [X - 4.6, X, X + 4.6], Y0 = 0.9, Y1 = 4.7;
    const tx = asm('text', root, { title: "텍스트", sub: "모든 논증이 딛고 서는 바탕" });
    slab(tx, 16, 0.4, 5, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "텍스트" });
    const ps = asm('passage', root, { title: "지문", sub: "Dickinson, “Because I could not stop for Death”" });
    const L = leaf(ps, lens(M.CHARIOT), { pos: [X - 12.2, 0, -0.6], width: 4, gap: 0.27, name: "시", lineName: i => M.CHARIOT[i] || "연 구분" });
    M.CHARIOT_EV.forEach(i => L.mark(i, 'red'));
    const ev = asm('evidence', root, { title: "근거", sub: "텍스트에서 인용한 세부 사항" });
    const blocks = PX.map((x, j) => [-1.1, 0, 1.1].slice(0, j === 2 ? 2 : 3).map(d => ({ m: block(ev, 'red', "근거: 인용한 세부 사항"), x: x + (j === 2 ? d + 0.55 : d) })));
    const toks = swarm(ev, TOKEN, 8, { pal: 'red', tone: 'hi', name: "세부 내용", o: [X, 2, 0], r: 12 });
    const cl = asm('claims', root, { title: "주장", sub: "각각 변호가 필요한 진술" });
    const pil = PX.slice(0, 2).map(x => { const m = part(cl, cyl(0.62, 1, 28), { name: "주장 하나", pos: [x, 0, 0] }); m.userData.home = null; return m; });
    const bare = asm('bare', root, { title: "해설 없는 주장", sub: "아래에 근거는 있지만 그것을 잇는 것은 없음" });
    const pivot = new THREE.Group(); pivot.position.set(PX[2], Y0, 0); bare.add(pivot);
    const p3 = part(pivot, cyl(0.62, 1, 28), { name: "해설 없는 주장" }); p3.userData.home = null;
    const cm = asm('commentary', root, { title: "해설", sub: "각 세부 사항이 주장을 어떻게 뒷받침하는지 설명함" });
    const mortar = PX.slice(0, 2).map(x => { const m = part(cm, box(3.5, 0.16, 1.4, 0.03), { name: "해설", mat: fader('blue') }); m.position.set(x, Y0 + 0.08, 0); m.userData.home = null; return m; });
    const ties = PX.slice(0, 2).flatMap(x => [-1.1, 1.1].map(d => ({ a: arrow(cm, 'blue', { r: 0.05, head: 0.32, headR: 0.15, name: "해설: 이 세부 사항이 주장을 어떻게 뒷받침하는가" }), x, d })));
    const th = asm('thesis', root, { title: "Thesis", sub: "글 전체가 변호하는 해석" });
    const top = part(th, box(13.6, 0.7, 2.8, 0.05), { name: "Thesis" }); top.userData.home = null;
    let p = M.archU(0);
    labels.push(mark("텍스트", () => V(X + 6.4, -0.75, 2.6), 'tick'),
      live(() => p.slab > 0.5 ? V(X - 6.4, top.position.y + 1.1, 0) : null, () => 'thesis', 'board'),
      live(() => p.pillars > 0.5 ? V(PX[0] - 0.9, 3.2, 0.6) : null, () => 'claim', 'tick'),
      live(() => p.ev > 0.6 ? V(PX[0], -0.9, 2.6) : null, () => 'evidence', "vec red"),
      live(() => p.mortar > 0.5 ? V(PX[0] - 2.3, 2.6, 0.8) : null, () => 'commentary', "vec blue"),
      live(() => p.pillars > 0.5 ? V(PX[2] + 2.6, 3.0, 0.6) : null, () => "해설 없음", 'mark'));
    ups.push(s => {
      const u = M.U(s, 'arch'), c = M.clk(s, 'arch'); p = M.archU(u);
      const o = 1 - p.out, all = blocks.flat();
      toks.begin();
      all.forEach((b, k) => {
        const g = smooth(k / all.length * 0.8, k / all.length * 0.8 + 0.2, p.ev);
        if (g > 0.01 && g < 0.99) { arcAt(L.at(M.CHARIOT_EV[k % M.CHARIOT_EV.length]), V(b.x, 1.2, 0.4), 2.2, 1.2, g, T1); toks.put(T1.x, T1.y, T1.z, 1); }
        const h = 0.9 * smooth(0.8, 1, g) * o; b.m.visible = h > 0.01;
        place(b.m, b.x - 0.5, b.x + 0.5, 0, Math.max(h, 0.001), -0.6, 0.6);
      });
      toks.end();
      const hp = (Y1 - Y0) * p.pillars * o;
      pil.forEach(m => { m.visible = hp > 0.01; m.scale.set(1, Math.max(hp, 0.001), 1); m.position.y = Y0 + hp / 2; });
      p3.visible = hp > 0.01; p3.scale.set(1, Math.max(hp, 0.001), 1); p3.position.y = hp / 2;
      // the bare pillar rocks on its evidence; the thesis tips with it
      const w = 0.12 * Math.sin(TAU * M.WOBBLE * c / M.RUN.arch) * smooth(0.42, 0.5, u) * o;
      pivot.rotation.z = w;
      mortar.forEach(m => setFade(m, p.mortar * o));
      ties.forEach(({ a, x, d }) => setArrow(a, V(x + d, Y0 + 0.1, 0.75), V(-d * 0.5, 1.5 * p.mortar, 0), p.mortar * o));
      top.visible = p.slab > 0.01 && o > 0.02;
      top.position.set(X, lerp(9, Y1 + 0.35, p.slab), 0);
      top.rotation.z = -0.25 * w * smooth(0.6, 0.72, u);
    });
  }

  // ---------- 7.A summary against claim: the poem retold, and the poem argued about ----------
  {
    const X = ST.claim;
    const pm = asm('poem', root, { title: "시", sub: "Dickinson, “Because I could not stop for Death” (1890)" });
    const L = leaf(pm, lens(M.CHARIOT), { pos: [X - 7, 0, 0], width: 4.4, gap: 0.3, name: "시", lineName: i => M.CHARIOT[i] || "연 구분" });
    M.CHARIOT_EV.forEach(i => L.mark(i, 'red'));
    const sm = asm('summary', root, { title: "요약", sub: "줄마다 일어나는 일을 다시 이야기함" });
    slab(sm, 6.4, 2.6, 0.2, [X + 3.6, 6.0, 0], { pal: 'paper', tone: 'lo', name: "요약" });
    const sbars = [0, 1, 2, 3].map(() => block(sm, 'dark', "다시 이야기한 행"));
    const gtok = swarm(sm, TOKEN, 6, { pal: 'dark', tone: 'mid', name: "다시 이야기한 행", o: [X, 4, 0] });
    const cc = asm('claimc', root, { title: "주장 하나", sub: "세부 사항이 무엇을 뜻하는지 말하며, 변호가 필요함" });
    const cb = part(cc, box(1, 1, 1, 0.04), { name: "주장" }); cb.userData.home = null;
    const rtok = swarm(cc, TOKEN, 8, { pal: 'red', tone: 'hi', name: "근거", o: [X, 2, 0] });
    let u = 0;
    labels.push(mark("요약: 무슨 일이 일어나는가", () => V(X + 0.4, 7.7, 0), 'board'), mark("죽음이 그녀를 학교, 들판, 무덤 곁으로 데려감", () => V(X + 3.6, 4.35, 0.2), 'mark'),
      live(() => u > 0.45 ? V(X + 0.4, 3.6, 0) : null, () => "주장: 그것이 무엇을 뜻하는가", 'board'),
      live(() => u > 0.8 ? V(X + 3.6, 0.85, 0.6) : null, () => "죽음의 정중함이 죽음을 무섭게 만든다", 'mark'),
      ...[1, 16].map(i => mark(q(M.CHARIOT[i].replace(/[,;.]$/, '')), beside(L, i, X - 4.0), 'board')));
    ups.push(s => {
      u = M.U(s, 'claim');
      const o = 1 - smooth(0.94, 1, u), a = smooth(0.04, 0.4, u), b = smooth(0.46, 0.82, u);
      // the summary copies every stanza in order, one bar each
      sbars.forEach((m, i) => { const g = smooth(i / 4, (i + 1) / 4, a) * o, y = 6.9 - i * 0.55; m.visible = g > 0.01; place(m, X + 1.0, X + 1.0 + 5.0 * g * (0.75 + 0.25 * (i % 2)), y - 0.12, y + 0.12, 0.1, 0.2); });
      gtok.begin();
      for (let i = 0; i < 4; i++) { const g = smooth(i / 4, (i + 1) / 4, a); if (g > 0.02 && g < 0.98) { arcAt(L.at(i * 6 + 1), V(X + 1.0, 6.9 - i * 0.55, 0.3), 1.0, 0.6, g, T1); gtok.put(T1.x, T1.y, T1.z, 0.8); } }
      gtok.end();
      // the claim gathers only the marked details, and grows as they arrive
      rtok.begin();
      M.CHARIOT_EV.forEach((i, k) => { const g = smooth(k * 0.12, k * 0.12 + 0.5, b); if (g > 0.02 && g < 0.98) { arcAt(L.at(i), V(X + 3.6, 2.0, 0.6), 1.4, 1.0, g, T1); rtok.put(T1.x, T1.y, T1.z, 1); } });
      rtok.end();
      const w = smooth(0.2, 1, b) * o; cb.visible = w > 0.01; cb.scale.set(6.0 * w + 0.01, 1.3 * w + 0.01, 1.6 * w + 0.01); cb.position.set(X + 3.6, 2.0, 0);
    });
  }

  // ---------- 7.B four statements tested against Sonnet 130 ----------
  {
    const X = ST.defend, SY = [6.6, 4.9, 3.2, 1.5];
    const sn = asm('sonnet', root, { title: "Sonnet 130", sub: "Shakespeare, 1609" });
    const L = leaf(sn, lens(M.S130), { pos: [X - 7.4, 0, 0], width: 4.4, gap: 0.42, name: "Sonnet 130", lineName: i => M.S130[i] });
    [0, 1, 3].forEach(i => L.mark(i, 'red')); [12, 13].forEach(i => L.mark(i, 'blue'));
    const keys = { fact: ["사실", "맞는 말이므로 변호할 것이 없음"], taste: ["취향", "시의 어떤 행도 이를 검증할 수 없음"], wrong: ["방어할 수 없는 해석", "텍스트가 이와 모순됨"], claim: ["옹호할 수 있는 해석", "텍스트가 이를 뒷받침함"] };
    const slabs = M.STATEMENTS.map((st, k) => {
      const g = asm(st.key === 'claim' ? 'interp' : st.key, root, { title: keys[st.key][0], sub: keys[st.key][1] });
      const m = part(g, box(6.4, 1.0, 0.7, 0.05), { name: keys[st.key][0] }); m.userData.home = null; m.position.set(X + 3.6, SY[k], 0);
      return m;
    });
    const tk = swarm(root, TOKEN, 12, { pal: 'red', tone: 'hi', name: "근거", o: [X, 4, 0] });
    const bt = swarm(root, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "마지막 대구", o: [X, 4, 0] });
    let at = { k: 0, u: 0 };
    labels.push(...M.STATEMENTS.map((st, k) => mark(st.key === 'claim' ? "화자의 거부가 더 진실한 칭찬이 된다" : st.key === 'wrong' ? "그는 그녀가 못생겼다고 생각해 떠나고 싶어 한다" : st.t.replace(/\.$/, ''), () => V(X + 3.6, SY[k], 0.5), 'mark')),
      mark(q("nothing like the sun"), beside(L, 0, X - 4.4), 'board'), mark(q("And yet by heaven"), beside(L, 12, X - 4.4), 'board'));
    ups.push(s => {
      at = M.stateAt(s);
      const { k, u } = at, st = M.STATEMENTS[k].key, go = smooth(0.08, 0.6, u), o = ends(u, 0.06);
      slabs.forEach((m, j) => { m.rotation.z = 0; m.position.set(X + 3.6, SY[j], 0); m.scale.setScalar(1); });
      tk.begin(); bt.begin();
      const to = V(X + 0.6, SY[k], 0.4);
      if (st === 'taste') [0, 1, 3].forEach((i, n) => { const g = smooth(n * 0.1, n * 0.1 + 0.6, go); if (g > 0.02) { arcAt(L.at(i), to, 1.2, 0.8, g * 0.55, T1); tk.put(T1.x, T1.y, T1.z, (1 - smooth(0.3, 0.55, g * 0.55)) * o); } });
      if (st === 'wrong') {
        [12, 13].forEach((i, n) => { const g = smooth(n * 0.1, n * 0.1 + 0.5, go); if (g > 0.02 && g < 0.99) { arcAt(L.at(i), to, 2.0, 0.8, g, T1); bt.put(T1.x, T1.y, T1.z, o); } });
        const hit = smooth(0.55, 0.75, u) * (1 - smooth(0.88, 0.98, u)); slabs[k].rotation.x = -0.9 * hit; slabs[k].position.z = -1.6 * hit;
      }
      if (st === 'claim') {
        [0, 1, 3].forEach((i, n) => { const g = smooth(n * 0.08, n * 0.08 + 0.5, go); if (g > 0.02 && g < 0.99) { arcAt(L.at(i), to, 1.0, 0.8, g, T1); tk.put(T1.x, T1.y, T1.z, o); } });
        [12, 13].forEach((i, n) => { const g = smooth(0.2 + n * 0.08, 0.7 + n * 0.08, go); if (g > 0.02 && g < 0.99) { arcAt(L.at(i), to, 2.4, 0.8, g, T1); bt.put(T1.x, T1.y, T1.z, o); } });
        slabs[k].scale.setScalar(1 + 0.06 * smooth(0.5, 0.7, u) * (1 - smooth(0.9, 1, u)));
      }
      tk.end(); bt.end();
    });
  }

  // ---------- 7.A the paragraph: a claim, the evidence, and commentary, sentence by sentence ----------
  {
    const X = ST.para, A = M.wrap(M.ARABY, 52), n = M.PARA.length;
    const ar = asm('araby', root, { title: "“Araby”", sub: "Joyce, Dubliners (1914)" });
    const L = leaf(ar, lens(A), { pos: [X - 7.6, 0.4, 0], width: 4.6, gap: 0.42, name: "지문", lineName: i => A[i] });
    const hits = [M.lineOf(A, "the flaring streets"), M.lineOf(A, "my chalice"), M.lineOf(A, "strange prayers")];
    hits.forEach(i => L.mark(i, 'red'));
    slab(root, 8.4, 7.0, 0.2, [X + 3.4, 3.9, -0.15], { pal: 'paper', tone: 'lo', name: "단락" });
    const pal = { claim: 'dark', evidence: 'red', commentary: 'blue' };
    const groups = { claim: asm('sclaim', root, { title: "주장", sub: "주제문: 이 문단이 증명할 내용" }), evidence: asm('sev', root, { title: "근거", sub: "인용되어 글쓴이 자신의 문장 안에 놓임" }), commentary: asm('scom', root, { title: "해설", sub: "근거가 주장을 어떻게 뒷받침하는지 설명함" }) };
    const most = Math.max(...M.PARA.map(p => p.t.length));
    const bars = M.PARA.map((p, i) => ({ m: block(groups[p.role], pal[p.role], `${i + 1}번째 문장: ${p.role}`), L: 7.2 * p.t.length / most, y: 6.7 - i * 1.05, p }));
    const tk = swarm(groups.evidence, TOKEN, 3, { pal: 'red', tone: 'hi', name: "인용", o: [X, 4, 0] });
    let u = 0;
    labels.push(...bars.map((b, i) => live(() => u > (i + 0.3) / n * 0.86 && u < 0.94 ? V(X - 0.7, b.y, 0.2) : null, () => b.p.role, 'tick')),
      mark("한 문단, 여섯 문장", () => V(X - 0.6, 7.9, 0), 'board'),
      mark(q("my chalice"), beside(L, hits[1], X - 4.6), 'board'));
    ups.push(s => {
      u = M.U(s, 'para');
      const o = 1 - smooth(0.94, 1, u);
      tk.begin();
      bars.forEach((b, i) => {
        const g = smooth(i / n * 0.86, (i + 1) / n * 0.86, u), w = b.L * smooth(0.3, 1, g) * o;
        b.m.visible = w > 0.01; place(b.m, X - 0.4, X - 0.4 + Math.max(w, 0.001), b.y - 0.2, b.y + 0.2, 0, 0.18);
        if (b.p.role === 'evidence' && g > 0.01 && g < 0.4) { const e = M.PARA.slice(0, i).filter(x => x.role === 'evidence').length; arcAt(L.at(hits[e ? 2 : 1]), V(X - 0.4, b.y, 0.3), 1.0, 0.8, g / 0.4, T1); tk.put(T1.x, T1.y, T1.z, 1); }
      });
      tk.end();
    });
  }

  // ---------- 7.D the recursive loop: evidence makes a reading, the reading looks for more, and a line forces a revision ----------
  {
    const X = ST.loop, A = M.wrap(M.HOUR, 50);
    const hr = asm('hour', root, { title: "“The Story of an Hour”", sub: "Chopin, 1894" });
    const L = leaf(hr, lens(A), { pos: [X - 7.4, 0, 0], width: 4.4, gap: 0.4, name: "지문", lineName: i => A[i] || "문단 구분" });
    const free = M.lineOf(A, "free, free, free!"), weep = M.lineOf(A, "She knew that she would weep"), loved = M.lineOf(A, "And yet she had loved");
    [free, loved].forEach(i => L.mark(i, 'red')); L.mark(weep, 'blue');
    const rd = asm('reading', root, { title: "해석", sub: "처음 형성되고, 이후 검증되고 수정됨" });
    const cb = part(rd, box(6.2, 1.4, 1.0, 0.05), { name: "해석" }); cb.userData.home = null;
    const lp = asm('looping', root, { title: "근거와 추론", sub: "각각이 독자를 다른 쪽으로 되돌려 보냄" });
    const up = swarm(lp, TOKEN, 6, { pal: 'red', tone: 'hi', name: "근거", o: [X, 3, 0] }), dn = swarm(lp, TOKEN, 6, { pal: 'blue', tone: 'hi', name: "근거를 찾아 다시 읽기", o: [X, 3, 0] });
    const C = V(X + 3.6, 3.4, 0.2);
    let p = M.loopU(0);
    labels.push(live(() => V(X + 3.6, 4.6, 0), () => p.turn < 0.5 ? "첫 번째 읽기" : "수정된 읽기", 'tick'),
      live(() => C.clone().add(V(0, 0, 0.7)), () => M.READINGS[p.turn < 0.5 ? 0 : 1].replace(/:.*/, ''), 'mark'),
      live(() => p.test > 0.05 && p.turn < 0.99 ? beside(L, weep, X - 4.5)() : null, () => q("She knew that she would weep again"), 'board'),
      mark(q("free, free, free!"), beside(L, free, X - 4.5), 'board'));
    ups.push(s => {
      const u = M.U(s, 'loop'), c = M.clk(s, 'loop'); p = M.loopU(u);
      const o = 1 - p.out;
      cb.position.copy(C); cb.rotation.y = Math.PI * p.turn; cb.visible = smooth(0.02, 0.14, u) * o > 0.02;
      cb.rotation.z = -0.12 * Math.sin(Math.PI * p.test);
      up.begin(); dn.begin();
      for (let k = 0; k < 3; k++) {
        const t = M.frac(c / (M.RUN.loop / 10) + k / 3);
        if (p.up > 0.02 && p.up < 0.98) { arcAt(L.at(free), C, 1.8, 0.6, t, T1); up.put(T1.x, T1.y, T1.z, o); }
        if (p.up >= 0.98 && p.test < 0.02) { arcAt(C, L.at(weep), -1.6, 0.6, t, T1); dn.put(T1.x, T1.y, T1.z, o); }
        if (p.back > 0.02 && p.back < 0.98) { arcAt(L.at(k % 2 ? loved : weep), C, 1.8, 0.6, t, T1); (k % 2 ? up : dn).put(T1.x, T1.y, T1.z, o); }
      }
      if (p.test > 0.02 && p.test < 0.98) { arcAt(L.at(weep), C, 1.2, 0.8, p.test, T1); dn.put(T1.x, T1.y, T1.z, 1.3); }
      up.end(); dn.end();
    });
  }

  // ---------- 7.B two theses: a list of devices, and a claim that previews a line of reasoning ----------
  {
    const X = ST.thesis;
    const build = (key, ox, legs, title, sub, steps) => {
      const g = asm(key, root, { title, sub });
      part(g, box(6.6, 0.6, 2.2, 0.05), { name: title, pos: [ox, 5.0, 0] });
      slab(g, 7.2, 0.3, 3, [ox, -0.15, 0], { pal: 'base', tone: 'lo', name: "텍스트" });
      const tops = legs.map((n, i) => { const x = ox - 2.2 + i * 2.2, h = steps ? 1.6 + i * 1.0 : 4.7; part(g, cyl(0.42, h, 24), { name: `뒷받침: ${n}`, pos: [x, h / 2, 0], ex: [0, 0, 1] }); return V(x, h, 0); });
      return { g, tops };
    };
    const A = build('listthesis', X - 4.6, M.THESES.list.legs, "기법 목록", "기법의 이름만 붙이고 의미에 대한 주장은 하지 않음", false);
    const B = build('linethesis', X + 4.6, M.THESES.line.legs, "논리 전개가 있는 논지", "각 부분이 다음 부분으로 이어지는 주장", true);
    // the right one's supports climb to the thesis in order: each step is joined to the next by reasoning (blue)
    const links = [0, 1, 2].map(() => rod(B.g, { r: 0.06, pal: 'blue', name: "추론: 한 주장이 다음 주장으로 이어지는 방식" }));
    const pts = [...B.tops, V(X + 4.6 + 2.2, 4.7, 0)];
    pts.slice(0, 3).forEach((a, i) => setRod(links[i], a, pts[i + 1]));
    const tkA = part(A.g, TOKEN, { pal: 'dark', tone: 'mid', name: "이름만 붙인 기법" }); tkA.userData.home = null;
    const tkB = part(B.g, TOKEN, { pal: 'blue', tone: 'hi', name: "앞으로 나아가는 논증" }); tkB.userData.home = null;
    labels.push(mark("기법 목록", () => V(X - 4.6, 6.0, 0), 'mark'), mark("논리 전개", () => V(X + 4.6, 6.0, 0), 'mark'),
      ...M.THESES.list.legs.map((n, i) => mark(n, () => V(X - 6.8 + i * 2.2, -0.7, 1.6), 'mark')),
      ...['grief', "씨가 맺혀 황폐해진 정원", "모든 자연이 타락함"].map((n, i) => mark(n, () => V(X + 2.4 + i * 2.2, i % 2 ? -1.1 : -0.6, 1.6), 'mark')));
    ups.push(s => {
      const u = M.U(s, 'thesis'), k = Math.min(Math.floor(u * 4), 3), f = M.frac(u * 4);
      // the list: the token visits each device and comes back down, going nowhere
      const a = A.tops[Math.min(k, 2)]; tkA.position.set(a.x, 0.3 + (a.y + 0.2) * Math.sin(Math.PI * f), 0.6); tkA.visible = k < 3;
      // the line: the token climbs from claim to claim to the thesis
      const from = pts[Math.min(k, 3)], to = pts[Math.min(k + 1, 3)], g = smooth(0.1, 0.8, f);
      tkB.position.set(lerp(from.x, to.x, g), lerp(from.y, to.y, g) + 0.35, 0.3);
    });
  }

  // ---------- 7.C a line of reasoning: a path through three claims to the thesis (“Young Goodman Brown”) ----------
  {
    const X = ST.path, SX = [X - 6, X - 1, X + 4], SZ = [0.6, -0.8, 0.6];
    const gd = asm('story', root, { title: "“Young Goodman Brown”", sub: "Hawthorne, 1835: 시작, 숲, 끝" });
    slab(gd, 17, 0.3, 5.6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "이야기" });
    const cs = asm('claims3', root, { title: "세 가지 주장", sub: "각각 자기 근거로 변호됨" });
    SX.forEach((x, i) => {
      slab(cs, 2.2, 1.0 + i * 0.6, 1.6, [x, (1.0 + i * 0.6) / 2, SZ[i]], { name: `주장 ${i + 1}: ${M.PATH[i].claim}` });
      part(cs, box(0.7, 0.6, 0.7, 0.04), { pal: 'red', name: `근거: ${M.PATH[i].ev}`, pos: [x - 1.6, 0.3, SZ[i] + 0.6], ex: [-0.6, 0, 0] });
    });
    const ts = asm('ygbthesis', root, { title: "Thesis", sub: M.THESIS_YGB });
    slab(ts, 3.2, 0.6, 2.0, [X + 8.4, 3.6, 0], { name: "Thesis" });
    part(ts, cyl(0.3, 3.3, 20), { name: "Thesis", pos: [X + 8.4, 1.65, 0] });
    const rt = asm('route', root, { title: "논리 전개", sub: "독자를 주장에서 주장으로 데려가는 해설" });
    const N = 90, geo = liveTube(N, 0.07, 8), tube = part(rt, geo, { pal: 'blue', tone: 'hi', name: "논리 전개" }); tube.userData.home = null;
    const way = [V(X - 8.4, 0.2, 1.6), ...SX.map((x, i) => V(x, 1.0 + i * 0.6 + 0.12, SZ[i])), V(X + 8.4, 3.9 + 0.12, 0)];
    const curve = new THREE.CatmullRomCurve3(way), pts = Array.from({ length: N + 1 }, () => V());
    const walker = pawn(rt, { pal: 'paper', name: "독자", s: 0.9 }); walker.userData.home = null;
    labels.push(...M.PATH.map((p, i) => mark(p.ev, () => V(SX[i] - 1.6, -0.6, SZ[i] + 1.7), 'mark')),
      ...M.PATH.map((p, i) => mark(p.at, () => V(SX[i], 1.0 + i * 0.6 + 0.6, SZ[i]), 'tick')),
      mark('thesis', () => V(X + 8.4, 4.5, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'path'), g = smooth(0.04, 0.8, u), o = 1 - smooth(0.92, 1, u);
      for (let i = 0; i <= N; i++) curve.getPointAt(Math.max(g, 0.002) * i / N, pts[i]);
      geo.update(pts); tube.visible = o > 0.02 && g > 0.005;
      curve.getPointAt(Math.max(g, 0.002), T1); walker.position.copy(T1); walker.visible = o > 0.05;
    });
  }

  // ---------- 7.D evidence dropped in, and evidence embedded in the writer's sentence (Gatsby) ----------
  {
    const X = ST.embed;
    const src = asm('source', root, { title: "The Great Gatsby", sub: "Fitzgerald, 1925: 마지막 문장" });
    const L = leaf(src, [62, 58, 30, 0, 74, 18], { pos: [X - 8.2, 1.2, 0], width: 4.2, gap: 0.42, name: "소설의 마지막 쪽", lineName: () => "마지막 쪽의 한 행" });
    L.mark(4, 'red'); L.mark(5, 'red');
    const dr = asm('dropped', root, { title: "툭 던져진 인용", sub: "문장 사이에 놓여 있고 아무것도 설명하지 않음" });
    slab(dr, 3.0, 0.42, 0.24, [X - 1.6, 5.0, 0], { pal: 'paper', name: "글쓴이의 문장" });
    const loose = part(dr, box(3.4, 0.42, 0.24, 0.03), { pal: 'red', name: "홀로 있는 인용" }); loose.userData.home = null;
    slab(dr, 2.2, 0.42, 0.24, [X + 6.4, 5.0, 0], { pal: 'paper', name: "다음 문장" });
    const em = asm('embedded', root, { title: "끼워 넣은 인용", sub: "글쓴이 자신의 문장의 일부이며, 그 문장이 인용을 설명함" });
    slab(em, 2.6, 0.42, 0.24, [X - 1.8, 2.2, 0], { pal: 'blue', name: "글쓴이의 말: 이끄는 말" });
    const slot = part(em, box(3.4, 0.42, 0.24, 0.03), { pal: 'red', name: "인용" }); slot.userData.home = null;
    slab(em, 3.4, 0.42, 0.24, [X + 5.0, 2.2, 0], { pal: 'blue', name: "글쓴이의 말: 해설" });
    const uses = asm('uses', root, { title: "근거가 하는 일", sub: "보여 주기, 분명히 하기, 예 들기, 연결하기, 키우기, 한정하기" });
    const tag = rod(uses, { r: 0.045, pal: 'blue', name: "인용의 목적" });
    let k = 0;
    labels.push(mark("툭 던져짐", () => V(X - 3.4, 5.9, 0), 'board'), mark('embedded', () => V(X - 3.4, 3.5, 0), 'board'),
      mark("“boats against the current”", () => V(X + 1.6, 2.95, 0.3), "vec red"),
      live(() => V(X + 1.6, 0.35, 0.15), () => `<b>${M.USES[k].key}</b>: ${M.USES[k].how}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'embed'), c = M.clk(s, 'embed'); k = M.useAt(s);
      // the dropped quotation hangs in its gap, never joined to either sentence
      loose.position.set(X + 2.8, 5.0 + 0.35 + 0.12 * Math.sin(TAU * 3 * c / M.RUN.embed), 0.2);
      // the embedded one travels from the leaf and slots between the writer's words
      const g = smooth(0.04, 0.3, u) * (1 - smooth(0.92, 0.99, u));
      arcAt(L.at(4), V(X + 1.6, 2.2, 0), 2.0, 1.2, g, T1); slot.position.copy(T1); slot.visible = g > 0.01;
      setRod(tag, V(X + 1.6, 1.95, 0.15), V(X + 1.6, 0.75, 0.15)); tag.visible = g > 0.95;
    });
  }

  // ---------- 7.E coherence: balanced clauses, a subordinate clause hanging from a main one, transitions, punctuation ----------
  {
    const X = ST.cohere;
    const co = asm('coord', root, { title: "대등 관계", sub: "같은 무게의 두 생각이 균형을 이룸" });
    part(co, cyl(0.7, 1.4, 4, 0.05), { pal: 'dark', name: "저울", pos: [X - 7.6, 0.7, 0] });
    const beam = new THREE.Group(); beam.position.set(X - 7.6, 1.45, 0); co.add(beam);
    part(beam, box(8.4, 0.12, 0.5, 0.02), { pal: 'dark', name: "이음매: 세미콜론" });
    M.COORD.forEach((t, i) => part(beam, box(3.4, 0.7, 0.8, 0.04), { name: `절: ${t}`, pos: [(i ? 1 : -1) * 2.4, 0.42, 0] }));
    const sb = asm('subord', root, { title: "종속 관계", sub: "한 생각이 다른 생각에 기대게 됨" });
    slab(sb, 4.2, 0.9, 0.9, [X + 0.2, 3.6, 0], { name: `주절: ${M.SUBORD.main}` });
    const hang = new THREE.Group(); hang.position.set(X + 0.2, 3.15, 0); sb.add(hang);
    const string = part(hang, cyl(0.03, 1.2, 8), { pal: 'dark', name: "주절에 기댐", pos: [0, -0.6, 0] });
    part(hang, box(2.8, 0.6, 0.7, 0.04), { pal: 'base', name: `종속절: ${M.SUBORD.sub}`, pos: [0, -1.5, 0] });
    const tr = asm('trans', root, { title: "연결 표현", sub: "한 문단이 다음 문단으로 어떻게 이어지는지 이름 붙이는 말" });
    const PXs = [X + 6.6, X + 9.6, X + 12.6];
    PXs.forEach(x => { slab(tr, 2.4, 3.2, 0.16, [x, 2.0, 0], { pal: 'paper', tone: 'lo', name: "문단" }); for (let j = 0; j < 5; j++) slab(tr, 1.8 - 0.25 * (j % 3), 0.14, 0.06, [x - 0.15 + 0.12 * (j % 3), 3.2 - j * 0.5, 0.12], { pal: 'base', tone: 'lo', name: "문장" }); });
    const links = M.TRANS.map(() => rod(tr, { r: 0.08, pal: 'blue', name: "연결 표현" }));
    // punctuation, further right: three joints between clauses
    const pu = asm('punct', root, { title: "문장부호", sub: "문장의 각 부분이 어떻게 관계되는지 보여 줌" });
    const PY = [4.6, 2.8, 1.0], P0 = X + 21;
    M.PUNCT.forEach((pm, i) => {
      slab(pu, 3.0, 0.7, 0.7, [P0, PY[i], 0], { name: "절" });
      part(pu, box(0.3, 0.7, 0.5, 0.03), { pal: 'ink', name: `${pm.name}: ${pm.does}`, pos: [P0 + 1.75, PY[i], 0] });
      slab(pu, i === 1 ? 2.4 : 3.0, i === 2 ? 0.5 : 0.7, 0.7, [P0 + (i === 1 ? 3.3 : 3.6), PY[i] + (i === 2 ? 0.3 : 0), i === 2 ? 0.7 : 0], { pal: i === 1 ? 'base' : 'paper', name: i === 1 ? "콜론이 가리키는 것" : i === 2 ? "끼어든 말" : "균형을 이루는 두 번째 절" });
    });
    const colonArrow = arrow(pu, 'blue', { r: 0.045, head: 0.3, headR: 0.13, name: "콜론은 앞을 가리킴" });
    labels.push(...M.COORD.map((t, i) => mark(t, () => beam.localToWorld(V((i ? 1 : -1) * 2.4, i ? 1.9 : 1.25, 0)), 'mark')),
      mark('coordination', () => V(X - 7.6, -0.6, 1.2), 'mark'), mark('subordination', () => V(X + 0.2, -0.6, 1.2), 'mark'),
      mark(M.SUBORD.main, () => V(X + 0.2, 4.75, 0.6), 'mark'), live(() => hang.localToWorld(V(0, -2.15, 0.4)), () => M.SUBORD.sub, 'mark'),
      ...M.TRANS.map((t, i) => live(() => links[i].visible ? V((PXs[i] + PXs[i + 1]) / 2, 4.1, 0.3) : null, () => t, "vec blue")),
      mark('transitions', () => V(X + 9.6, -0.6, 1.2), 'mark'),
      ...M.PUNCT.map((pm, i) => mark(pm.mark, () => V(P0 + 1.75, PY[i] + 0.8, 0.2), 'vec')),
      ...M.PUNCT.map((pm, i) => mark(pm.name, () => V(P0 - 1.7, PY[i], 0.3), 'tick')));
    ups.push(s => {
      const u = M.U(s, 'cohere'), c = M.clk(s, 'cohere');
      beam.rotation.z = 0.05 * Math.sin(TAU * 2 * c / M.RUN.cohere);
      hang.rotation.z = 0.16 * Math.sin(TAU * 2 * c / M.RUN.cohere + 1);
      links.forEach((m, i) => { const g = smooth(0.15 + i * 0.25, 0.35 + i * 0.25, u) * (1 - smooth(0.92, 1, u)); setRod(m, V(PXs[i] + 1.2, 3.4, 0.2), V(lerp(PXs[i] + 1.2, PXs[i + 1] - 1.2, g), 3.4, 0.2)); m.visible = g > 0.02; });
      const g = smooth(0.1, 0.5, M.frac(2 * u));
      setArrow(colonArrow, V(P0 + 1.75, PY[1] + 0.5, 0.4), V(1.6 * g, 0, 0), g);
    });
  }

  // ---------- one essay, forty minutes: read and annotate, plan, write, reread ----------
  {
    const X = ST.clock, R = 4.2, C = V(X, 4.6, 0);
    const face = part(root, cyl(R + 0.7, 0.3, 64), { pal: 'base', tone: 'faint', name: "사십 분", pos: [X, 4.6, -0.5] }); face.rotation.x = Math.PI / 2;
    const pal = { read: 'red', plan: 'paper', write: 'blue', revise: 'dark' };
    let t0 = 0;
    const wedges = M.CLOCK.map(ph => {
      const g = asm(ph.key, root, { title: `${ph.name[0].toUpperCase()}${ph.name.slice(1)}`, sub: `${M.CLOCK_MIN}분 중 ${ph.min}분` });
      const geo = new THREE.CylinderGeometry(R, R, 0.3, 48, 1, false, TAU * t0 / M.CLOCK_MIN, TAU * ph.min / M.CLOCK_MIN); geo.rotateX(-Math.PI / 2);
      const m = part(g, geo, { pal: pal[ph.key], tone: 'mid', name: ph.name }); m.position.copy(C); m.userData.home = null;
      const mid = TAU * (t0 + ph.min / 2) / M.CLOCK_MIN; t0 += ph.min;
      return { m, mid, ph };
    });
    const hd = asm('hand', root, { title: "시간", sub: "지금 몇 분인지, 사십 분 중" });
    const hand = arrow(hd, 'ink', { r: 0.08, head: 0.5, headR: 0.22, name: "분침" });
    let m = 0;
    labels.push(...wedges.map(w => mark(`${w.ph.name}<br>${w.ph.min}분`, () => V(X + (R + 1.5) * Math.sin(w.mid), 4.6 + (R + 1.0) * Math.cos(w.mid), 0.3), 'mark')));
    ups.push(s => {
      const u = M.U(s, 'clock'); m = M.clockMin(u);
      const k = M.phaseAt(m), a = TAU * m / M.CLOCK_MIN;
      wedges.forEach((w, i) => { const on = i === k ? 1 : 0; w.m.position.set(C.x + 0.3 * on * Math.sin(w.mid), C.y + 0.3 * on * Math.cos(w.mid), C.z + 0.2 * on); });
      setArrow(hand, V(X, 4.6, 0.5), V((R - 0.3) * Math.sin(a), (R - 0.3) * Math.cos(a), 0));
    });
  }

  // ---------- the essay prompt: the words that stay the same, and the slots that change ----------
  {
    const X = ST.prompt, A = M.wrap(M.EVELINE, 50);
    const ev = asm('eveline', root, { title: "“Eveline”", sub: "Joyce, Dubliners (1914): 도입부" });
    const L = leaf(ev, lens(A), { pos: [X - 9.4, 0, 0], width: 4.2, gap: 0.36, name: "지문", lineName: i => A[i] || "문단 구분" });
    const hits = [M.lineOf(A, "저녁이 밀려드는 것을 지켜봄"), M.lineOf(A, "dusty cretonne"), M.lineOf(A, "bright brick houses")];
    hits.forEach(i => L.mark(i, 'red'));
    const fx = asm('fixedp', root, { title: "고정된 문구", sub: "모든 산문 소설 문항에서 같음" });
    const vr = asm('variablep', root, { title: "바뀌는 것", sub: "작가, 지문, 분석할 복합적인 면" });
    // lay the prompt out in three rows, each block as long as its words
    const rows = [[0, 1, 2], [3], [4, 5], [6]], k0 = 0.16, words = pt => pt.fig || pt.t;
    const pos = [];
    rows.forEach((r, ri) => { let x = X - 3.2; r.forEach(i => { const w = Math.max(words(M.PROMPT[i]).length * k0, 1.4); pos[i] = { x0: x, x1: x + w, y: 6.6 - ri * 1.7 }; x += w + 0.3; }); });
    const blocks = M.PROMPT.map((pt, i) => { const m = block(pt.fixed ? fx : vr, pt.fixed ? 'paper' : 'red', pt.fixed ? `고정된 문구: ${pt.t}` : `해마다 바뀜: ${pt.t}`); return m; });
    const tk = swarm(vr, TOKEN, 3, { pal: 'red', tone: 'hi', name: "복합적인 면을 뒷받침하는 근거", o: [X, 3, 0] });
    const vi = M.PROMPT.map((p, i) => i).filter(i => !M.PROMPT[i].fixed);
    // the fixed wording on its block; each changing slot's name above its block
    labels.push(...M.PROMPT.map((pt, i) => mark(pt.fixed ? words(pt) : pt.t.replace(/^\[|\]$/g, ''), () => V((pos[i].x0 + pos[i].x1) / 2, pos[i].y + (pt.fixed ? 0 : 1.05), pt.fixed ? 0.6 : 0.9), 'mark')),
      mark("고정된 문구", () => V(X - 3.2, 8.1, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'prompt'), o = 1 - smooth(0.92, 1, u);
      M.PROMPT.forEach((pt, i) => {
        const j = vi.indexOf(i), lift = pt.fixed ? 0 : smooth(0.1 + j * 0.18, 0.24 + j * 0.18, u) * o, P = pos[i];
        place(blocks[i], P.x0, P.x1, P.y - 0.3 + 0.3 * lift, P.y + 0.3 + 0.3 * lift, 0, pt.fixed ? 0.5 : 0.5 + 0.4 * lift);
      });
      tk.begin();
      const last = pos[6], g = smooth(0.66, 0.88, u);
      hits.forEach((h, n) => { const t = smooth(n * 0.1, n * 0.1 + 0.7, g); if (t > 0.02 && t < 0.98) { arcAt(L.at(h), V((last.x0 + last.x1) / 2, last.y + 0.3, 0.6), 2.4, 1.0, t, T1); tk.put(T1.x, T1.y, T1.z, 1); } });
      tk.end();
    });
  }

  // ---------- Q3: the work as a whole. A summary walks the plot; an argument ties beginning, middle and end to one claim ----------
  {
    const X = ST.whole, W = 18, x0 = X - W / 2;
    const nv = asm('novel', root, { title: "Frankenstein", sub: "Mary Shelley, 1818: 첫 쪽부터 마지막 쪽까지의 소설" });
    slab(nv, W, 0.4, 2.0, [X, -0.2, 0], { pal: 'paper', tone: 'lo', name: "소설, 처음부터 끝까지" });
    const ep = asm('episodes', root, { title: "세 장면", sub: "작품 전체에서 고름" });
    const EX = M.WHOLE.map(w => x0 + W * w.at);
    EX.forEach((x, i) => part(ep, box(1.0, 0.9, 1.0, 0.04), { pal: 'red', name: `${M.WHOLE[i].name}: ${M.WHOLE[i].ev}`, pos: [x, 0.45, 0], ex: [0, 0.6, 0] }));
    const pl = asm('plot', root, { title: "요약", sub: "사건에서 사건으로 줄거리를 따라가며 아무것도 주장하지 않음" });
    const walker = pawn(pl, { pal: 'dark', name: "줄거리 요약", s: 0.9 }); walker.userData.home = null;
    const ws = asm('wthesis', root, { title: "해석", sub: "작품 전체에 걸쳐 그 장면들이 합쳐져 만드는 것" });
    const top = part(ws, box(7.0, 0.7, 2.0, 0.05), { name: "작품 전체의 해석" }); top.userData.home = null;
    const ties = asm('ties', root, { title: "해설", sub: "각 장면을 해석에 연결함" });
    const N = 30, tubes = EX.map(() => { const geo = liveTube(N, 0.06, 8), m = part(ties, geo, { pal: 'blue', tone: 'hi', name: "해설: 이 장면이 보여 주는 것" }); m.userData.home = null; return { geo, m, pts: Array.from({ length: N + 1 }, () => V()) }; });
    let p = M.wholeU(0);
    labels.push(...M.WHOLE.map((w, i) => mark(`${w.name}<br><i>${w.ev}</i>`, () => V(EX[i], -1.0, 1.4), 'mark')),
      mark("첫 쪽", () => V(x0, 0.5, 1.2), 'tick'), mark("마지막 쪽", () => V(x0 + W + 1.6, 0.5, 1.2), 'tick'),
      live(() => p.walk > 0.02 && p.walk < 0.98 ? walker.position.clone().add(V(0, 1.3, 0)) : null, () => "and then … and then …", 'mark'),
      live(() => p.tie > 0.5 ? V(X - 3.4, 6.6, 0) : null, () => "작품 전체", 'board'));
    ups.push(s => {
      const u = M.U(s, 'whole'); p = M.wholeU(u);
      const o = 1 - p.out;
      walker.position.set(lerp(x0 + 0.4, x0 + W - 0.4, p.walk), 0.0, 0.9); walker.visible = p.walk > 0.01 && p.walk < 0.99 && p.tie < 0.05;
      const T = V(X, 5.4, 0);
      top.position.copy(T); top.visible = p.tie > 0.4 && o > 0.02; top.scale.set(Math.max(smooth(0.4, 0.7, p.tie) * o, 0.01), 1, 1);
      tubes.forEach((t, i) => {
        const g = smooth(i * 0.15, i * 0.15 + 0.5, p.tie) * o, A = V(EX[i], 0.95, 0);
        for (let j = 0; j <= N; j++) arcAt(A, V(lerp(X - 2.5, X + 2.5, i / 2), 5.0, 0), 0.8, 0.8, Math.max(g, 0.01) * j / N, t.pts[j]);
        t.geo.update(t.pts); t.m.visible = g > 0.01;
      });
    });
  }

  // ---------- the rubric: three rows of 1, 4 and 1 points, filling as an essay meets each level ----------
  {
    const X = ST.rubric, CX = [X - 3.6, X, X + 3.6], CH = 1.1;
    const es = asm('essay', root, { title: "에세이", sub: "예시 에세이 세 편을 차례로 채점함" });
    const L = leaf(es, [44, 50, 47, 0, 52, 49, 51, 46, 0, 50, 48, 52, 30, 0, 49, 51, 40], { pos: [X - 9.4, 0, 0], width: 3.4, gap: 0.36, name: "예시 에세이", lineName: () => "에세이의 한 행" });
    const keys = ['rthesis', 'rec', 'rsoph'];
    const cols = M.ROWS.map((r, j) => {
      const g = asm(keys[j], root, { title: `${r.name} (0–${r.max})`, sub: `기능 ${r.skills}` });
      return Array.from({ length: r.max }, (_, i) => {
        slab(g, 2.2, CH - 0.12, 0.5, [CX[j], 0.6 + i * CH, -0.3], { pal: 'paper', tone: 'lo', name: `${r.name}: ${i + 1}점` });
        return block(g, 'blue', `${r.name}: ${i + 1}점, 획득`);
      });
    });
    const tk = part(es, TOKEN, { pal: 'blue', tone: 'hi', name: "부여된 점수" }); tk.userData.home = null;
    let at = { k: 0, u: 0 }, sc = [0, 0, 0];
    labels.push(...M.ROWS.map((r, j) => mark(`${r.name.replace(' and ', ' and<br>')}<br>0–${r.max}`, () => V(CX[j], -0.75, 0.6), 'mark')),
      live(() => V(X - 9.4 - 1.9, 7.4, 0), () => `${M.ESSAYS[at.k].name}: ${M.MAX} 중 ${sc.reduce((a, b) => a + b, 0)}`, 'board'),
      live(() => sc[1] > 0 ? V(CX[1], 0.6 + 4 * CH + 0.1, 0.4) : null, () => `${sc[1]}: ${M.EC[sc[1]].ev}`, 'mark'));
    ups.push(s => {
      at = M.essayAt(s);
      const e = M.ESSAYS[at.k], o = 1 - smooth(0.9, 0.99, at.u);
      const t = M.scored(e, at.u); sc = t.map(v => Math.round(v * (o > 0.5 ? 1 : 0)));
      cols.forEach((c, j) => c.forEach((m, i) => { const on = i < t[j] ? o : 0; m.visible = on > 0.02; place(m, CX[j] - 1.0, CX[j] + 1.0, 0.6 + i * CH - (CH - 0.2) / 2, 0.6 + i * CH - (CH - 0.2) / 2 + (CH - 0.2) * on, -0.02, 0.1); }));
      // a token travels from the essay to whichever cell was just earned
      const j = t[2] ? 2 : t[1] ? 1 : 0, i = j === 1 ? t[1] - 1 : 0, f = M.frac(at.u * 6);
      tk.visible = o > 0.5 && t[j] > 0 && f < 0.6;
      arcAt(L.at(4), V(CX[j], 0.6 + i * CH, 0.4), 1.4, 0.8, smooth(0, 0.6, f), tk.position);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
