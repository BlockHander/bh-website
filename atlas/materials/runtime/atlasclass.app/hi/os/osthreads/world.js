// The figure: one scene per idea, spread along +x. Threads are blocks on lanes; shared data is a cell they both
// reach; a lock is a gate in front of the critical section; a buffer is a row of slots; a semaphore is a row of
// tokens (its count). Deadlock is two threads and two locks with holds and wants as rods.
// Color code: red is thread 1 or A (and the lost update, the spinning, the deadlock cycle); blue thread 2 or B (and
// the waiting that is correct: a thread asleep on a condition, a fixed order). Every moving thing runs on its scene's
// loop (model.js RUN).
import * as THREE from 'three';
import { V, mark, live, esc, arc, scaleIn, block, panel, listing, strip, bar, rod, setRod, part, box, cyl, shadeMat, chip } from '../os.js';
import * as M from './model.js';

export const ST = { threads: 0, race: 40, lock: 80, cv: 120, sem: 160, dead: 200 };
const tmp = V();

export function buildWorld(E) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one address space, two threads ----------
  {
    const ox = ST.threads, H = k => 0.1 + k * 0.32, x = ox - 1.6;
    const sg = asm('p_shared', root, { title: "हर थ्रेड द्वारा साझा", sub: M.SHARED.join(', ') });
    part(sg, box(2.0, 16 * 0.32 + 0.1, 1.5, 0.03), { pal: 'base', tone: 'faint', name: "एड्रेस स्पेस", pos: [x, H(8), 0], mat: shadeMat('base', { opacity: 0.3 }) });
    [['code', 0, 1, 'paper'], ['data', 1, 2, 'paper'], ['heap', 2, 4, 'paper']].forEach(([nm, a, b, p]) => part(sg, box(1.8, (b - a) * 0.32 - 0.04, 1.3, 0.02), { pal: p, tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [x, (H(a) + H(b)) / 2, 0] }));
    const og = asm('p_stacks', root, { title: "हर थ्रेड का एक स्टैक", sub: "हर थ्रेड के अपने कॉल और लोकल" });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'red', tone: 'mid', name: "थ्रेड 1 का स्टैक", pos: [x, (H(14) + H(16)) / 2, 0] });
    part(og, box(1.8, 2 * 0.32 - 0.04, 1.3, 0.02), { pal: 'blue', tone: 'mid', name: "थ्रेड 2 का स्टैक", pos: [x, (H(10) + H(12)) / 2, 0] });
    const tg = asm('p_twopcs', root, { title: "दो थ्रेड", sub: "हर एक के अपने रजिस्टर और प्रोग्राम काउंटर" });
    chip(tg, V(ox + 3.6, 0, -1.4), "कोर 1", { s: 1.0 }); chip(tg, V(ox + 3.6, 0, 1.6), "कोर 2", { s: 1.0 });
    const p1 = rod(tg, { r: 0.045, pal: 'red', tone: 'hi', name: "थ्रेड 1 का PC" }), p2 = rod(tg, { r: 0.045, pal: 'blue', tone: 'hi', name: "थ्रेड 2 का PC" });
    const s1 = rod(tg, { r: 0.03, pal: 'red', tone: 'mid', name: "थ्रेड 1 का SP" }), s2 = rod(tg, { r: 0.03, pal: 'blue', tone: 'mid', name: "थ्रेड 2 का SP" });
    labels.push(mark('code', V(x + 1.2, H(0.5), 0.8)), mark('data', V(x + 1.2, H(1.5), 0.8)), mark('heap', V(x + 1.2, H(3), 0.8)),
      mark("स्टैक 1", V(x + 1.2, H(15), 0.8), "vec red"), mark("स्टैक 2", V(x + 1.2, H(11), 0.8), "vec blue"),
      mark("थ्रेड 1", V(ox + 4.6, 0.6, -1.4), "vec red"), mark("थ्रेड 2", V(ox + 4.6, 0.6, 1.6), "vec blue"));
    ups.push(s => {
      const st = M.threadsAt(M.T(s, 'k_threads'));
      setRod(p1, V(ox + 3.0, 0.4, -1.4), V(x + 0.9, H(0.1 + 0.8 * st.pc1), -0.4)); setRod(p2, V(ox + 3.0, 0.4, 1.6), V(x + 0.9, H(0.1 + 0.8 * st.pc2), 0.4));
      setRod(s1, V(ox + 3.2, 0.5, -1.2), V(x + 0.9, H(14.4), -0.2)); setRod(s2, V(ox + 3.2, 0.5, 1.4), V(x + 0.9, H(10.4), 0.2));
    });
  }

  // ---------- 5.1 the race: counter++ interleaved ----------
  {
    const ox = ST.race, yA = 3.0, yB = 0.4;
    const ag = asm('p_t1', root, { title: "थ्रेड 1", sub: "counter = counter + 1" });
    const p1 = panel(ag, [ox - 5.2, yA + 0.6, 0], 5.6, 1.9, "थ्रेड 1");
    const bg = asm('p_t2', root, { title: "थ्रेड 2", sub: "counter = counter + 1" });
    const p2 = panel(bg, [ox - 5.2, yB + 0.6, 0], 5.6, 1.9, "थ्रेड 2");
    const cg = asm('p_counter', root, { title: "साझा काउंटर", sub: `${M.START} से शुरू; दो इन्क्रीमेंट से ${M.WANT} होना चाहिए` });
    const cell = part(cg, box(2.0, 1.2, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "counter (मेमोरी में)", pos: [ox + 4.6, 1.8, 0] });
    const tok = block(cg, "रास्ते में एक मान", 'red', [0.5, 0.36, 0.36]);
    let st = M.raceAt(0);
    const cur = () => M.STEPS[st.k - 1];
    const now = th => (st.k > 0 && cur().th === th ? cur().ins : -1);
    labels.push(...listing(M.ASM, p1.line(0, 0.5), { lh: 0.5, now: () => now(1) }), ...listing(M.ASM, p2.line(0, 0.5), { lh: 0.5, now: () => now(2) }),
      mark("थ्रेड 1", V(ox - 8.6, yA + 1.9, 0), "vec red"), mark("थ्रेड 2", V(ox - 8.6, yB + 1.9, 0), "vec blue"),
      live(() => V(ox - 1.7, yA + 0.8, 0.2), () => `eax = ${st.k && cur().eax1 !== null ? cur().eax1 : '—'}`, "val लाल"),
      live(() => V(ox - 1.7, yB + 0.8, 0.2), () => `eax = ${st.k && cur().eax2 !== null ? cur().eax2 : '—'}`, 'val blue'),
      live(() => V(ox + 4.1, 1.8, 0.8), () => `${st.k ? cur().mem : M.START}`, 'val'), mark('counter', V(ox + 3.9, 0.9, 1.0), 'mark'),
      live(() => st.k === M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `${M.FINAL}, ${M.WANT} नहीं: एक अपडेट खो गया`, "vec red"),
      live(() => st.k > 0 && st.k < M.ORDER.length ? V(ox + 2.6, 3.6, 0) : null, () => `चरण ${st.k}: थ्रेड ${cur().th}`, 'mark'));
    ups.push(s => {
      st = M.raceAt(M.T(s, 'k_race'));
      const c = st.k ? cur() : null; const y = c && c.th === 1 ? yA + 0.8 : yB + 0.8;
      tok.visible = !!c && c.ins !== 1 && st.fade > 0.05;
      if (c) { tok.position.set(c.ins === 0 ? ox + 1.2 : ox + 3.2, c.ins === 0 ? y : 1.8, 0.6); tok.material = shadeMat(c.th === 1 ? 'red' : 'blue'); }
      cell.material = shadeMat(st.k === M.ORDER.length ? 'red' : 'paper');
    });
  }

  // ---------- 5.2 a spin lock: A holds, B spins, A unlocks, B enters ----------
  {
    const ox = ST.lock;
    const kg = asm('p_csec', root, { title: "क्रिटिकल सेक्शन", sub: "साझा डेटा छूने वाला कोड: एक समय में एक थ्रेड" });
    part(kg, box(3.2, 0.16, 2.4, 0.03), { pal: 'base', tone: 'lo', name: "क्रिटिकल सेक्शन", pos: [ox + 1.4, 0.08, 0] });
    const lg = asm('p_lockflag', root, { title: "लॉक", sub: "एक फ़्लैग: 0 खाली, 1 रखा हुआ; एटॉमिक टेस्ट-एंड-सेट से सेट होता है" });
    const gate = part(lg, box(0.25, 1.8, 2.4, 0.03), { pal: 'ink', tone: 'mid', name: "लॉक" }); gate.userData.home = null;
    const cg = asm('p_tascode', root, { title: "टेस्ट-एंड-सेट", sub: "हार्डवेयर का एटॉमिक एक्सचेंज" });
    const pc = panel(cg, [ox - 5.6, 4.6, -1.6], 7.2, 4.4, "स्पिन लॉक कोड");
    const a = block(kg, "थ्रेड A", 'red', [0.8, 0.7, 0.8]), b = block(kg, "थ्रेड B", 'blue', [0.8, 0.7, 0.8]);
    let st = M.lockAt(0);
    labels.push(...listing(M.TAS, pc.line(0, 0.4), { lh: 0.4, now: () => (st.bSpin > 0.5 ? 6 : -1) }),
      live(() => V(ox - 0.6, 2.4, 0), () => `flag = ${M.holder(st) ? 1 : 0}`, 'val'),
      live(() => st.bSpin > 0.5 ? V(ox - 3.2, 1.4, 1.4) : null, () => "B स्पिन करता है: CPU जलाता है", "vec red"),
      live(() => M.holder(st) ? V(ox + 0.6, 1.4, 1.4) : null, () => `${M.holder(st)} के पास लॉक है`, 'mark'));
    ups.push(s => {
      st = M.lockAt(M.T(s, 'k_lock'));
      gate.position.set(ox - 0.3, 0.9 + (M.holder(st) ? 0 : 1.6), 0); gate.material = shadeMat(M.holder(st) ? 'ink' : 'base');
      const wait = V(ox - 2.4, 0.4, 0), inside = V(ox + 1.4, 0.4, 0), away = side => V(ox - 4.2, 0.4, side);
      a.position.copy(st.aIn > 0 ? tmp.lerpVectors(away(-0.8), inside, st.aIn) : away(-0.8));
      if (st.bIn > 0) b.position.copy(tmp.lerpVectors(wait, inside, st.bIn)); else b.position.copy(tmp.lerpVectors(away(0.8), wait, st.bSpin)).add(V(0, 0.12 * Math.abs(Math.sin(st.spin * Math.PI * 2)) * st.bSpin, 0));
      a.visible = st.aIn > 0.01 || st.bIn < 0.01; b.visible = true;
    });
  }

  // ---------- 5.3 a bounded buffer with condition variables ----------
  {
    const ox = ST.cv;
    const bg = asm('p_buffer', root, { title: "बाउंडेड बफ़र", sub: `${M.SLOTS} स्लॉट, प्रोड्यूसर और कंज़्यूमर द्वारा साझा` });
    const sl = strip(bg, { x0: ox - 1.65, y: 0.4, z: 0, n: M.SLOTS, w: 1.0, h: 0.7, d: 1.0, gap: 0.1, names: () => "बफ़र स्लॉट" });
    const pg = asm('p_producer', root, { title: "प्रोड्यूसर", sub: "put(): बफ़र भरा हो तो notFull पर प्रतीक्षा करता है" });
    const pr = part(pg, box(1.4, 1.0, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "प्रोड्यूसर", pos: [ox - 5.0, 0.5, 0] });
    const cg = asm('p_consumer', root, { title: "कंज़्यूमर", sub: "get(): खाली हो तो notEmpty पर प्रतीक्षा करता है" });
    const co = part(cg, box(1.4, 1.0, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "कंज़्यूमर", pos: [ox + 5.0, 0.5, 0] });
    const kg = asm('p_putcode', root, { title: 'put()', sub: "लॉक, भरा हो तो प्रतीक्षा, जोड़ो, सिग्नल, अनलॉक" });
    const pc = panel(kg, [ox - 1.0, 4.4, -1.6], 6.8, 3.6, 'put()');
    let st = M.cvAt(0);
    labels.push(...listing(M.PC_CODE, pc.line(0, 0.42), { lh: 0.42, now: () => (st.full ? 3 : -1) }),
      mark('producer', V(ox - 5.6, -0.3, 1.4), "vec red"), mark('consumer', V(ox + 4.4, -0.3, 1.4), "vec blue"),
      live(() => st.full ? V(ox - 6.4, 1.6, 0) : null, () => "भरा: notFull पर सोया", "vec red"),
      live(() => st.empty ? V(ox + 3.6, 1.6, 0) : null, () => "खाली: notEmpty पर सोया", "vec blue"),
      live(() => V(ox - 1.0, -0.4, 1.4), () => `count = ${Math.round(st.n)}`, 'val'));
    ups.push(s => {
      st = M.cvAt(M.T(s, 'k_cv'));
      for (let i = 0; i < M.SLOTS; i++) sl.set(i, i < Math.round(st.n) ? 'red' : null);
      pr.position.y = st.full ? 0.5 : 0.5 + 0.15 * Math.abs(Math.sin(st.flow * Math.PI)); co.position.y = st.empty ? 0.5 : 0.5 + 0.15 * Math.abs(Math.sin(st.flow * Math.PI + 1));
      pr.material = shadeMat(st.full ? 'dark' : 'red'); co.material = shadeMat(st.empty ? 'dark' : 'blue');
    });
  }

  // ---------- 5.4 a semaphore of 3 and five threads ----------
  {
    const ox = ST.sem, W = 14, end = Math.max(...M.SEMT.start) + M.HOLD, X = b => ox - W / 2 + b / end * W;
    const sg = asm('p_semval', root, { title: "सेमाफ़ोर", sub: `${M.SEM0} से शुरू: तीन कनेक्शन खाली` });
    const toks = Array.from({ length: M.SEM0 }, (_, i) => part(sg, cyl(0.38, 0.3, 32), { pal: 'blue', tone: 'mid', name: "एक खाली कनेक्शन", pos: [ox - 7.4 + i * 1.0, 5.4, 0] }));
    const tg = asm('p_workers', root, { title: `${M.WORKERS} थ्रेड`, sub: "हर एक sem_wait करता है, कनेक्शन इस्तेमाल करता है, फिर sem_post" });
    const rows = Array.from({ length: M.WORKERS }, (_, i) => ({ wait: bar(tg, `थ्रेड ${i + 1} इंतज़ार में`, 'red', { h: 0.42, d: 0.4 }), hold: bar(tg, `थ्रेड ${i + 1} के पास कनेक्शन`, 'blue', { h: 0.42, d: 0.4 }) }));
    part(tg, box(W + 1.2, M.WORKERS * 0.7 + 0.6, 0.08, 0.03), { pal: 'board', tone: 'faint', name: "समयरेखा", pos: [ox, 0.2 + M.WORKERS * 0.35, -0.5] });
    let st = M.semAt(0);
    const Y = i => 0.5 + (M.WORKERS - 1 - i) * 0.7;
    labels.push(...rows.map((_, i) => mark(`thread ${i + 1}`, V(X(0) - 1.6, Y(i), 0), 'tick')),
      ...Array.from({ length: end + 1 }, (_, b) => mark(`${b}`, V(X(b), -0.2, 0), 'tick')),
      live(() => V(ox - 7.6, 6.4, 0), () => `सेमाफ़ोर = ${M.semValue(st.beat)}`, 'val blue'),
      live(() => { const w = M.SEMT.start.findIndex((b, i) => st.beat >= i && st.beat < b); return w >= 0 ? V(X(st.beat) + 0.3, Y(w), 0.3) : null; }, () => "sem_wait में ब्लॉक्ड", "vec red"));
    ups.push(s => {
      st = M.semAt(M.T(s, 'k_sem'));
      rows.forEach((r, i) => { const b0 = i, b1 = M.SEMT.start[i]; r.wait.set(X(b0), X(Math.min(st.beat, b1)), Y(i), 0); r.hold.set(X(b1), X(Math.min(st.beat, b1 + M.HOLD)), Y(i), 0); });
      const v = M.semValue(st.beat); toks.forEach((tk, i) => { tk.visible = i < v; });
    });
  }

  // ---------- 5.5 deadlock: opposite orders make a cycle; one order fixes it ----------
  {
    const ox = ST.dead, L1 = V(ox - 2.4, 0.6, -2.2), L2 = V(ox + 2.4, 0.6, -2.2), T1 = V(ox - 2.4, 0.6, 2.2), T2 = V(ox + 2.4, 0.6, 2.2);
    const lg = asm('p_locks', root, { title: "दो लॉक", sub: "L1 और L2" });
    [L1, L2].forEach((p, i) => part(lg, cyl(0.7, 1.2, 6), { pal: 'paper', tone: 'mid', name: `लॉक L${i + 1}`, pos: p.toArray() }));
    const tg = asm('p_dthreads', root, { title: "दो थ्रेड", sub: "हर एक को दोनों लॉक चाहिए" });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'red', tone: 'mid', name: "थ्रेड 1", pos: T1.toArray() });
    part(tg, box(1.2, 1.2, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "थ्रेड 2", pos: T2.toArray() });
    const cg = asm('p_cycle', root, { title: "रखता है और इंतज़ार करता है", sub: "ठोस: रखता है; लाल: इंतज़ार करता है" });
    const h1 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "रखता है" }), h2 = rod(cg, { r: 0.06, pal: 'ink', tone: 'hi', name: "रखता है" });
    const w1 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "इंतज़ार करता है" }), w2 = rod(cg, { r: 0.06, pal: 'red', tone: 'hi', name: "इंतज़ार करता है" });
    let st = M.deadAt(0);
    labels.push(mark('L1', L1.clone().add(V(-0.3, 1.2, 0)), 'vec'), mark('L2', L2.clone().add(V(-0.3, 1.2, 0)), 'vec'),
      mark("थ्रेड 1", T1.clone().add(V(-0.7, -0.9, 1.0)), "vec red"), mark("थ्रेड 2", T2.clone().add(V(-0.7, -0.9, 1.0)), "vec blue"),
      live(() => V(ox - 7.6, 3.4, 0), () => (st.half ? "दोनों पहले लॉक L1 करते हैं" : "थ्रेड 2 पहले L2 लॉक करता है"), 'board'),
      live(() => (st.half === 0 && st.second > 0.9 ? V(ox - 1.4, 3.6, 0) : null), () => "एक चक्र: डेडलॉक", "vec red"),
      live(() => (st.half === 1 && st.done > 0.5 ? V(ox - 2.6, 3.6, 0) : null), () => "कोई चक्र नहीं: थ्रेड 1 खत्म करता है, फिर 2", "vec blue"));
    const off = (a, b, d) => { const n = V().subVectors(b, a).normalize(); return [a.clone().addScaledVector(n, d), b.clone().addScaledVector(n, -d)]; };
    const link = (r, a, b, u) => { const [p, q] = off(a, b, 0.9); setRod(r, p, tmp.lerpVectors(p, q, u)); r.visible = u > 0.02; };
    ups.push(s => {
      st = M.deadAt(M.T(s, 'k_dead'));
      if (st.half === 0) { link(h1, T1, L1, st.first); link(h2, T2, L2, st.first); link(w1, T1, L2, st.second); link(w2, T2, L1, st.second); }
      else { link(h1, T1, L1, st.first); link(w2, T2, L1, st.first); link(h2, T1, L2, st.second * (1 - st.done)); link(w1, T2, L1, 0); if (st.done > 0.5) { link(h1, T2, L1, st.done); link(w2, T2, L1, 0); } }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
