// The figure: poems, comparisons and a play as paper solids, one scene per page along +x. Colour code: red is what the
// page is about (the rhyme, the main subject and the traits that carry to it, the thing given human traits, an idiom's
// meaning, the line being read, the sound word); blue is the second thing (the comparison, the literal picture, the
// stage directions). A poem is a leaf whose bars are its real lines.
import * as THREE from 'three';
import { tile, slab, swarm, pawn, leaf, courier, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, arcAt, V } from '../ela.js';
import { part, cyl, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { stanza: [0, 0], simile: [30, 0], pers: [60, 0], idiom: [90, 0], stage: [120, 0], sound: [150, 0] };
const T1 = V(), T2 = V();
const TORUS = R => new THREE.TorusGeometry(R, 0.05, 8, 96);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 3.1 a poem as a leaf: two stanzas; each rhyming pair is linked in turn ----------
  {
    const [cx, cy] = SPOT.stanza;
    const g = asm('stPoem', root, { title: "“My Shadow”", sub: "Stevenson, 1885: dua rangkap, setiap satu empat baris" });
    const lf = leaf(g, M.SHADOW.map(l => l.length), { pos: [cx - 1, cy - 3, 0], width: 6.4, gap: 0.62, name: "“My Shadow”", lineName: i => `“${M.SHADOW[i]}”` });
    const rh = asm('stRhymes', root, { title: "Rima", sub: M.RHYMES.map(r => r[2]).join(', ') });
    const links = M.RHYMES.map(r => courier(rh, `Rhyme: ${r[2]}`, { r: 0.04 }));
    labels.push(mark('stanza 1', () => lf.left(1).add(V(-1, 0, 0)), 'board'), mark("rangkap 2", () => lf.left(6).add(V(-1, 0, 0)), 'board'));
    M.RHYMES.forEach((r, i) => labels.push(live(() => M.rhymeK(now, i) > 0.9 ? lf.at(r[0]).add(V(1.1, -0.3, 0)) : null, () => r[2], "vec red")));
    ups.push(c => M.RHYMES.forEach((r, i) => {
      const k = M.rhymeK(c, i); lf.mark(r[0], k > 0.05 ? 'red' : 'paper'); lf.mark(r[1], k > 0.05 ? 'red' : 'paper');
      links[i].set(lf.at(r[0]), lf.at(r[1]), 0, 0.9, k);
    }));
  }

  // ---------- 3.2 simile: traits leave the rubber ball; the ones that fit carry over to the shadow ----------
  {
    const [cx, cy] = SPOT.simile, S = M.SIMILE, CX = cx - 4, MX = cx + 4;
    const cs = asm('smComp', root, { title: S.comp, sub: "benda yang dibandingkan dengan bayang-bayang" });
    slab(cs, 3, 1.6, 1.6, [CX, cy - 1.6, 0], { pal: 'blue', name: S.comp });
    const ms = asm('smMain', root, { title: S.main, sub: "perkara yang diperkatakan oleh perbandingan itu" });
    slab(ms, 3, 1.6, 1.6, [MX, cy - 1.6, 0], { pal: 'red', name: S.main });
    const tr = asm('smTraits', root, { title: "Sifat", sub: "yang sesuai dibawa bersama" });
    const go = swarm(tr, TOKEN, 4, { pal: 'red', tone: 'hi', name: "Sifat yang berpindah", o: [cx, cy, 0] }), st = swarm(tr, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "Satu sifat yang tidak dibawa", o: [cx, cy, 0] });
    const P = S.traits.map(() => V()), A = i => V(CX - 0.9, cy + 1.6 - 0.75 * i, 0.8), B = i => V(MX - 0.9, cy + 1.6 - 0.75 * i, 0.8), Mid = i => V(cx - 1, cy + 1.6 - 0.75 * i, 1);
    ups.push(c => { go.begin(); st.begin(); S.traits.forEach(([, fit], i) => { const k = M.traitK(c, i); if (fit) { arcAt(A(i), B(i), 1, 0.8, k, P[i]); go.put(P[i].x, P[i].y, P[i].z); } else { arcAt(A(i), Mid(i), 0.6, 0.6, Math.sin(Math.PI * k), P[i]); st.put(P[i].x, P[i].y, P[i].z); } }); go.end(); st.end(); });
    S.traits.forEach(([t, fit], i) => labels.push(live(() => P[i].clone().add(V(0.3, 0, 0)), () => fit && M.traitK(now, i) > 0.95 ? `<span style="color: var(--red)">${t}</span>` : t, 'board')));
    labels.push(mark(S.comp, () => V(CX, cy - 2.8, 1)), mark(S.main, () => V(MX, cy - 2.8, 1)), mark("“like”: simile", () => V(cx, cy - 1.6, 0.6), "vec grey"));
  }

  // ---------- 3.3 personification: a car takes on a human shape as it coughs and groans ----------
  {
    const [cx, cy] = SPOT.pers;
    const g = asm('psCar', root, { title: M.PERS.thing, sub: "benda yang diberi perbuatan manusia" });
    slab(g, 4.2, 1.2, 2, [cx - 1, cy - 1.8, 0], { pal: 'paper', name: "Kereta" });
    slab(g, 2.4, 0.9, 1.8, [cx - 1.3, cy - 0.75, 0], { pal: 'paper', name: "Kereta" });
    for (const x of [-2.3, 0.3]) part(g, cyl(0.45, 0.3, 28), { pal: 'dark', tone: 'mid', name: "Sebuah roda", pos: [cx + x, cy - 2.4, 1.05], rot: [Math.PI / 2, 0, 0] });
    const hm = asm('psHuman', root, { title: "Perbuatan manusia", sub: M.PERS.human.join(', ') });
    const B = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), Hd = new THREE.SphereGeometry(0.13, 16, 12);
    const body = part(hm, B, { pal: 'red', tone: 'mid', name: "Apa yang dilakukan oleh seseorang", pos: [cx - 1.1, cy + 0.9, 0], mat: fader('red', 0) }), head = part(hm, Hd, { pal: 'red', tone: 'mid', name: "Apa yang dilakukan oleh seseorang", pos: [cx - 1.1, cy + 1.88, 0], mat: fader('red', 0) });
    body.scale.setScalar(3.4); head.scale.setScalar(3.4); body.userData.home = head.userData.home = null;
    ups.push(c => { const k = M.pers3(c); setFade(body, 0.75 * k); setFade(head, 0.75 * k); });
    M.PERS.human.forEach((w, i) => labels.push(live(() => M.pers3(now) > 0.3 + 0.2 * i ? V(cx + 2.4, cy + 1.4 - 0.7 * i, 0.4) : null, () => w, "vec red")));
  }

  // ---------- 3.4 idioms: a pointer swings from the literal picture to the meaning ----------
  {
    const [cx, cy] = SPOT.idiom, I = M.IDIOMS[0];
    const sy = asm('idSaying', root, { title: "Idiom itu", sub: I.say });
    tile(sy, labels, I.say, { pos: [cx - 4, cy, 0], w: 5.2 });
    const lt = asm('idLiteral', root, { title: "Gambaran harfiah", sub: I.literal });
    tile(lt, labels, I.literal, { pal: 'blue', pos: [cx + 3.6, cy + 1.8, 0], w: 5.4 });
    const mn = asm('idMeaning', root, { title: "Maksudnya", sub: I.means });
    tile(mn, labels, I.means, { pal: 'red', pos: [cx + 3.6, cy - 1.8, 0], w: 5.4 });
    const ptr = arrow(mn, 'ink', { r: 0.05, head: 0.4, headR: 0.17, name: "Bacaan" });
    ups.push(c => { const k = M.swing4(c), A = T1.set(cx - 1.3, cy, 0.3), Bp = T2.set(cx + 0.8, lerp(cy + 1.8, cy - 1.8, k), 0.3); setArrow(ptr, A, Bp.clone().sub(A)); });
    labels.push(live(() => V(cx, cy + 3.4, 0), () => M.swing4(now) > 0.5 ? "maksudnya" : "apa yang dikatakan oleh perkataan itu", 'vec'));
  }

  // ---------- 3.5 drama: a script read line by line, and the stage it happens on ----------
  {
    const [cx, cy] = SPOT.stage;
    const sc = asm('drScript', root, { title: "Skrip", sub: "senarai pelakon, latar, arahan pentas, dialog" });
    const lf = leaf(sc, M.SCRIPT.map(([, t]) => t.length), { pos: [cx - 4.6, cy - 2.6, 0], width: 4.6, gap: 0.62, name: "Skrip", lineName: i => M.SCRIPT[i][1] });
    M.SCRIPT.forEach(([kind, t], i) => labels.push(mark(kind, () => lf.left(i).add(V(-0.3, 0, 0)), 'tick')));
    const st = asm('drStage', root, { title: "Pentas", sub: M.SCRIPT[2][1] });
    slab(st, 6, 0.5, 3.4, [cx + 3.4, cy - 2.4, 0], { pal: 'base', name: "Pentas" });
    const mia = pawn(st, { pal: 'paper', name: "Mia", pos: [cx + 2.3, cy - 2.15, 0.3], s: 2.4 });
    pawn(st, { pal: 'paper', name: "Jun", pos: [cx + 4.6, cy - 2.15, -0.3], s: 2.4 });
    labels.push(mark('MIA', () => V(cx + 2.3, cy - 2.75, 1.9)), mark('JUNE', () => V(cx + 4.6, cy - 2.75, 1.9)));
    ups.push(c => {
      const k = M.line5(c); M.SCRIPT.forEach(([kind], i) => lf.mark(i, i === k ? 'red' : kind === 'direction' || /\(/.test(M.SCRIPT[i][1]) && kind === 'dialogue' ? 'blue' : 'paper'));
      mia.scale.set(2.4, 2.4 * (1 - 0.35 * M.kneel5(c)), 2.4);
    });
  }

  // ---------- 3.6 sound words: a sound word sends ripples out across the page ----------
  {
    const [cx, cy] = SPOT.sound;
    const g = asm('snWord', root, { title: "Onomatopeia", sub: "perkataan yang berbunyi seperti benda yang dinamakannya" });
    tile(g, labels, () => M.word6(now), { pal: 'red', pos: [cx, cy, 0.2], w: 2.6, name: "Satu perkataan bunyi" });
    const rp = asm('snRipples', root, { title: "Bunyi itu", sub: "merebak keluar daripada perkataan itu" });
    const rings = [0, 1, 2].map(i => { const m = part(rp, TORUS(1), { pal: 'red', tone: 'lo', name: "Bunyi yang merebak", pos: [cx, cy, 0], mat: fader('red', 0) }); m.userData.home = null; return m; });
    ups.push(c => rings.forEach((m, i) => { const k = M.ring6(c, i); m.scale.setScalar(1.6 + 3.4 * k); setFade(m, 0.7 * (1 - k)); }));
    M.IMAGERY.forEach(([sense, words], i) => labels.push(mark(`${sense}: ${words}`, () => V(cx + 5.4, cy + 1.5 - 1 * i, 0), 'board')));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
