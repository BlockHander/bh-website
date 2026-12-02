// The figure: one scene per idea, spread along +x. A miner is a paper machine hashing a header again and again; each
// try lands on a long strip, the space of all hashes, with the target line near its start; graphs stand on graph paper;
// blocks are slabs; a fork is two slabs at one height.
// Color code: red is the subject of the idea: the winning hash, the block just found, the attacker and his chain, the
// stale block. Blue is the second quantity: the target, the honest chain, the expected value, the supply. Grey is a
// miss. Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, dot, bars, region, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { esc, R, B, mark, live, MAT, moved, scaleIn, board, rows, slab, machine, token, link, rod, setRod } from '../figs.js';
import * as M from './model.js';

export const ST = { pow: 0, tries: 40, expo: 80, retarget: 120, fork: 160, race: 200, supply: 240 };
const PH = 0.5;
const hexFrac = h => parseInt(h.slice(0, 8), 16) / 2 ** 32;   // where a hash falls among all hashes, 0..1

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a miner trying nonces; each hash lands on the strip of all hashes ----------
  {
    const ox = ST.pow, L = 18, x0 = ox - 7, mc = V(ox - 11, 0, 0), sx = f => x0 + L * f;
    const mg = asm('miner', root, { title: "एक माइनर", sub: "हेडर को नॉन्स 0, 1, 2, … के साथ हैश करता है जब तक कोई हैश पर्याप्त छोटा न हो" });
    machine(mg, mc, "माइनर", { w: 3.0, h: 2.4, d: 2.4 });
    const sg = asm('hashes', root, { title: "सभी संभव हैश", sub: "0 से 2²⁵⁶ − 1 तक, बाएँ से दाएँ फैले" });
    part(sg, box(L, 0.2, 1.6, 0.04), { pal: 'board', tone: 'lo', name: "हैशों का समष्टि", pos: [ox + 2, 0.1, 0] });
    const tg = asm('target', root, { title: "लक्ष्य", sub: `हैश को इससे नीचे गिरना है: यहाँ, ${M.ZEROS} शून्य हेक्स अंकों से शुरू होना` });
    part(tg, box(0.1, 1.4, 2.0, 0.02), { pal: 'blue', tone: 'hi', name: "लक्ष्य", pos: [sx(M.P_TRY) + 0.05, 0.7, 0] });
    part(tg, box(Math.max(L * M.P_TRY, 0.08), 0.24, 1.6, 0.02), { pal: 'blue', tone: 'mid', name: "लक्ष्य से नीचे", pos: [x0 + Math.max(L * M.P_TRY, 0.08) / 2, 0.13, 0] });
    const dots = M.TRIES.map((t, i) => moved(dot(sg, { r: 0.2, pal: i === M.SHOW - 1 ? 'red' : 'dark', name: `नॉन्स ${t.nonce}: ${t.hash.slice(0, 8)}…` })));
    let st = M.powAt(0);
    labels.push(mark('0', () => V(x0 - 0.2, 0.3, 1.2), 'tick'), mark('2<sup>256</sup>', () => V(x0 + L, 0.3, 1.2), 'tick'), mark('target', () => V(sx(M.P_TRY) - 0.4, 1.8, 0), "vec blue"),
      live(() => V(mc.x - 1.6, 3.2, 0), () => `nonce ${M.TRIES[st.k].nonce}`, 'val'),
      live(() => V(mc.x - 1.6, 3.8, 0), () => (st.k === M.SHOW - 1 ? R(`${M.TRIES[st.k].hash.slice(0, 16)}…  नीचे!`) : `${M.TRIES[st.k].hash.slice(0, 16)}…`), 'val'),
      live(() => (st.k === M.SHOW - 1 ? V(mc.x - 1.6, 4.4, 0) : null), () => `${M.MINED[0].tries.toLocaleString('en-US')} प्रयासों के बाद`, "val लाल"));
    ups.push(s => {
      st = M.powAt(M.T(s, 'pow'));
      dots.forEach((d, i) => { const f = hexFrac(M.TRIES[i].hash); d.position.set(sx(f), 0.45, 0); scaleIn(d, i <= st.k ? st.fade : 0); });
    });
  }

  // ---------- 4.1 six toy blocks, really mined: tries per block, against the expected 16³ ----------
  {
    const ox = ST.tries, Bd = graphBoard(root, { at: [ox - 7, 0.4, -1], x: [0, M.NBLK + 1], y: [0, 20000], unit: [2, 0.00035], grid: [1, 2000], ticks: [1, 5000], axes: true });
    const bg = asm('triebars', root, { title: "प्रति ब्लॉक प्रयास", sub: `छह खिलौना ब्लॉक, हर एक तब तक माइन किया गया जब तक उसका हैश ${M.ZEROS} शून्यों से शुरू न हो` });
    const br = bars(Bd, bg, M.NBLK, { pal: 'red', name: "एक ब्लॉक के लिए प्रयास", opacity: 0.9 });
    const eg = asm('expect', root, { title: "प्रयासों की अपेक्षित संख्या", sub: `16³ = ${M.EXPECT.toLocaleString('en-US')}` });
    const el = rod(eg, { r: 0.05, pal: 'blue', name: "अपेक्षित प्रयास" }); setRod(el, Bd.P(0, M.EXPECT, 0.1), Bd.P(M.NBLK + 1, M.EXPECT, 0.1));
    let st = M.triesAt(0);
    labels.push(...Bd.tickLabels({ xName: 'block', yName: 'tries' }), mark(`expected ${M.EXPECT.toLocaleString('en-US')}`, () => Bd.P(M.NBLK + 1, M.EXPECT).add(V(0.2, 0.3, 0)), 'val blue'),
      ...M.MINED.map((m, i) => live(() => (i < st.n ? Bd.P(i + 0.75, Math.min(m.tries, 19000)).add(V(0, 0.4, 0.2)) : null), () => m.tries.toLocaleString('en-US'), 'val')));
    ups.push(s => { st = M.triesAt(M.T(s, 'tries')); br.set(M.MINED.map((m, i) => i < st.n ? [i + 0.6, i + 1.4, Math.min(m.tries, 20000) * (i === st.n - 1 ? st.grow : 1)] : null)); });
  }

  // ---------- 4.2 the time to the next block: an exponential density ----------
  {
    const ox = ST.expo, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, 40], y: [0, 0.1], unit: [0.45, 60], grid: [5, 0.02], ticks: [10, 0.05], axes: true });
    const cg = asm('density', root, { title: "अगले ब्लॉक तक मिनट", sub: `घातीय, माध्य ${M.MEAN} मिनट` });
    curve(Bd, cg, M.pdf, 0, 40, { pal: 'blue', name: "घनत्व" });
    const tg = asm('tail', root, { title: "t से ज़्यादा प्रतीक्षा", sub: "दाईं ओर का क्षेत्र: e^(−t/10)" });
    const rg = region(Bd, tg, { pal: 'red', opacity: 0.3, name: "ज़्यादा प्रतीक्षा की संभावना" });
    const d = moved(dot(tg, { r: 0.14, pal: 'red', name: 't' }));
    let st = M.expoAt(0);
    labels.push(...Bd.tickLabels({ xName: 'minutes', yName: 'density' }), live(() => Bd.P(st.x, M.pdf(st.x)).add(V(0.4, 0.6, 0)), () => `P(प्रतीक्षा > ${st.x.toFixed(0)} मिनट) = ${(100 * M.pLonger(st.x)).toFixed(1)}%`, "val लाल"));
    ups.push(s => { st = M.expoAt(M.T(s, 'expo')); rg.set(() => 0, M.pdf, st.x, 40); d.position.copy(Bd.P(st.x, M.pdf(st.x), 0.1)); });
  }

  // ---------- 4.3 retargeting: hash power jumps, blocks speed up, difficulty catches up ----------
  {
    const ox = ST.retarget, n = M.POWER.length, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, n], y: [0, 16], unit: [3, 0.42], grid: [1, 2], ticks: [1, 4], axes: true });
    const ig = asm('interval', root, { title: "औसत मिनट प्रति ब्लॉक", sub: "2016 ब्लॉक की हर विंडो में" });
    const br = bars(Bd, ig, n, { pal: 'blue', name: "प्रति ब्लॉक मिनट" });
    const hg = asm('power', root, { title: "हैश पावर", sub: "माइनरों की कुल हैशिंग गति, शुरुआत के सापेक्ष" });
    const hp = M.POWER.map((h, i) => { const m = rod(hg, { r: 0.06, pal: 'red', name: `हैश पावर ×${h}` }); setRod(m, Bd.P(i, 8 * h, 0.12), Bd.P(i + 1, 8 * h, 0.12)); return m; });
    const tg = rod(ig, { r: 0.03, pal: 'ink', name: "10-मिनट का लक्ष्य" }); setRod(tg, Bd.P(0, M.MEAN, 0.1), Bd.P(n, M.MEAN, 0.1));
    let st = M.retargetAt(0);
    labels.push(...Bd.tickLabels({ xName: 'window', yName: 'min/block' }), mark("10-मिनट का लक्ष्य", () => Bd.P(n, M.MEAN).add(V(0.2, 0.3, 0)), 'val'),
      ...M.WINDOWS.map((w, i) => live(() => (i < st.x ? Bd.P(i + 0.2, w.interval).add(V(0, 0.5, 0.2)) : null), () => `${w.interval.toFixed(1)} मिनट<br>D ${w.d.toFixed(2)}`, 'val')),
      mark("हैश पावर", () => Bd.P(0, 8).add(V(-2.6, 0, 0)), "val लाल"));
    ups.push(s => { st = M.retargetAt(M.T(s, 'retarget')); br.set(M.WINDOWS.map((w, i) => (i < st.x ? [i + 0.15, i + 0.85, w.interval * Math.min(1, st.x - i)] : null))); hp.forEach((m, i) => { m.visible = i < st.x; }); });
  }

  // ---------- 4.4 a fork at one height, settled by the next block ----------
  {
    const ox = ST.fork, gap = 4.6, x = i => ox - 9 + i * gap, H = M.FORK_H;
    const cg = asm('mainchain', root, { title: "अब तक की चेन", sub: "हर नोड यहाँ तक सहमत है" });
    for (let i = 0; i < H; i++) { slab(cg, V(x(i), 0, 0), `ब्लॉक ${i + 1}`, { w: 3.2, d: 2.4 }); if (i) link(cg, V(x(i - 1) + 1.6, 0.25, 0), V(x(i) - 1.6, 0.25, 0), "हैश पॉइंटर"); }
    const ag = asm('blockA', root, { title: "गुटका A", sub: "एक माइनर को मिला…" });
    const bg = asm('blockB', root, { title: "गुटका B", sub: "…जबकि दूसरे को उसी ऊँचाई पर अलग ब्लॉक मिला: जो अंत में बासी निकला" });
    const nxt = asm('next', root, { title: "अगला ब्लॉक", sub: "A पर बना: A की शाखा में अब ज़्यादा काम है" });
    const A = slab(ag, V(x(H), 0, -2.4), "गुटका A", { w: 3.2, d: 2.0, pal: 'blue' }), Bk = slab(bg, V(x(H), 0, 2.4), "गुटका B", { w: 3.2, d: 2.0, pal: 'red' }), N = slab(nxt, V(x(H + 1), 0, -2.4), "अगला ब्लॉक", { w: 3.2, d: 2.0, pal: 'blue' });
    [A, Bk, N].forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    const la = link(ag, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, -2.4), "A → ब्लॉक 4"), lb = link(bg, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, 2.4), "B → ब्लॉक 4"), ln = link(nxt, V(x(H) + 1.6, 0.25, -2.4), V(x(H + 1) - 1.6, 0.25, -2.4), "अगला → A");
    let st = M.forkAt(0);
    labels.push(live(() => (st.split > 0.5 && st.settle < 0.5 ? V(x(H) - 1.4, 2.6, -2.4) : null), () => "नोड असहमत हैं: कुछ A पर, कुछ B पर", 'val'),
      live(() => (st.settle > 0.5 ? V(x(H) - 1.4, 0.8, 4.0) : null), () => R("B बासी है: उसके ट्रांज़ैक्शन मेमपूल में लौट जाते हैं"), 'val'));
    ups.push(s => {
      st = M.forkAt(M.T(s, 'fork'));
      scaleIn(A, st.a * st.fade); scaleIn(la, st.a * st.fade); scaleIn(Bk, st.b * st.fade * (1 - 0.5 * st.settle)); scaleIn(lb, st.b * st.fade * (1 - st.settle)); scaleIn(N, st.next * st.fade); scaleIn(ln, st.next * st.fade);
      Bk.position.y = -0.8 * st.settle;
    });
  }

  // ---------- 4.5 an attacker catching up from z blocks behind: Nakamoto's odds ----------
  {
    const ox = ST.race, Bd = graphBoard(root, { at: [ox - 8, 0.4, -1], x: [0, 30], y: [0, 1], unit: [0.55, 7], grid: [2, 0.1], ticks: [5, 0.5], axes: true });
    const cg = asm('odds', root, { title: "हमलावर की संभावना", sub: "z ब्लॉक पीछे से कभी बराबरी करने की, हैश-पावर हिस्से q के अनुसार" });
    M.QS.forEach((q, i) => curve(Bd, cg, z => M.catchUp(q, Math.round(z)), 0, 30, { n: 600, pal: i ? 'red' : 'blue', name: `q = ${q}` }));
    const dg = asm('zdot', root, { title: "पुष्टिकरण", sub: "भुगतान वाले ब्लॉक के ऊपर बने ब्लॉक" });
    const ds = M.QS.map((q, i) => moved(dot(dg, { r: 0.15, pal: i ? 'red' : 'blue', name: `q = ${q}` })));
    let st = M.raceAt(0);
    labels.push(...Bd.tickLabels({ xName: "z, पीछे के ब्लॉक", yName: 'P(catch up)' }), mark("q = 10%", () => Bd.P(2, 0.3), 'val blue'), mark("q = 30%", () => Bd.P(9, 0.35), "val लाल"),
      live(() => Bd.P(Math.round(st.z), 0.9), () => `z = ${Math.round(st.z)}: ${M.QS.map(q => `${(100 * M.catchUp(q, Math.round(st.z))).toFixed(2)}%`).join(' · ')}`, 'val'));
    ups.push(s => { st = M.raceAt(M.T(s, 'race')); ds.forEach((d, i) => d.position.copy(Bd.P(Math.round(st.z), M.catchUp(M.QS[i], Math.round(st.z)), 0.1))); });
  }

  // ---------- 4.6 the subsidy halving every 210,000 blocks (left), and the supply it adds up to (right) ----------
  {
    const ox = ST.supply, E8 = 8, Bd = graphBoard(root, { at: [ox - 13, 0.4, -1], x: [0, E8], y: [0, 50], unit: [1.3, 0.14], grid: [1, 5], ticks: [2, 10], axes: true });
    const Bs = graphBoard(root, { at: [ox + 1.5, 0.4, -1], x: [0, E8], y: [0, 21], unit: [1.3, 0.333], grid: [1, 1], ticks: [2, 7], axes: true });
    const sg = asm('subsidy', root, { title: "ब्लॉक सब्सिडी", sub: "प्रति ब्लॉक नए सिक्के, हर 210,000 ब्लॉक के युग में आधे" });
    const br = bars(Bd, sg, E8, { pal: 'red', name: "सब्सिडी" });
    const tg = asm('total', root, { title: "कुल आपूर्ति", sub: `${M.supplyStr} सिक्कों के पास पहुँचती` });
    const tot = e => { const i = Math.min(M.ERAS.length - 1, Math.floor(e)), prev = i ? M.ERAS[i - 1].total : 0; return (prev + (M.ERAS[i].total - prev) * (e - i)) / M.SAT / 1e6; };
    curve(Bs, tg, tot, 0, E8, { pal: 'blue', name: "कुल सिक्के, मिलियन में" });
    const d = moved(dot(tg, { r: 0.14, pal: 'blue', name: "अभी की आपूर्ति" }));
    let st = M.supplyAt(0);
    const era = () => Math.min(E8 - 1, Math.floor(st.era));
    labels.push(...Bd.tickLabels({ xName: 'era', yName: "प्रति ब्लॉक सिक्के" }), ...Bs.tickLabels({ xName: 'era', yName: "कुल, मिलियन में" }),
      live(() => Bd.P(era() + 0.1, M.ERAS[era()].sub / M.SAT + 4), () => `${M.ERAS[era()].sub / M.SAT}`, "val लाल"),
      live(() => Bs.P(st.era, tot(st.era)).add(V(0.3, 0.6, 0)), () => `${tot(st.era).toFixed(2)} M`, 'val blue'));
    ups.push(s => { st = M.supplyAt(M.T(s, 'supply')); br.set(M.ERAS.slice(0, E8).map((e, i) => (i < st.era ? [i + 0.1, i + 0.9, e.sub / M.SAT] : null))); d.position.copy(Bs.P(st.era, tot(st.era), 0.1)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
