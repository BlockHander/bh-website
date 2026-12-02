// The figure for Ancient Rome: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 8.2, 8.5): red the land Rome rules as the years pass; on 8.2 blue Hannibal's march into
// Italy; on 8.5 blue Paul's journeys. The government (8.1, 8.3): red the two consuls (and on 8.3 the emperor who took
// their power), blue the tribunes of the plebeians, paper the Senate and the citizens. Engineering (8.4): red the
// keystone that locks the arch, blue the water running in the aqueduct. The fall (8.6): red the western empire, blue
// the eastern (Byzantine) empire. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, crowd, placed, camAt as cam, mark, mover, sc, homeless, smooth, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, gov: 46, eng: 80, fall: 118 };
const MAP = { key: 'afroeurasia', w: 32, crop: [-12, 50, 22, 58] };
export const camAt = (s, lon, lat) => cam(MAP.key, ST[s], MAP.w, MAP.crop, lon, lat);

// one bay of an arcade: a block of stone with a round-topped opening, w wide, h tall, d deep
function bay(w, h, r, d) {
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(w / 2, h), new THREE.Vector2(-w / 2, h)]);
  const hole = new THREE.Path(); hole.moveTo(-r, 0); hole.lineTo(-r, h - r - 0.12); hole.absarc(0, h - r - 0.12, r, Math.PI, 0, true); hole.lineTo(r, 0); hole.lineTo(-r, 0);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 20 }); g.translate(0, 0, -d / 2); return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapAt = (s, title, sub) => hexMap(asm(`${s}land`, root, { title, sub }), MAP.key, { ...placed(MAP.key, ST[s], MAP.w, MAP.crop), name: "Đất liền" });

  // ---------- cover, 8.2, 8.5: Rome's lands grow; Hannibal; Paul ----------
  {
    const map = mapAt('map', "Thế giới Địa Trung Hải", "Roma ở trung tâm, “biển của chúng ta” bao quanh");
    const taken = map.tiles.map(M.takenIn);
    const eg = asm('rome', root, { title: "Đất La Mã", sub: `từ một thành phố thành một đế quốc quanh Địa Trung Hải, rộng nhất vào năm ${M.yr(M.GROW.to)}` });
    const lay = map.layer(eg, { pal: 'red', name: "Do Roma cai trị", where: t => taken[t.i] < Infinity });
    const hg = asm('hannibal', root, { title: "Cuộc hành quân của Hannibal", sub: `từ Tây Ban Nha qua dãy Alps vào nước Ý, ${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}` });
    const han = map.growRoute(hg, M.HANNIBAL.pts, { pal: 'blue', r: 0.09, lift: 0.25, name: "Cuộc hành quân của Hannibal", n: 160 });
    const hp = homeless(pawn(hg, { pal: 'blue', name: "Quân đội của Hannibal", s: 2.4 }));
    const pg = asm('paul', root, { title: "Các chuyến đi của Phao-lô", sub: `truyền bá Kitô giáo khắp miền đông của đế quốc, khoảng ${M.span(...M.PAUL.years)}` });
    const paul = map.growRoute(pg, M.PAUL.pts, { pal: 'blue', r: 0.09, lift: 0.25, name: "Các chuyến đi của Phao-lô", n: 220 });
    const pp = homeless(pawn(pg, { pal: 'blue', name: "Phao-lô", s: 2.4 }));
    const cg = asm('places', root, { title: "Các hàng", sub: "các thành phố và chiến trường" });
    const pins = [...M.PUNIC_PLACES, ...M.PAUL_PLACES].map(([n, lo, la]) => ({ n, g: map.pin(cg, lo, la, { pal: n === 'Rome' ? 'red' : 'ink', name: n, s: 1.3 }) }));
    const rome = map.pin(cg, ...M.ROME, { pal: 'red', name: 'Rome', s: 1.6 });
    const P = (lo, la, y = 1.1) => map.P(lo, la, y);
    let han0 = 0, paul0 = 0;
    labels.push(mark('Rome', () => P(...M.ROME).add(V(0.5, 0, -0.5))), mark("Địa Trung Hải", () => P(18, 35.3, 0.3), 'tick'),
      ...M.PUNIC_PLACES.map(([n, lo, la]) => mark(n, () => han0 > 0.5 ? P(lo, la).add(V(0, 0, 0.6)) : null)),
      ...M.PAUL_PLACES.filter(p => p[0] !== 'Rome').map(([n, lo, la]) => mark(n, () => paul0 > 0.5 ? P(lo, la).add(V(0, 0, 0.6)) : null)));
    ups.push((s, lk) => {
      han0 = lk.hannibal || 0; paul0 = lk.paul || 0;
      // Hannibal's page holds the map at 218 BCE, Paul's at the empire of the 50s CE
      const y = han0 > 0.5 ? -218 : paul0 > 0.5 ? 60 : M.growYear(s.c), f = han0 > 0.5 || paul0 > 0.5 ? 1 : M.growFade(s.c);
      lay.set(t => taken[t.i] <= y && !(taken[t.i] >= 114 && y > 117) ? smooth(taken[t.i], taken[t.i] + 10, y + 5) * f : 0);
      const hu = han0 > 0.5 ? M.hanU(s.c) : 0, pu = paul0 > 0.5 ? M.paulU(s.c) : 0;
      han.set(hu); sc(hp, hu > 0.01 ? 1 : 0); if (hp.visible) hp.position.copy(han.at(hu));
      paul.set(pu); sc(pp, pu > 0.01 ? 1 : 0); if (pp.visible) pp.position.copy(paul.at(pu));
      pins.forEach(({ n, g }) => sc(g, (M.PUNIC_PLACES.some(p => p[0] === n) ? han0 : M.PAUL_PLACES.some(p => p[0] === n) ? paul0 : 0) > 0.5 && n !== 'Rome' ? 1 : 0));
      sc(rome, 1);
      map.flush();
    });
  }

  // ---------- 8.1, 8.3 the Republic's government, then an emperor ----------
  {
    const X = ST.gov;
    part(root, box(20, 0.15, 11, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.08, 0] });
    const cg = asm('consuls', root, { title: "Hai viên chấp chính", sub: "được bầu mỗi năm; họ lãnh đạo chính quyền và quân đội, và mỗi người có thể phủ quyết người kia" });
    block(cg, { w: 2.4, d: 1.2, h: 1.2, pal: 'base', name: "Bục của các viên chấp chính", pos: [X, 0, -3.2] });
    const consuls = [-0.5, 0.5].map(dx => { const p = homeless(pawn(cg, { pal: 'red', name: "Viên chấp chính", s: 2.6 })); p.position.set(X + dx, 1.2, -3.2); return p; });
    const sg = asm('senate', root, { title: "Thượng viện", sub: `khoảng ${M.SENATE} thành viên, lúc đầu phần lớn là quý tộc patricius, phục vụ suốt đời và cố vấn cho các viên chấp chính` });
    const senate = crowd(sg, 30, { pal: 'paper', tone: 'mid', name: "Các nguyên lão", o: [X, 0, -1], r: 5 });
    const pg = asm('people', root, { title: "Các hội nghị công dân", sub: "quý tộc patricius và bình dân plebs bỏ phiếu bầu các quan chức và về các luật" });
    const people = crowd(pg, 48, { pal: 'paper', tone: 'lo', name: "Công dân", o: [X, 0, 3], r: 6 });
    const tg = asm('tribunes', root, { title: "Các hộ dân quan của bình dân", sub: "do bình dân bầu ra; họ có thể phủ quyết các luật gây hại cho bình dân" });
    const tribs = [-1.2, 1.2].map(dx => { const p = pawn(tg, { pal: 'blue', name: "Hộ dân quan", s: 2.4 }); p.position.set(X + dx, 0, 1.2); return p; });
    const veto = arrow(tg, 'blue', { r: 0.05, head: 0.3, headR: 0.13, name: "Veto: “ta cấm”" });
    const lg = asm('tables', root, { title: "Luật Mười hai Bảng", sub: `những điều luật thành văn đầu tiên của Roma, được dựng ở Quảng trường Forum khoảng ${M.yr(M.TABLES)}` });
    const TX = X + 7;
    const tabs = Array.from({ length: 12 }, (_, i) => part(lg, box(0.7, 0.9, 0.08, 0.02), { pal: 'dark', tone: 'mid', name: `Bảng ${i + 1}`, pos: [TX - 1.2 + (i % 4) * 0.8, 0.6 + Math.floor(i / 4) * 1.0, -2.5] }));
    const lit = mover(lg, box(0.74, 0.94, 0.1, 0.02), { pal: 'red', tone: 'mid', name: "Một điều luật của Mười hai Bảng" });
    const mg = asm('emperor', root, { title: "Hoàng đế", sub: "từ Augustus trở đi, một người nắm quyền lực thực sự; Viện Nguyên lão và các viên chấp chính chỉ còn trên danh nghĩa" });
    const emp = homeless(new THREE.Group()); mg.add(emp);
    part(emp, box(1.2, 0.9, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "Ngai vàng", pos: [0, 0.45, 0] });
    pawn(emp, { pal: 'red', name: "Hoàng đế", s: 3.4 }).position.set(0, 0.9, 0);
    emp.position.set(X, 1.2, -4.6);
    labels.push(mark('consuls', () => V(X - 2.2, 2.8, -3.2)), mark("Thượng viện", () => V(X - 4.2, 1.2, -1.0)), mark('tribunes', () => V(X + 2.6, 1.6, 1.2)), mark('citizens', () => V(X - 5.4, 1.0, 3.2)),
      mark("Luật Mười hai Bảng", () => V(TX, 3.8, -2.5)));
    ups.push((s, lk) => {
      const u = M.govU(s.c), e = lk.emp || 0, up = M.consulUp(s.c);
      consuls.forEach(p => sc(p, up * (1 - 0.45 * e)));
      sc(emp, e);
      senate.begin(); for (let i = 0; i < 30; i++) { const a = Math.PI * (0.1 + 0.8 * (i % 15) / 14), r = 2.6 + Math.floor(i / 15) * 0.7; senate.put(X - Math.cos(a) * r, 0, -1.6 + Math.sin(a) * r * 0.5, 1.6); } senate.end();
      people.begin(); for (let i = 0; i < 48; i++) people.put(X - 5.6 + (i % 16) * 0.75, 0, 2.6 + Math.floor(i / 16) * 0.7, 1.5); people.end();
      // a tribune's veto, once a loop: an arrow raised toward the consuls
      const v = smooth(0.35, 0.45, u) * (1 - smooth(0.6, 0.7, u)) * (1 - e);
      veto.visible = v > 0.02; if (veto.visible) setArrow(veto, V(X + 1.2, 1.4, 1.0), V(-1.0, 1.0, -3.2).multiplyScalar(0.25 + 0.6 * v));
      tribs.forEach(t => { t.scale.setScalar(1 - 0.4 * e); });
      const ti = M.TABLET(s.c); lit.position.copy(tabs[ti].position).add(V(0, 0, 0.03));
    });
  }

  // ---------- 8.4 engineering: an arch, an aqueduct, a road ----------
  {
    const X = ST.eng;
    part(root, box(22, 0.15, 10, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, -0.08, 0] });
    // the arch, stone by stone, over a wooden frame
    const ag = asm('arch', root, { title: "Vòm cầu", sub: "các viên đá hình nêm ép vào nhau, truyền trọng lượng xuống và ra hai bên" });
    const AX = X - 6, R = 2.0, n = M.ENG.stones;
    for (const sx of [-1, 1]) part(ag, box(0.9, 2.0, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "Trụ", pos: [AX + sx * (R + 0.05), 1.0, 0] });
    const stoneGeo = (a0, a1) => { const s = new THREE.Shape(); s.absarc(0, 0, R + 0.5, a0, a1, false); s.absarc(0, 0, R - 0.4, a1, a0, true); const g = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.5); return g; };
    const kg = asm('keystone', root, { title: "Đá đỉnh", sub: "viên đá cuối cùng, ở trên cùng: nó khóa chặt vòm cuốn để nó tự đứng vững" });
    const stones = Array.from({ length: n }, (_, i) => { const a0 = Math.PI * i / n + 0.004, a1 = Math.PI * (i + 1) / n - 0.004, key = i === (n - 1) / 2;
      const m = mover(key ? kg : ag, stoneGeo(a0, a1), { pal: key ? 'red' : 'paper', tone: 'mid', name: key ? "Đá đỉnh" : "Đá hình nêm (voussoir)" }); m.position.set(AX, 2.0, 0); return m; });
    const fg = asm('frame', root, { title: "Khung gỗ", sub: "giữ các viên đá lên trong khi chúng được đặt; được tháo ra khi đá đỉnh đã vào chỗ" });
    const frameG = new THREE.CylinderGeometry(R - 0.42, R - 0.42, 0.7, 32, 1, false, Math.PI / 2, Math.PI); frameG.rotateX(Math.PI / 2);
    const frame = mover(fg, frameG, { pal: 'dark', tone: 'lo', name: "Khung gỗ (giàn đỡ vòm)" }); frame.position.set(AX, 2.0, 0);
    // the aqueduct: two tiers of arches carrying a channel of running water
    const qg = asm('aqueduct', root, { title: "Một cầu máng", sub: `các cầu và máng dốc nhẹ xuống; ${M.ENG.aqueducts} đưa nước đến thành phố Roma` });
    const QX = X + 2.5, bays = 6;
    for (let i = 0; i < bays; i++) { part(qg, bay(1.4, 2.0, 0.5, 0.8), { pal: 'paper', tone: 'mid', name: "Vòm cuốn của tầng dưới", pos: [QX - 3.5 + i * 1.4, 0, 0] }); part(qg, bay(1.4, 1.3, 0.38, 0.6), { pal: 'paper', tone: 'mid', name: "Vòm cuốn của tầng trên", pos: [QX - 3.5 + i * 1.4, 2.0, 0] }); }
    part(qg, box(bays * 1.4, 0.35, 0.7, 0.02), { pal: 'base', tone: 'mid', name: "Rãnh nước", pos: [QX - 3.5 + (bays - 1) * 0.7, 3.47, 0] });
    const wg = asm('water', root, { title: "Nước chảy", sub: "chảy chỉ nhờ trọng lực, xuống dốc suốt đường đến thành phố" });
    const drops = Array.from({ length: 14 }, () => mover(wg, new THREE.SphereGeometry(0.11, 12, 8), { pal: 'blue', tone: 'mid', name: "Nước" }));
    // a road, cut open to show its layers
    const rg = asm('road', root, { title: "Một con đường La Mã", sub: `các lớp đá, sỏi và đá lát; khoảng ${M.k(M.ENG.roads)} km đường chính` });
    const layers = [["đất, được đào lên và nén chặt", 'dark', 0.3], ["đá lớn", 'base', 0.35], ["sỏi và vôi", 'paper', 0.3], ["đá lát", 'base', 0.2]];
    let yy = 0; const RX = X + 2.5;
    layers.forEach(([nm, pal, h]) => { part(rg, box(7.6, h, 1.8, 0.02), { pal, tone: 'mid', name: `Đường: ${nm}`, pos: [RX, yy + h / 2, 3.2] }); yy += h; });
    labels.push(mark('arch', () => V(AX - 3.2, 4.6, 0)), mark('aqueduct', () => V(QX, 4.3, 0)), ...layers.map(([nm], i) => mark(nm, () => V(RX + 4.0, 0.15 + i * 0.3, 3.4), 'tick')),
      { ...mark('', () => V(AX, -0.7, 1.2), 'tick'), text: () => M.archStep(now) });
    let now = 0;
    ups.push(s => {
      now = s.c;
      stones.forEach((m, i) => { const h = M.stoneUp(i, s.c); m.visible = h > 0.01; m.position.set(AX, 2.0 + 1.8 * (1 - h), 0); });
      const f = M.centering(s.c); frame.visible = f > 0.02; frame.scale.set(1, Math.max(f, 1e-3), 1);
      const u = M.engU(s.c);
      drops.forEach((d, i) => { const v = M.frac(u * 2 + i / drops.length); d.position.set(QX - 3.5 - 0.6 + v * bays * 1.4, 3.72, 0); d.scale.setScalar(Math.max(Math.sin(Math.PI * v), 0.05)); });
    });
  }

  // ---------- 8.6 the fall of the West; the East goes on ----------
  {
    const map = mapAt('fall', "Đế quốc bị chia đôi", "tây và đông, từ năm 395 CE");
    const taken = map.tiles.map(M.takenIn);
    const was = t => taken[t.i] < Infinity && taken[t.i] < 114 && !(t.country === 'Romania');
    const wg = asm('west', root, { title: "Đế quốc Tây La Mã", sub: `cai trị từ Roma và về sau từ Ravenna; sụp đổ năm ${M.yr(M.FALL.end)}` });
    const west = map.layer(wg, { pal: 'red', name: "Đế quốc Tây La Mã", where: t => was(t) && !M.isEast(t) });
    const eg = asm('east', root, { title: "Đế quốc Đông La Mã (Byzantine)", sub: `cai trị từ Constantinople; tồn tại đến ${M.FALL.last} CE` });
    const east = map.layer(eg, { pal: 'blue', name: "Đế quốc Đông La Mã", where: t => was(t) && (M.isEast(t) || M.regainIn(t) < Infinity) });
    const cg = asm('capitals', root, { title: "Các kinh đô", sub: "Roma, và Constantinople, “Roma mới”" });
    map.pin(cg, ...M.ROME, { pal: 'ink', name: 'Rome', s: 1.5 }); map.pin(cg, ...M.CONST, { pal: 'ink', name: "Constantinople", s: 1.5 });
    const P = (lo, la, y = 1.2) => map.P(lo, la, y);
    labels.push(mark('Rome', () => P(...M.ROME).add(V(0.5, 0, -0.5))), mark("Constantinople", () => P(...M.CONST).add(V(0.6, 0, -0.5))));
    ups.push(s => {
      const y = M.fallYear(s.c), f = M.fallFade(s.c);
      west.set(t => (1 - smooth(M.lostIn(t) - 3, M.lostIn(t) + 3, y)) * f);
      east.set(t => (M.isEast(t) ? 1 : smooth(M.regainIn(t) - 3, M.regainIn(t) + 3, y)) * f);
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
