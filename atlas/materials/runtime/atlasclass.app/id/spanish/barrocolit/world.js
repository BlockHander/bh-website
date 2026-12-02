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
    const sp = map.layer(asm('spain', root, { title: 'Spain', sub: "istana di Madrid; Sevilla, pelabuhan Hindia" }), { pal: 'red', name: 'Spain', where: t => t.country === 'Spain' });
    const ns = map.layer(asm('nueva', root, { title: "Spanyol Baru", sub: "wakil kerajaan yang diperintah dari Ciudad de México" }), { pal: 'blue', name: "Spanyol Baru", where: t => ['Mexico', "Guatemala"].includes(t.country) });
    const fl = asm('flota', root, { title: "Armada Hindia", sub: "Sevilla ke Veracruz dan kembali, membawa perak" });
    const fleet = map.growRoute(fl, M.FLOTA, { pal: 'ink', r: 0.06, lift: 0.1, name: "Rute armada (sketsa)" });
    const pg = asm('places', root, { title: "Tempat-tempatnya", sub: M.PLACES.map(p => p.name).join(', ') });
    const pins = M.PLACES.map(p => map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.4 }));
    const tg = asm('century', root, { title: "Karya-karya abad ini", sub: `${M.SPAN[0]}–${M.SPAN[1]}, dari Góngora hingga Sor Juana` });
    const TL = timeline(tg, { at: [X, 0, 3.2], from: M.SPAN[0], to: M.SPAN[1], width: 20, step: 10, label: 20, name: "Abad ketujuh belas" });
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
    const ga = asm('garcilaso', root, { title: "Garcilaso, Soneto XXIII", sub: "Renaisans: “coged de vuestra alegre primavera / el dulce fruto”" });
    const G = estrofas(ga, M.SONNET, M.GARCILASO.map(l => l.length), { pos: [GX, 0, 0], width: 4.4, gap: 0.36, lineName: i => `“${M.GARCILASO[i]}”`, name: "Soneta Garcilaso" });
    const go = asm('gongorasonnet', root, { title: "Góngora, Soneto CLXVI", sub: "Barok: “goza cuello, cabello, labio, y frente”" });
    const O = estrofas(go, M.SONNET, M.GONGORA.map(l => l.length), { pos: [OX, 0, 0], width: 4.4, gap: 0.36, lineName: i => `“${M.GONGORA[i]}”`, name: "Soneta Góngora" });
    const rh = asm('rimas', root, { title: "Rima-rimanya", sub: `${M.RHYME.garcilaso} · ${M.RHYME.gongora}` });
    // the quatrains' rhymes, ABBA ABBA: an arc for each pair of matching lines, on the left of each leaf
    const PAIRS = [[0, 3], [1, 2], [4, 7], [5, 6]];
    const gl = PAIRS.map(() => lazo(rh, { pal: 'blue', name: "Sebuah rima" })), ol = PAIRS.map(() => lazo(rh, { pal: 'red', name: "Sebuah rima" }));
    const en = asm('endings', root, { title: "Penutupnya", sub: "salju yang akan mencair; atau tiada apa-apa" });
    const snow = block(en, 'blue', "“cubra de nieve la hermosa cumbre”: musim dingin, lalu musim semi lagi");
    const nada = block(en, 'red', "“en tierra, en humo, en polvo, en sombra, en nada”");
    let p = M.sonnetsU(0);
    labels.push(mark("Garcilaso · sekitar 1530-an", () => V(GX - 2.6, G.height + 0.5, 0), 'board'), mark("Góngora · 1582", () => V(OX - 2.6, O.height + 0.5, 0), 'board'),
      live(() => p.g > 0.5 && p.out < 0.5 ? G.at(8).add(V(0.3, 0, 0)) : null, () => '“coged”', "vec blue"),
      live(() => p.o > 0.5 && p.out < 0.5 ? O.at(8).add(V(0.3, 0, 0)) : null, () => '“goza”', "vec red"),
      live(() => p.end > 0.5 && p.out < 0.5 ? V(GX, -0.9, 1.6) : null, () => "mawar layu; musim semi kembali", "vec blue"),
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
    const la = asm('dama', root, { title: "Sang nona", sub: "cabello, frente, labio, cuello: masing-masing memenangi perlombaannya" });
    const her = M.PAIRS.map(p => block(la, 'blue', `${p.her}-nya`));
    const tr = asm('tesoros', root, { title: "Harta karun yang ia kalahkan cahayanya", sub: "oro, lilio, clavel, cristal" });
    const things = M.PAIRS.map(p => block(tr, 'paper', `${p.thing}, dikalahkan`));
    const gr = asm('gradacion', root, { title: "Gradación", sub: "“en tierra, en humo, en polvo, en sombra, en nada”" });
    const steps = M.NADA.map(w => block(gr, 'red', `“${w}”`));
    const ve = asm('endecasilabo', root, { title: "Larik terakhir, dihitung", sub: "sebelas suku kata, tekanan pada suku kata genap" });
    const Vv = verso(ve, M.LAST_SYL.length, { pos: [X - 4.6, 0, 3.4], w: 0.62, gap: 0.2, stress: M.LAST_STRESS, name: i => `Suku kata ${i + 1}: “${M.LAST_SYL[i]}”` });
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
    const lf = asm('salmo', root, { title: "Salmo XVII", sub: "Quevedo, Heráclito cristiano (1613)" });
    const L = estrofas(lf, M.SONNET, M.QUEVEDO.map(l => l.length), { pos: [X - 13.5, 0, -1], width: 5, gap: 0.34, lineName: i => `“${M.QUEVEDO[i]}”`, name: "Soneta" });
    const mu = asm('muros', root, { title: "Los muros de la patria", sub: "“si un tiempo fuertes, ya desmoronados”" });
    const walls = [0, 1, 2].map(k => block(mu, 'paper', "Sebuah tembok tanah air, yang runtuh"));
    const ca = asm('campo', root, { title: "El campo", sub: "“vi que el sol bebía / los arroyos del hielo desatados”" });
    const sun = dot(ca, { r: 0.42, pal: 'paper', name: "Matahari" }); sun.userData.home = null;
    const brook = block(ca, 'blue', "Aliran es yang mencair, diminum matahari");
    const cs = asm('casa', root, { title: "Mi casa", sub: "“mi báculo más corvo y menos fuerte”" });
    slab(cs, 1.8, 1.4, 1.6, [SX(2), 0.7, 0], { pal: 'paper', tone: 'lo', name: "Rumah itu, “de anciana habitación … despojos”" });
    part(cs, CONE, { pal: 'base', tone: 'lo', name: "Atap", pos: [SX(2), 1.85, 0] }).scale.set(2.6, 0.9, 2.4);
    const staff = rod(cs, { pal: 'dark', r: 0.05, name: "Tongkat, yang membengkok" });
    const es = asm('espada', root, { title: "Mi espada", sub: "“Vencida de la edad sentí mi espada”" });
    const sword = new THREE.Group(); es.add(sword);
    part(sword, box(0.1, 1.6, 0.04, 0.01), { pal: 'paper', name: "Pedang itu", pos: [0, 0.8, 0] }); part(sword, box(0.5, 0.08, 0.08, 0.02), { pal: 'dark', name: "Gagang pedang", pos: [0, 0.05, 0] });
    const sp = asm('speaker', root, { title: "Sang pembicara", sub: "berjalan dari tembok-tembok menuju tangannya sendiri" });
    const man = pawn(sp, { name: "Sang pembicara" });
    const de = asm('muerte', root, { title: "Recuerdo de la muerte", sub: "“y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”" });
    const toks = swarm(de, TOKEN, M.STATIONS.length, { pal: 'red', tone: 'hi', name: "Pengingat akan kematian", o: [X, 2.5, 0], r: 10 });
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
    const ve = asm('octosilabo', root, { title: "Sebuah octosílabo, dihitung", sub: "“Hombres necios que acusáis”: 7 suku kata + 1 (aguda)" });
    const Vv = verso(ve, M.LINE1_SYL.length, { pos: [X - 8.4, 0, 2.4], w: 0.62, gap: 0.2, stress: M.LINE1_STRESS, name: i => i === 7 ? "Suku kata tambahan yang dihitung untuk larik yang berakhir pada tekanan (aguda)" : `Suku kata ${i + 1}: “${M.LINE1_SYL[i]}”` });
    Vv.mark(7, 'blue'); Vv.mark(6, 'red');
    const ba = asm('balanza', root, { title: "Standar ganda", sub: "“con desigual nivel”" });
    part(ba, cyl(0.12, 3.2, 12), { pal: 'dark', name: "Tiang", pos: [BX, 1.6, 0] });
    slab(ba, 2.4, 0.2, 1.4, [BX, 0.1, 0], { pal: 'base', tone: 'lo', name: "Alas" });
    const beam = new THREE.Group(); beam.position.set(BX, 3.3, 0); ba.add(beam);
    part(beam, box(7, 0.14, 0.2, 0.03), { pal: 'paper', name: "Balok" });
    const pans = [-1, 1].map(sd => { const g = new THREE.Group(); ba.add(g); part(g, cyl(1.1, 0.1, 28), { pal: 'paper', name: sd < 0 ? "Piring timbangan pria" : "Piring timbangan perempuan" }); return g; });
    const wires = [0, 1].map(() => rod(ba, { pal: 'dark', r: 0.02, name: "Seutas tali" }));
    const mn = asm('hombres', root, { title: "Los hombres necios", sub: "“sin ver que sois la ocasión / de lo mismo que culpáis”" });
    const men = pawns(mn, 3, { pal: 'blue', name: "Para pria yang menuduh" });
    const wo = asm('mujer', root, { title: "La mujer", sub: "“si no os admite, es ingrata, / y si os admite, es liviana”" });
    const woman = pawn(wo, { pal: 'red', name: "Sang perempuan, disalahkan apa pun yang dilakukannya" });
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
    const st = asm('estudio', root, { title: "Rumah sang hidalgo", sub: "“En un lugar de la Mancha…”" });
    slab(st, 10, 0.2, 6, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    slab(st, 2.4, 0.9, 1.4, [X - 2.4, 0.45, 0], { pal: 'paper', tone: 'lo', name: "Tabel" });
    const bk = asm('libros', root, { title: "Los libros de caballerías", sub: "ia menjual “muchas hanegas de tierra de sembradura” untuk membelinya" });
    const books = Array.from({ length: M.BOOKS }, (_, i) => block(bk, i % 4 === 0 ? 'red' : 'paper', "Sebuah buku kesatria"));
    const hd = asm('hidalgo', root, { title: "Sang hidalgo", sub: `sekitar ${M.QUIJOTE.age}, “seco de carnes, enjuto de rostro”` });
    const sane = pawn(hd, { name: "Alonso Quijano, sedang membaca", pos: [X - 0.4, 0, 0.4] });
    const mad = pawn(hd, { pal: 'red', name: "Don Quijote de la Mancha", pos: [X - 0.4, 0, 0.4] });
    const ar = asm('armas', root, { title: "Senjata dan kudanya", sub: "“unas armas que habían sido de sus bisabuelos”" });
    const helm = part(ar, cyl(0.17, 0.22, 16, 0.12), { pal: 'red', name: "Helm, dengan topengnya yang dibuat “de cartones”" }); helm.userData.home = null;
    const lance = rod(ar, { pal: 'dark', r: 0.035, name: "Tombak" });
    const nag = horse(ar, { name: "Rocinante, dahulu “rocín flaco”" }); nag.position.set(X + 3.2, 0, -0.6);
    let p = M.booksU(0);
    labels.push(live(() => p.read > 1 && p.mad < 0.5 ? V(X - 2.4, 1.2 + 0.18 * Math.min(p.read, M.BOOKS), 0.6) : null, () => "“se le secó el celebro”", 'mark'),
      live(() => p.mad > 0.5 && p.out < 0.5 ? V(X + 0.4, 2.6, 0.8) : null, () => "don Quijote de la Mancha", "vec red"),
      live(() => p.arm > 0.5 && p.out < 0.5 ? V(X + 3.6, 2.2, -0.6) : null, () => `Rocinante (${M.RENAME[0].days} hari untuk menamainya)`, 'mark'),
      mark("parodia: seorang kesatria dari halaman sebuah buku", () => V(X, -0.6, 3.2), 'board'));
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
    const ca = asm('llanura', root, { title: "Dataran Montiel", sub: `${M.MILLS.seen} molinos de viento` });
    slab(ca, 26, 0.2, 9, [X + 2, -0.1, 0], { pal: 'base', tone: 'lo', name: "Dataran" });
    const ml = asm('molinosgigantes', root, { title: "Molinos o gigantes", sub: "Sancho: “molinos de viento”; don Quijote: “desaforados gigantes”" });
    const mx = i => X - 0.5 + i * 3.6, mz = i => -2.2 + (i % 2) * 0.9;
    const sails = Array.from({ length: M.MILLS.shown }, (_, i) => {
      part(ml, cyl(0.55, 2.4, 18, 0.75), { pal: 'paper', name: "Sebuah kincir angin", pos: [mx(i), 1.2, mz(i)] });
      part(ml, CONE, { pal: 'paper', tone: 'lo', name: "Tudungnya", pos: [mx(i), 2.75, mz(i)] }).scale.set(1.3, 0.7, 1.3);
      const g = new THREE.Group(); g.position.set(mx(i), 2.2, mz(i) + 0.62); ml.add(g);
      for (let k = 0; k < 4; k++) { const a = part(g, box(0.22, 1.6, 0.04, 0.01), { pal: i === 0 ? 'red' : 'paper', name: "Sebuah bilah (“lo que en ellos parecen brazos son las aspas”)", pos: [0, 0.85, 0] }); const h = new THREE.Group(); g.add(h); h.add(a); h.rotation.z = k * TAU / 4; }
      return g;
    });
    const dq = asm('caballero', root, { title: "Don Quijote di atas Rocinante", sub: "“Non fuyades, cobardes y viles criaturas”" });
    const rider = new THREE.Group(); dq.add(rider);
    horse(rider, { name: "Rocinante" }); pawn(rider, { pal: 'red', name: "Don Quijote", pos: [0, 1.1, 0], s: 0.9 });
    const lance = part(rider, cyl(0.03, 2.6, 8), { pal: 'dark', name: "Tombak, yang sebentar lagi patah berkeping-keping", pos: [1.3, 1.6, 0.25], rot: [0, 0, -Math.PI / 2 + 0.25] });
    const sa = asm('sancho', root, { title: "Sancho Panza di atas keledainya", sub: "“¿No le dije yo a vuestra merced…?”" });
    const ass = new THREE.Group(); sa.add(ass); ass.position.set(X - 9.6, 0, 1.8);
    horse(ass, { pal: 'base', name: "Keledai Sancho", s: 0.7 }); pawn(ass, { pal: 'blue', name: "Sancho Panza", pos: [0, 0.78, 0], s: 0.85 });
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
    const fr = asm('marcos', root, { title: "Siapa yang menceritakan kisahnya", sub: "sebuah cerita di dalam terjemahan di dalam naskah yang ditemukan" });
    const frames = M.FRAMES.slice(1).map((f, i) => block(fr, f.key === 'cide' ? 'red' : f.key === 'story' ? 'blue' : 'paper', `${f.who}: ${f.what}`, { opacity: f.key === 'story' ? 1 : 0.45 }));
    const rd = asm('lector', root, { title: "Pembaca", sub: "“desocupado lector”, di luar semua bingkai" });
    const reader = pawn(rd, { name: "Pembaca", pos: [X - 7.6, 0, 3.6], s: 1.1 });
    const ch = asm('personajes', root, { title: "Di dalam: ceritanya", sub: "don Quijote dan orang Vizcaya, pedang terangkat sejak bab 8" });
    const two = pawns(ch, 2, { pal: 'paper', name: "Don Quijote dan orang Vizcaya, membeku di tengah ayunan" });
    const sizes = [[9, 4.2], [7, 3.2], [5, 2.3], [3, 1.4]];
    let p = M.marcosU(0);
    labels.push(...M.FRAMES.slice(1).map((f, i) => live(() => p.open > i + 0.6 && p.out < 0.5 ? V(X - sizes[i][0] / 2 - 0.2, 0.5 * i + 0.4, 0.48 * i + sizes[i][1] / 2) : null, () => f.who, f.key === 'cide' ? "vec red" : 'tick')),
      mark('metaficción', () => V(X - 4, 4.6, 0), 'board'),
      live(() => p.open > 1.5 && p.out < 0.5 ? V(X + 4.4, 2.4, 1.2) : null, () => `dibeli seharga “${M.PRICE.paper}”`, 'mark'));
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
    const rm = asm('lecho', root, { title: "Ranjangnya", sub: "“muerto naturalmente”" });
    slab(rm, 3.4, 0.7, 1.6, [X - 1, 0.35, 0], { pal: 'paper', tone: 'lo', name: "Tempat tidur" });
    const ly = pawn(rm, { pal: 'paper', name: "Sang lelaki yang sekarat", pos: [X - 2.3, 0.95, 0], s: 0.9 }); ly.rotation.z = -Math.PI / 2;
    const id = asm('identidad', root, { title: "“yo fui loco, y ya soy cuerdo”", sub: "don Quijote de la Mancha → Alonso Quijano el Bueno" });
    const kMat = fader('red', 1), bMat = fader('blue', 0);
    const knight = part(id, box(0.9, 1.6, 0.9, 0.2), { pal: 'red', name: "Don Quijote de la Mancha", mat: kMat, pos: [X - 1, 3.2, 0] }); knight.userData.home = null;
    const bueno = part(id, box(0.9, 1.6, 0.9, 0.2), { pal: 'blue', name: "Alonso Quijano el Bueno", mat: bMat, pos: [X - 1, 3.2, 0] }); bueno.userData.home = null;
    const mo = asm('dolientes', root, { title: "Di sekitar ranjang", sub: "sang keponakan, sang pengurus rumah, Sancho, sang pastor, Sansón Carrasco, sang tukang cukur" });
    const folk = pawns(mo, 6, { pal: 'paper', name: "Seorang pelayat" });
    folk.begin(); [[-3.6, 1.6], [-2.2, 1.9], [-0.8, 2.0], [0.6, 1.9], [2.0, 1.6], [1.6, -1.4]].forEach(([dx, z]) => folk.put(X + dx, 0, z, 0.9)); folk.end();
    const pe = asm('pluma', root, { title: "Pena Cide Hamete", sub: "“Aquí quedarás, colgada desta espetera y deste hilo de alambre”" });
    part(pe, cyl(0.02, 4, 6), { pal: 'dark', name: "Kawat", pos: [X + 4.2, 4.2, -1], rot: [0, 0, Math.PI / 2] });
    const quill = part(pe, CONE, { pal: 'paper', name: "Pena itu (“péñola mía”)" }); quill.userData.home = null; quill.scale.set(0.16, 1.4, 0.16);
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
    const sg = asm('escenario', root, { title: "Panggung", sub: "sebuah comedia dalam tiga jornada (babak), berbentuk puisi" });
    const Sg = escenario(sg, { pos: [X, 0, 0], w: 16, d: 7, wall: 3.6, name: "Panggung" });
    const vi = asm('victimas', root, { title: "Para perempuan yang ia perdaya", sub: M.BURLAS.map(b => b.whom).join(' · ') });
    const bx = i => X - 6 + i * 3.4;
    const women = M.BURLAS.map((b, i) => pawn(vi, { pal: 'paper', name: `${b.whom}, di ${b.where}: ${b.how}`, pos: [bx(i), Sg.top, -1.6], s: 1.6 }));
    const dj = asm('donjuan', root, { title: "Don Juan Tenorio", sub: "“el mayor / gusto que en mí puede haber / es burlar una mujer / y dejarla sin honor”" });
    const juan = pawn(dj, { pal: 'red', name: "Don Juan Tenorio", s: 1.7 });
    const gu = asm('convidado', root, { title: "El convidado de piedra", sub: "patung don Gonzalo de Ulloa, yang ia bunuh" });
    const stone = new THREE.Group(); gu.add(stone);
    slab(stone, 0.9, 0.5, 0.9, [0, 0.25, 0], { pal: 'base', name: "Alas patung" });
    pawn(stone, { pal: 'blue', name: "Don Gonzalo dari batu", pos: [0, 0.5, 0], s: 2.4 });
    const tb = asm('mesa', root, { title: "Santap malam di kapel", sub: "“¡qué largo me lo fiáis!” “siendo tan breve el cobrarse”" });
    slab(tb, 1.6, 0.7, 1, [X + 5.6, Sg.top + 0.35, 1.2], { pal: 'paper', name: "Meja: “uñas”, “alacranes y víboras”" });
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
    const lf = asm('texto', root, { title: "Teks", sub: "Quevedo, Salmo XVII" });
    const L = estrofas(lf, M.SONNET, M.QUEVEDO.map(l => l.length), { pos: [LX, 0, 0], width: 5, gap: 0.34, lineName: i => `“${M.QUEVEDO[i]}”`, name: "Soneta" });
    [1, 10, 13].forEach(i => L.mark(i, 'red'));
    const cols = M.ESSAY.map(e => block(asm(e.key, root, { title: e.what, sub: e.ex }), 'red', e.what));
    const th = asm('tesis', root, { title: "Tesis", sub: "klaim yang dibela seluruh esai" });
    const top = block(th, 'blue', "Tesis");
    const tok = swarm(th, TOKEN, M.ESSAY.length, { pal: 'red', tone: 'hi', name: "Bukti dalam perjalanan", o: [X, 2, 0], r: 12 });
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
