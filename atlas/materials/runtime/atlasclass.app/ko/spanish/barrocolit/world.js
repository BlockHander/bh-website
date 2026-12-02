// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The century is a map and
// a timeline; sonnets stand as leaves of bars in their four stanzas (../verso.js), lines of verse as rows of syllable
// blocks; Don Quijote's world is paper solids (books, a horse, windmills, nested frames); the Burlador plays on a stage.
// Colour code: red is what the page is about (Spain's empire, the decay in Góngora's last line, the signs of death,
// the blamed woman, the madness and the giants, Cide Hamete, Don Juan); blue the second thing (New Spain, Garcilaso and
// the lady's beauty, the men, Sancho's plain sight, Alonso Quijano el Bueno, the stone guest's justice, the thesis).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { verso, estrofas, lazo, escenario } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, sonnets: 44, gongora: 84, quevedo: 124, sorjuana: 164, books: 204, molinos: 244, marcos: 284, muerte: 324, burlador: 364, ensayo: 404 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V(), T2 = V(), LEFT = V(-1, 0, 0);
const CONE = new THREE.ConeGeometry(0.5, 1, 20);
const clamp01 = x => Math.min(Math.max(x, 0), 1);
// a polyline as a function of t in 0..1 (by length)
const path = pts => {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return (t, out) => { const d = clamp01(t) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); };
};
// a horse (or Sancho's ass, smaller): body, neck, head, four legs; a Group standing on y = 0, facing +x
function horse(parent, { pal = 'paper', name = "Rocinante", s = 1 } = {}) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  part(g, box(1.3, 0.42, 0.42, 0.08), { pal, name, pos: [0, 0.95, 0] });
  part(g, box(0.24, 0.6, 0.22, 0.05), { pal, name, pos: [0.62, 1.28, 0], rot: [0, 0, -0.5] });
  part(g, box(0.42, 0.2, 0.2, 0.05), { pal, name, pos: [0.86, 1.5, 0] });
  for (const [dx, dz] of [[-0.5, -0.14], [-0.5, 0.14], [0.5, -0.14], [0.5, 0.14]]) part(g, cyl(0.05, 0.78, 8), { pal: 'dark', name, pos: [dx, 0.39, dz] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Spain and New Spain, the fleet between them, the century's works on a timeline ----------
  {
    const X = ST.map;
    const map = hexMap(root, 'atlantic', { at: [X + 2, 0, -1], width: 30, crop: [-112, 8, 6, 48] });
    const sp = map.layer(asm('spain', root, { title: 'Spain', sub: "마드리드의 궁정, 인디아스의 항구 세비야" }), { pal: 'red', name: 'Spain', where: t => t.country === 'Spain' });
    const ns = map.layer(asm('nueva', root, { title: "뉴스페인", sub: "멕시코시티에서 다스리던 부왕령" }), { pal: 'blue', name: "뉴스페인", where: t => ['Mexico', "과테말라"].includes(t.country) });
    const fl = asm('flota', root, { title: "인디아스 함대", sub: "세비야에서 베라크루스까지 은을 싣고 왕복" });
    const fleet = map.growRoute(fl, M.FLOTA, { pal: 'ink', r: 0.06, lift: 0.1, name: "함대의 항로(개략도)" });
    const pg = asm('places', root, { title: "장소들", sub: M.PLACES.map(p => p.name).join(', ') });
    const pins = M.PLACES.map(p => map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.4 }));
    const tg = asm('century', root, { title: "그 세기의 작품들", sub: `${M.SPAN[0]}–${M.SPAN[1]}, 공고라에서 소르 후아나까지` });
    const TL = timeline(tg, { at: [X, 0, 3.2], from: M.SPAN[0], to: M.SPAN[1], width: 20, step: 10, label: 20, name: "17세기" });
    const bars = M.WORKS.map(w => block(tg, w.who === 'Sor Juana' ? 'blue' : 'red', `${w.what} (${w.y})`));
    let p = M.mapU(0);
    labels.push(...TL.tickLabels(), ...M.PLACES.map((pl, i) => mark(pl.name, () => pins[i].top().add(V(0.3, 0.3, 0)), "mark lbl")),
      mark("España", () => map.P(-4, 43, 0.6), "vec red lbl"), mark("Nueva España", () => map.P(-104, 25, 0.6), "vec blue lbl"),
      ...M.WORKS.map((w, i) => live(() => p.works * M.WORKS.length > i + 0.6 && p.out < 0.5 ? TL.X(w.y, 0.4 + 0.75 * (i % 3)).add(V(0.1, 0.5, 0)) : null, () => `${w.who}, ${w.y}`, 'tick')),
      live(() => p.fleet > 0.2 && p.fleet < 0.99 ? fleet.at(p.fleet).add(V(0, 0.5, 0)) : null, () => "la flota", "mark lbl"));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map')); const o = 1 - p.out;
      sp.all(p.spain * o); ns.all(p.nueva * o); map.flush();
      fleet.set(p.fleet * o);
      M.WORKS.forEach((w, i) => { const g = clamp01(p.works * M.WORKS.length - i) * o, x = TL.X(w.y).x, h = 0.25 + 0.75 * (i % 3); bars[i].visible = g > 0.01; place(bars[i], x - 0.12, x + 0.12, 0.08, 0.08 + h * g, 3.1, 3.3); });
    });
  }

  // ---------- Garcilaso XXIII and Góngora CLXVI: the same carpe diem, two endings ----------
  {
    const X = ST.sonnets, GX = X - 5.2, OX = X + 5.2;
    const ga = asm('garcilaso', root, { title: "가르실라소, Soneto XXIII", sub: "르네상스: “coged de vuestra alegre primavera / el dulce fruto”" });
    const G = estrofas(ga, M.SONNET, M.GARCILASO.map(l => l.length), { pos: [GX, 0, 0], width: 4.4, gap: 0.36, lineName: i => `“${M.GARCILASO[i]}”`, name: "가르실라소의 소네트" });
    const go = asm('gongorasonnet', root, { title: "공고라, Soneto CLXVI", sub: "바로크: “goza cuello, cabello, labio, y frente”" });
    const O = estrofas(go, M.SONNET, M.GONGORA.map(l => l.length), { pos: [OX, 0, 0], width: 4.4, gap: 0.36, lineName: i => `“${M.GONGORA[i]}”`, name: "공고라의 소네트" });
    const rh = asm('rimas', root, { title: "각운", sub: `${M.RHYME.garcilaso} · ${M.RHYME.gongora}` });
    // the quatrains' rhymes, ABBA ABBA: an arc for each pair of matching lines, on the left of each leaf
    const PAIRS = [[0, 3], [1, 2], [4, 7], [5, 6]];
    const gl = PAIRS.map(() => lazo(rh, { pal: 'blue', name: "각운 하나" })), ol = PAIRS.map(() => lazo(rh, { pal: 'red', name: "각운 하나" }));
    const en = asm('endings', root, { title: "어미", sub: "녹아 없어질 눈, 또는 아무것도 아님" });
    const snow = block(en, 'blue', "“cubra de nieve la hermosa cumbre”: 겨울, 그리고 다시 봄");
    const nada = block(en, 'red', "“en tierra, en humo, en polvo, en sombra, en nada”");
    let p = M.sonnetsU(0);
    labels.push(mark("가르실라소 · 1530년대경", () => V(GX - 2.6, G.height + 0.5, 0), 'board'), mark("공고라 · 1582", () => V(OX - 2.6, O.height + 0.5, 0), 'board'),
      live(() => p.g > 0.5 && p.out < 0.5 ? G.at(8).add(V(0.3, 0, 0)) : null, () => '“coged”', "vec blue"),
      live(() => p.o > 0.5 && p.out < 0.5 ? O.at(8).add(V(0.3, 0, 0)) : null, () => '“goza”', "vec red"),
      live(() => p.end > 0.5 && p.out < 0.5 ? V(GX, -0.9, 1.6) : null, () => "장미는 시들고, 봄은 돌아온다", "vec blue"),
      live(() => p.end > 0.5 && p.out < 0.5 ? V(OX, -0.9, 1.6) : null, () => "desengaño: “en nada”", "vec red"));
    ups.push(s => {
      p = M.sonnetsU(M.U(s, 'sonnets')); const o = 1 - p.out;
      M.GARCILASO.forEach((_, i) => G.mark(i, p.g * o * 14 > i + 0.5 ? (i === 8 || i === 9 ? 'blue' : 'base') : 'paper'));
      M.GONGORA.forEach((_, i) => O.mark(i, p.o * o * 14 > i + 0.5 ? (i === 8 || i === 13 ? 'red' : 'base') : 'paper'));
      PAIRS.forEach(([a, b], k) => { gl[k].set(G.left(a), G.left(b), 0.35 + 0.2 * (k % 2), clamp01(p.g * o * 2 - k * 0.3), LEFT); ol[k].set(O.left(a), O.left(b), 0.35 + 0.2 * (k % 2), clamp01(p.o * o * 2 - k * 0.3), LEFT); });
      const e = p.end * o;
      snow.visible = e > 0.01; place(snow, GX - 1.2, GX + 1.2, -0.6, -0.6 + 0.5 * e + 0.001, 0.4, 1.4);
      const n = smooth(0, 0.3, e) * (1 - smooth(0.5, 1, e));   // grows, then shrinks to nothing
      nada.visible = n > 0.01; place(nada, OX - 1.2 * n, OX + 1.2 * n, -0.6, -0.6 + 0.5 * n + 0.001, 0.9 - 0.5 * n, 0.9 + 0.5 * n);
    });
  }

  // ---------- Góngora: four beauties outshine four treasures; then everything falls to "nada" ----------
  {
    const X = ST.gongora;
    const la = asm('dama', root, { title: "여인", sub: "cabello, frente, labio, cuello: 저마다 겨루기에서 이긴다" });
    const her = M.PAIRS.map(p => block(la, 'blue', `그녀의 ${p.her}`));
    const tr = asm('tesoros', root, { title: "그녀가 빛으로 압도하는 보물들", sub: "oro, lilio, clavel, cristal" });
    const things = M.PAIRS.map(p => block(tr, 'paper', `패배한 ${p.thing}`));
    const gr = asm('gradacion', root, { title: "gradación", sub: "“en tierra, en humo, en polvo, en sombra, en nada”" });
    const steps = M.NADA.map(w => block(gr, 'red', `“${w}”`));
    const ve = asm('endecasilabo', root, { title: "마지막 행의 음절 세기", sub: "열한 음절, 짝수 음절에 강세" });
    const Vv = verso(ve, M.LAST_SYL.length, { pos: [X - 4.6, 0, 3.4], w: 0.62, gap: 0.2, stress: M.LAST_STRESS, name: i => `${i + 1}번째 음절: “${M.LAST_SYL[i]}”` });
    M.LAST_STRESS.forEach(k => Vv.mark(k - 1, 'red'));
    const cx = i => X - 5.4 + i * 3.6, sx = i => X - 6 + i * 3;
    let p = M.gongoraU(0);
    labels.push(...M.PAIRS.map((pr, i) => live(() => p.pairs > i + 0.6 && p.fall < 0.5 && p.out < 0.5 ? V(cx(i) - 0.5, 3.1, 0) : null, () => `${pr.her} &gt; ${pr.thing}`, 'tick')),
      ...M.NADA.map((w, i) => live(() => p.fall > i + 0.4 && p.out < 0.5 ? V(sx(i), 2.6 - 0.45 * i, -2.2) : null, () => `en ${w}`, i === 4 ? "vec red" : 'tick')),
      ...M.LAST_SYL.map((sy, i) => mark(sy, () => Vv.at(i).add(V(0, 0.25, 0)), 'tick')),
      mark('endecasílabo', () => Vv.at(0).add(V(-2.6, 0.2, 0)), 'board'));
    ups.push(s => {
      p = M.gongoraU(M.U(s, 'gongora')); const o = 1 - p.out, f = clamp01(p.fall / M.NADA.length);
      M.PAIRS.forEach((_, i) => {
        const g = clamp01(p.pairs - i) * o, k = (1 - f) * g, x = cx(i);
        her[i].visible = k > 0.01; place(her[i], x - 0.55, x + 0.05, 0, 2.4 * k + 0.001, -0.3, 0.3);
        things[i].visible = k > 0.01; place(things[i], x + 0.2, x + 0.8, 0, 1.3 * k + 0.001, -0.3, 0.3);
      });
      M.NADA.forEach((_, i) => { const g = clamp01(p.fall - i) * o, h = (i === M.NADA.length - 1 ? 0.06 : 2.2 * (1 - i / M.NADA.length)) * g; steps[i].visible = h > 0.01; place(steps[i], sx(i) - 0.7, sx(i) + 0.7, 0, h + 0.001, -2.6, -1.8); });
    });
  }

  // ---------- Quevedo, Salmo XVII: walls, field, house, sword; every one a reminder of death ----------
  {
    const X = ST.quevedo, SX = i => X - 7.5 + i * 5;
    const lf = asm('salmo', root, { title: "Salmo XVII", sub: "케베도, Heráclito cristiano (1613)" });
    const L = estrofas(lf, M.SONNET, M.QUEVEDO.map(l => l.length), { pos: [X - 13.5, 0, -1], width: 5, gap: 0.34, lineName: i => `“${M.QUEVEDO[i]}”`, name: "소네트" });
    const mu = asm('muros', root, { title: "Los muros de la patria", sub: "“si un tiempo fuertes, ya desmoronados”" });
    const walls = [0, 1, 2].map(k => block(mu, 'paper', "허물어져 가는 조국의 성벽"));
    const ca = asm('campo', root, { title: "El campo", sub: "“vi que el sol bebía / los arroyos del hielo desatados”" });
    const sun = dot(ca, { r: 0.42, pal: 'paper', name: "태양" }); sun.userData.home = null;
    const brook = block(ca, 'blue', "녹은 얼음의 물줄기, 해가 마셔 버린다");
    const cs = asm('casa', root, { title: "Mi casa", sub: "“mi báculo más corvo y menos fuerte”" });
    slab(cs, 1.8, 1.4, 1.6, [SX(2), 0.7, 0], { pal: 'paper', tone: 'lo', name: "집, “de anciana habitación … despojos”" });
    part(cs, CONE, { pal: 'base', tone: 'lo', name: "지붕", pos: [SX(2), 1.85, 0] }).scale.set(2.6, 0.9, 2.4);
    const staff = rod(cs, { pal: 'dark', r: 0.05, name: "휘어지는 지팡이" });
    const es = asm('espada', root, { title: "Mi espada", sub: "“Vencida de la edad sentí mi espada”" });
    const sword = new THREE.Group(); es.add(sword);
    part(sword, box(0.1, 1.6, 0.04, 0.01), { pal: 'paper', name: "칼", pos: [0, 0.8, 0] }); part(sword, box(0.5, 0.08, 0.08, 0.02), { pal: 'dark', name: "칼자루", pos: [0, 0.05, 0] });
    const sp = asm('speaker', root, { title: "화자", sub: "성벽에서 자기 손으로 걸어 들어간다" });
    const man = pawn(sp, { name: "화자" });
    const de = asm('muerte', root, { title: "Recuerdo de la muerte", sub: "“y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”" });
    const toks = swarm(de, TOKEN, M.STATIONS.length, { pal: 'red', tone: 'hi', name: "죽음을 일깨우는 것", o: [X, 2.5, 0], r: 10 });
    const big = block(de, 'red', "La muerte");
    const walk = path([V(SX(0) + 1.2, 0, 1.4), V(SX(1), 0, 1.6), V(SX(2), 0, 1.6), V(SX(3) - 0.6, 0, 1.4)]);
    let p = M.quevedoU(0);
    labels.push(...M.STATIONS.map((st, i) => mark(st.where, () => V(SX(i), -0.6, 2.6), 'board')),
      ...M.STATIONS.map((st, i) => live(() => p.walk > i + 0.7 && p.out < 0.5 ? V(SX(i), 3.2 + 0.8 * (i % 2), 0) : null, () => st.sign, 'mark')),
      live(() => p.death > 0.5 && p.out < 0.5 ? V(X + 1, 5.6, 1) : null, () => "“recuerdo de la muerte”", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'quevedo'); p = M.quevedoU(M.U(s, 'quevedo')); const o = 1 - p.out, w = p.walk;
      const k0 = clamp01(w) * o, k1 = clamp01(w - 1) * o, k2 = clamp01(w - 2) * o, k3 = clamp01(w - 3) * o;
      walls.forEach((m, j) => { const h = 2.2 - (j === 1 ? 1.4 : 0.8) * k0; place(m, SX(0) - 1.6 + j * 1.1, SX(0) - 0.7 + j * 1.1, 0, h, -0.3, 0.3); });
      sun.position.set(SX(1), 3.2 - 0.6 * k1, -0.6);
      place(brook, SX(1) - 1.4, SX(1) + 1.4, 0, 0.06, 0.2, 0.2 + 0.8 * (1 - 0.85 * k1));
      // the staff bows: its top leans out as the walk passes the house
      setRod(staff, V(SX(2) + 1.3, 0, 0.9), V(SX(2) + 1.3 + 0.5 * k2, 1.3 - 0.25 * k2, 0.9));
      sword.position.set(SX(3), 0, 0); sword.rotation.z = -1.2 * k3;
      walk(w / M.STATIONS.length * o, T1); man.position.copy(T1); man.rotation.y = -0.4;
      M.QUEVEDO.forEach((_, i) => { const st = M.STATIONS.findIndex(x => x.line === i); L.mark(i, st >= 0 && w > st + 0.7 ? 'red' : i === 13 && p.death > 0.5 ? 'red' : 'paper'); });
      toks.begin();
      M.STATIONS.forEach((_, i) => { const g = clamp01(w - i - 0.6) * o; if (g > 0.02) { arcAt(V(SX(i), 2.6, 0), V(X + 1, 4.4, 1), 0, 0, p.death, T2); toks.put(T2.x, T2.y + 0.1 * Math.sin(TAU * c / 4 + i), T2.z, 1.6 * (1 - p.death)); } });
      toks.end();
      const d = p.death * o; big.visible = d > 0.01; place(big, X + 1 - 0.5 * d, X + 1 + 0.5 * d, 4.4 - 0.5 * d, 4.4 + 0.5 * d, 1 - 0.5 * d, 1 + 0.5 * d);
    });
  }

  // ---------- Sor Juana: the line counted; the scale that always tips against her ----------
  {
    const X = ST.sorjuana, BX = X + 2.4;
    const ve = asm('octosilabo', root, { title: "octosílabo의 음절 세기", sub: "“Hombres necios que acusáis”: 7음절 + 1(aguda)" });
    const Vv = verso(ve, M.LINE1_SYL.length, { pos: [X - 8.4, 0, 2.4], w: 0.62, gap: 0.2, stress: M.LINE1_STRESS, name: i => i === 7 ? "강세로 끝나는 행(aguda)이 더 세는 음절" : `${i + 1}번째 음절: “${M.LINE1_SYL[i]}”` });
    Vv.mark(7, 'blue'); Vv.mark(6, 'red');
    const ba = asm('balanza', root, { title: "이중 잣대", sub: "“con desigual nivel”" });
    part(ba, cyl(0.12, 3.2, 12), { pal: 'dark', name: "기둥", pos: [BX, 1.6, 0] });
    slab(ba, 2.4, 0.2, 1.4, [BX, 0.1, 0], { pal: 'base', tone: 'lo', name: "밑면" });
    const beam = new THREE.Group(); beam.position.set(BX, 3.3, 0); ba.add(beam);
    part(beam, box(7, 0.14, 0.2, 0.03), { pal: 'paper', name: "저울대" });
    const pans = [-1, 1].map(sd => { const g = new THREE.Group(); ba.add(g); part(g, cyl(1.1, 0.1, 28), { pal: 'paper', name: sd < 0 ? "남자들의 저울 접시" : "여자의 저울 접시" }); return g; });
    const wires = [0, 1].map(() => rod(ba, { pal: 'dark', r: 0.02, name: "끈" }));
    const mn = asm('hombres', root, { title: "Los hombres necios", sub: "“sin ver que sois la ocasión / de lo mismo que culpáis”" });
    const men = pawns(mn, 3, { pal: 'blue', name: "비난하는 남자들" });
    const wo = asm('mujer', root, { title: "La mujer", sub: "“si no os admite, es ingrata, / y si os admite, es liviana”" });
    const woman = pawn(wo, { pal: 'red', name: "어느 쪽으로든 비난받는 여자" });
    let p = M.sorU(0), tilt = 0;
    labels.push(...M.LINE1_SYL.map((sy, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? Vv.at(i).add(V(0, 0.25, 0)) : null, () => sy, 'tick')),
      mark('octosílabo', () => Vv.at(0).add(V(-2.2, 0.2, 0)), 'board'),
      live(() => p.tip > 0.5 && p.back < 0.5 ? V(BX + 1.2, 5.2, 0) : null, () => "“ingrata” · “liviana”", "vec red"),
      live(() => p.back > 0.5 && p.out < 0.5 ? V(BX - 4.5, 5.2, 0) : null, () => "“¿Cuál mayor culpa ha tenido…?”", "vec blue"));
    ups.push(s => {
      p = M.sorU(M.U(s, 'sorjuana')); const o = 1 - p.out;
      Vv.show(Math.min(Math.floor(p.count * o + 0.5), M.LINE1_SYL.length));
      tilt = 0.32 * (p.tip - 2 * p.back) * o;   // down on her side; Sor Juana's questions turn it on the men
      beam.rotation.z = -tilt;
      [-1, 1].forEach((sd, i) => {
        const ex = BX + sd * 3.2 * Math.cos(tilt), ey = 3.3 - sd * 3.2 * Math.sin(tilt);
        pans[i].position.set(ex, ey - 1.6, 0); setRod(wires[i], V(ex, ey, 0), V(ex, ey - 1.6, 0));
      });
      men.begin(); for (let k = 0; k < 3; k++) men.put(pans[0].position.x - 0.6 + 0.6 * k, pans[0].position.y + 0.05, -0.2 + 0.2 * (k % 2), 0.8); men.end();
      woman.position.copy(pans[1].position).add(V(0, 0.05, 0)); woman.scale.setScalar(0.9);
    });
  }

  // ---------- Don Quijote I.1: the reader, the books, the knight he makes of himself ----------
  {
    const X = ST.books;
    const st = asm('estudio', root, { title: "이달고의 집", sub: "“En un lugar de la Mancha…”" });
    slab(st, 10, 0.2, 6, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "바닥" });
    slab(st, 2.4, 0.9, 1.4, [X - 2.4, 0.45, 0], { pal: 'paper', tone: 'lo', name: "표" });
    const bk = asm('libros', root, { title: "Los libros de caballerías", sub: "책을 사려고 “muchas hanegas de tierra de sembradura”를 팔았다" });
    const books = Array.from({ length: M.BOOKS }, (_, i) => block(bk, i % 4 === 0 ? 'red' : 'paper', "기사도 책 한 권"));
    const hd = asm('hidalgo', root, { title: "이달고", sub: `약 ${M.QUIJOTE.age}, “seco de carnes, enjuto de rostro”` });
    const sane = pawn(hd, { name: "책 읽는 알론소 키하노", pos: [X - 0.4, 0, 0.4] });
    const mad = pawn(hd, { pal: 'red', name: "Don Quijote de la Mancha", pos: [X - 0.4, 0, 0.4] });
    const ar = asm('armas', root, { title: "그의 무구와 말", sub: "“unas armas que habían sido de sus bisabuelos”" });
    const helm = part(ar, cyl(0.17, 0.22, 16, 0.12), { pal: 'red', name: "“de cartones”로 만든 면갑이 달린 투구" }); helm.userData.home = null;
    const lance = rod(ar, { pal: 'dark', r: 0.035, name: "창" });
    const nag = horse(ar, { name: "로시난테, 한때 “rocín flaco”" }); nag.position.set(X + 3.2, 0, -0.6);
    let p = M.booksU(0);
    labels.push(live(() => p.read > 1 && p.mad < 0.5 ? V(X - 2.4, 1.2 + 0.18 * Math.min(p.read, M.BOOKS), 0.6) : null, () => "“se le secó el celebro”", 'mark'),
      live(() => p.mad > 0.5 && p.out < 0.5 ? V(X + 0.4, 2.6, 0.8) : null, () => "don Quijote de la Mancha", "vec red"),
      live(() => p.arm > 0.5 && p.out < 0.5 ? V(X + 3.6, 2.2, -0.6) : null, () => `로시난테(이름 짓는 데 ${M.RENAME[0].days}일)`, 'mark'),
      mark("parodia: 책 속에서 걸어 나온 기사", () => V(X, -0.6, 3.2), 'board'));
    ups.push(s => {
      p = M.booksU(M.U(s, 'books')); const o = 1 - p.out;
      books.forEach((b, i) => { const g = clamp01(p.read - i) * o; b.visible = g > 0.01; const y = 0.9 + 0.18 * i; place(b, X - 3.1 + 0.05 * (i % 3), X - 2.0 + 0.05 * (i % 3), y, y + 0.16 * g, -0.4, 0.4); });
      sane.visible = p.mad < 0.5 || o < 0.5; mad.visible = !sane.visible;
      const a = p.arm * o;
      helm.visible = mad.visible; helm.position.set(X - 0.4, 0.78 + 0.6 * (1 - a), 0.4);
      setRod(lance, V(X + 0.2, 0.3, 0.4), V(X + 0.2 + 1.4 * a, 0.3 + 2.4 * a + 0.001, 0.4));
      lance.visible = a > 0.02;
      nag.visible = a > 0.05; nag.scale.setScalar(0.8 * Math.max(a, 0.01));
    });
  }

  // ---------- Don Quijote I.8: windmills or giants ----------
  {
    const X = ST.molinos;
    const ca = asm('llanura', root, { title: "몬티엘 평원", sub: `${M.MILLS.seen} molinos de viento` });
    slab(ca, 26, 0.2, 9, [X + 2, -0.1, 0], { pal: 'base', tone: 'lo', name: "평원" });
    const ml = asm('molinosgigantes', root, { title: "Molinos o gigantes", sub: "산초: “molinos de viento”; 돈키호테: “desaforados gigantes”" });
    const mx = i => X - 0.5 + i * 3.6, mz = i => -2.2 + (i % 2) * 0.9;
    const sails = Array.from({ length: M.MILLS.shown }, (_, i) => {
      part(ml, cyl(0.55, 2.4, 18, 0.75), { pal: 'paper', name: "풍차", pos: [mx(i), 1.2, mz(i)] });
      part(ml, CONE, { pal: 'paper', tone: 'lo', name: "풍차 지붕", pos: [mx(i), 2.75, mz(i)] }).scale.set(1.3, 0.7, 1.3);
      const g = new THREE.Group(); g.position.set(mx(i), 2.2, mz(i) + 0.62); ml.add(g);
      for (let k = 0; k < 4; k++) { const a = part(g, box(0.22, 1.6, 0.04, 0.01), { pal: i === 0 ? 'red' : 'paper', name: "날개(“lo que en ellos parecen brazos son las aspas”)", pos: [0, 0.85, 0] }); const h = new THREE.Group(); g.add(h); h.add(a); h.rotation.z = k * TAU / 4; }
      return g;
    });
    const dq = asm('caballero', root, { title: "로시난테를 탄 돈키호테", sub: "“Non fuyades, cobardes y viles criaturas”" });
    const rider = new THREE.Group(); dq.add(rider);
    horse(rider, { name: "Rocinante" }); pawn(rider, { pal: 'red', name: "돈키호테", pos: [0, 1.1, 0], s: 0.9 });
    const lance = part(rider, cyl(0.03, 2.6, 8), { pal: 'dark', name: "곧 산산조각 날 창", pos: [1.3, 1.6, 0.25], rot: [0, 0, -Math.PI / 2 + 0.25] });
    const sa = asm('sancho', root, { title: "당나귀에 탄 산초 판사", sub: "“¿No le dije yo a vuestra merced…?”" });
    const ass = new THREE.Group(); sa.add(ass); ass.position.set(X - 9.6, 0, 1.8);
    horse(ass, { pal: 'base', name: "산초의 당나귀", s: 0.7 }); pawn(ass, { pal: 'blue', name: "산초 판사", pos: [0, 0.78, 0], s: 0.85 });
    const start = V(X - 8, 0, 0.6), hit = V(mx(0) - 1.6, 0, mz(0) + 0.9);
    let p = M.molinosU(0);
    labels.push(...[0, 2, 4].map(i => live(() => p.see > 0.5 && p.out < 0.5 ? V(mx(i), 4.4, mz(i)) : null, () => 'gigantes', "vec red")),
      ...[1, 3].map(i => live(() => p.see > 0.5 && p.out < 0.5 ? V(mx(i), 0.4, mz(i) + 1.6) : null, () => "molinos de viento", "vec blue")),
      live(() => p.excuse > 0.5 && p.out < 0.5 ? V(X - 1, 3.2, 1.6) : null, () => "“aquel sabio Frestón … ha vuelto estos gigantes en molinos”", 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'molinos'); p = M.molinosU(M.U(s, 'molinos')); const o = 1 - p.out;
      sails.forEach((g, i) => { g.rotation.z = -TAU * (c / M.ASPA_P + i / 7); });
      rider.position.lerpVectors(start, hit, p.charge * o);
      // thrown: the rider turns over and rolls back, then rights himself as the scene ends
      const f = p.fall * (1 - p.out);
      rider.rotation.z = f * 1.4; rider.position.x -= 1.2 * f; rider.position.y = 0.6 * Math.sin(Math.PI * clamp01(p.fall * 1.5));
      lance.visible = p.fall < 0.3 || o < 0.5;
    });
  }

  // ---------- Don Quijote I.9: the frames between the reader and the story ----------
  {
    const X = ST.marcos;
    const fr = asm('marcos', root, { title: "이야기를 전하는 사람", sub: "발견된 원고 속 번역 속의 이야기" });
    const frames = M.FRAMES.slice(1).map((f, i) => block(fr, f.key === 'cide' ? 'red' : f.key === 'story' ? 'blue' : 'paper', `${f.who}: ${f.what}`, { opacity: f.key === 'story' ? 1 : 0.45 }));
    const rd = asm('lector', root, { title: "독자", sub: "모든 틀 바깥에 있는 “desocupado lector”" });
    const reader = pawn(rd, { name: "독자", pos: [X - 7.6, 0, 3.6], s: 1.1 });
    const ch = asm('personajes', root, { title: "안쪽: 이야기", sub: "돈키호테와 비스카야 사람, 8장부터 칼을 치켜든 채" });
    const two = pawns(ch, 2, { pal: 'paper', name: "일격을 가하던 중에 멈춘 돈키호테와 비스카야 사람" });
    const sizes = [[9, 4.2], [7, 3.2], [5, 2.3], [3, 1.4]];
    let p = M.marcosU(0);
    labels.push(...M.FRAMES.slice(1).map((f, i) => live(() => p.open > i + 0.6 && p.out < 0.5 ? V(X - sizes[i][0] / 2 - 0.2, 0.5 * i + 0.4, 0.48 * i + sizes[i][1] / 2) : null, () => f.who, f.key === 'cide' ? "vec red" : 'tick')),
      mark('metaficción', () => V(X - 4, 4.6, 0), 'board'),
      live(() => p.open > 1.5 && p.out < 0.5 ? V(X + 4.4, 2.4, 1.2) : null, () => `“${M.PRICE.paper}”에 샀다`, 'mark'));
    ups.push(s => {
      p = M.marcosU(M.U(s, 'marcos')); const o = 1 - p.out;
      sizes.forEach(([w, d], i) => {
        const g = clamp01(p.open - i) * o, z = 1.6 * i * g, y = 0.5 * i;
        frames[i].visible = g > 0.01; place(frames[i], X - w / 2, X + w / 2, y, y + 0.45 * g + 0.001, -d / 2 + z * 0.3, d / 2 + z * 0.3);
      });
      two.begin(); if (p.open > 3.5 && o > 0.5) { two.put(X - 0.5, 1.95, 2.4, 0.8); two.put(X + 0.5, 1.95, 2.4, 0.8); } two.end();
      reader.rotation.y = 0.6;
    });
  }

  // ---------- Don Quijote II.74: the madman dies sane; Cide Hamete hangs up his pen ----------
  {
    const X = ST.muerte;
    const rm = asm('lecho', root, { title: "그의 침대", sub: "“muerto naturalmente”" });
    slab(rm, 3.4, 0.7, 1.6, [X - 1, 0.35, 0], { pal: 'paper', tone: 'lo', name: "침대" });
    const ly = pawn(rm, { pal: 'paper', name: "죽어 가는 사람", pos: [X - 2.3, 0.95, 0], s: 0.9 }); ly.rotation.z = -Math.PI / 2;
    const id = asm('identidad', root, { title: "“yo fui loco, y ya soy cuerdo”", sub: "don Quijote de la Mancha → Alonso Quijano el Bueno" });
    const kMat = fader('red', 1), bMat = fader('blue', 0);
    const knight = part(id, box(0.9, 1.6, 0.9, 0.2), { pal: 'red', name: "Don Quijote de la Mancha", mat: kMat, pos: [X - 1, 3.2, 0] }); knight.userData.home = null;
    const bueno = part(id, box(0.9, 1.6, 0.9, 0.2), { pal: 'blue', name: "Alonso Quijano el Bueno", mat: bMat, pos: [X - 1, 3.2, 0] }); bueno.userData.home = null;
    const mo = asm('dolientes', root, { title: "침대 둘레", sub: "조카딸, 가정부, 산초, 신부, 산손 카라스코, 이발사" });
    const folk = pawns(mo, 6, { pal: 'paper', name: "조문객" });
    folk.begin(); [[-3.6, 1.6], [-2.2, 1.9], [-0.8, 2.0], [0.6, 1.9], [2.0, 1.6], [1.6, -1.4]].forEach(([dx, z]) => folk.put(X + dx, 0, z, 0.9)); folk.end();
    const pe = asm('pluma', root, { title: "시데 아메테의 펜", sub: "“Aquí quedarás, colgada desta espetera y deste hilo de alambre”" });
    part(pe, cyl(0.02, 4, 6), { pal: 'dark', name: "철사", pos: [X + 4.2, 4.2, -1], rot: [0, 0, Math.PI / 2] });
    const quill = part(pe, CONE, { pal: 'paper', name: "펜(“péñola mía”)" }); quill.userData.home = null; quill.scale.set(0.16, 1.4, 0.16);
    let p = M.muerteU(0);
    labels.push(live(() => p.fade < 0.5 && p.out < 0.5 ? V(X - 1, 4.4, 0) : null, () => "don Quijote", "vec red"),
      live(() => p.fade > 0.5 && p.out < 0.5 ? V(X - 1, 4.4, 0) : null, () => "Alonso Quijano el Bueno", "vec blue"),
      live(() => p.pen > 0.5 && p.out < 0.5 ? V(X + 4.2, 5.0, -1) : null, () => "“Para mí sola nació don Quijote, y yo para él”", 'mark'),
      mark('desengaño', () => V(X - 1, -0.6, 2.6), 'board'));
    ups.push(s => {
      p = M.muerteU(M.U(s, 'muerte')); const o = 1 - p.out;
      setFade(knight, (1 - p.fade) * o + p.out); setFade(bueno, p.fade * o);
      const h = p.pen * o; quill.position.set(X + 4.2, 6.4 - 2.5 * h, -1); quill.rotation.z = Math.PI * h; quill.visible = h > 0.02;
    });
  }

  // ---------- El burlador de Sevilla: four burlas, a dinner with a statue, the sepulchre ----------
  {
    const X = ST.burlador;
    const sg = asm('escenario', root, { title: "무대", sub: "운문으로 쓴 세 jornada(막)의 comedia" });
    const Sg = escenario(sg, { pos: [X, 0, 0], w: 16, d: 7, wall: 3.6, name: "무대" });
    const vi = asm('victimas', root, { title: "그가 속이는 여인들", sub: M.BURLAS.map(b => b.whom).join(' · ') });
    const bx = i => X - 6 + i * 3.4;
    const women = M.BURLAS.map((b, i) => pawn(vi, { pal: 'paper', name: `${b.whom}, ${b.where}에서: ${b.how}`, pos: [bx(i), Sg.top, -1.6], s: 1.6 }));
    const dj = asm('donjuan', root, { title: "Don Juan Tenorio", sub: "“el mayor / gusto que en mí puede haber / es burlar una mujer / y dejarla sin honor”" });
    const juan = pawn(dj, { pal: 'red', name: "Don Juan Tenorio", s: 1.7 });
    const gu = asm('convidado', root, { title: "El convidado de piedra", sub: "그가 죽인 돈 곤살로 데 우요아의 석상" });
    const stone = new THREE.Group(); gu.add(stone);
    slab(stone, 0.9, 0.5, 0.9, [0, 0.25, 0], { pal: 'base', name: "받침대" });
    pawn(stone, { pal: 'blue', name: "돌이 된 돈 곤살로", pos: [0, 0.5, 0], s: 2.4 });
    const tb = asm('mesa', root, { title: "예배당에서의 만찬", sub: "“¡qué largo me lo fiáis!” “siendo tan breve el cobrarse”" });
    slab(tb, 1.6, 0.7, 1, [X + 5.6, Sg.top + 0.35, 1.2], { pal: 'paper', name: "식탁: “uñas”, “alacranes y víboras”" });
    const route = path([V(X - 7.6, Sg.top, 0.8), ...M.BURLAS.map((_, i) => V(bx(i), Sg.top, -0.8)), V(X + 4.6, Sg.top, 1.2)]);
    let p = M.burladorU(0);
    labels.push(...M.BURLAS.map((b, i) => live(() => p.burlas > i + 0.6 && p.out < 0.5 ? V(bx(i), Sg.top + 2.0, -1.6) : null, () => `${b.where}`, 'tick')),
      live(() => p.dinner > 0.5 && p.sink < 0.5 ? V(X + 6.2, Sg.top + 3.2, 1.2) : null, () => "“¡qué largo me lo fiáis!”", "vec red"),
      live(() => p.sink > 0.5 && p.out < 0.5 ? V(X + 5, Sg.top + 3.2, 1.2) : null, () => "“Ésta es justicia de Dios, / quien tal hace, que tal pague”", "vec blue"));
    ups.push(s => {
      p = M.burladorU(M.U(s, 'burlador')); const o = 1 - p.out;
      route(Math.min(p.burlas / M.BURLAS.length, 1) * (M.BURLAS.length / (M.BURLAS.length + 1)) + p.dinner / (M.BURLAS.length + 1), T1);
      juan.position.copy(T1); juan.position.y -= 1.4 * p.sink;
      juan.visible = p.sink < 0.98 && o > 0.02;
      women.forEach((w, i) => { w.rotation.z = p.burlas > i + 0.8 && o > 0.5 ? 0.35 : 0; });
      stone.position.set(X + 6.6, Sg.top - 1.4 * p.sink, 1.2 - 2.4 * (1 - p.dinner));
      stone.visible = o > 0.02;
    });
  }

  // ---------- the exam essay: characteristic, context, devices → a thesis ----------
  {
    const X = ST.ensayo, LX = X - 9;
    const lf = asm('texto', root, { title: "텍스트", sub: "Quevedo, Salmo XVII" });
    const L = estrofas(lf, M.SONNET, M.QUEVEDO.map(l => l.length), { pos: [LX, 0, 0], width: 5, gap: 0.34, lineName: i => `“${M.QUEVEDO[i]}”`, name: "소네트" });
    [1, 10, 13].forEach(i => L.mark(i, 'red'));
    const cols = M.ESSAY.map(e => block(asm(e.key, root, { title: e.what, sub: e.ex }), 'red', e.what));
    const th = asm('tesis', root, { title: "Thesis", sub: "에세이 전체가 옹호하는 주장" });
    const top = block(th, 'blue', "Thesis");
    const tok = swarm(th, TOKEN, M.ESSAY.length, { pal: 'red', tone: 'hi', name: "다가오는 근거", o: [X, 2, 0], r: 12 });
    const CX = i => X - 2 + i * 3.4, FROM = [1, 10, 13];
    let p = M.ensayoU(0);
    labels.push(...M.ESSAY.map((e, i) => live(() => p.go > i + 0.7 && p.out < 0.5 ? V(CX(i) - 0.6, -0.5, 1.2) : null, () => e.key, 'board')),
      live(() => p.thesis > 0.5 && p.out < 0.5 ? V(X - 1, 4.0, 0.8) : null, () => "tesis: el desengaño barroco", "vec blue"));
    ups.push(s => {
      p = M.ensayoU(M.U(s, 'ensayo')); const o = 1 - p.out;
      tok.begin();
      M.ESSAY.forEach((_, i) => {
        const t = clamp01(p.go - i) * o, at = V(CX(i), 2.6, 0.3);
        if (t > 0.02 && t < 0.8) { arcAt(L.at(FROM[i]), at, 1.6, 1.2, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.4); }
        const g = smooth(0.75, 1, t); cols[i].visible = g > 0.01; place(cols[i], CX(i) - 0.7, CX(i) + 0.7, 0, 2.8 * g + 0.001, -0.5, 0.5);
      });
      tok.end();
      const k = p.thesis * o; top.visible = k > 0.01; place(top, CX(0) - 0.9, CX(2) + 0.9, 2.85, 2.85 + 0.5 * k, -0.7, 0.7);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
