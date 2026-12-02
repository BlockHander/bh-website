// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Three treaties on a
// timeline over the fall of ozone-destroying chemicals; three tiers of law over a factory, an inspector and an NGO; a
// polluting market's supply and demand; an open-access fishery; two firms under one carbon price; a wetland's value
// stacked up; a project's benefits discounted year by year; a balance of instrumental and intrinsic value; a dam seen
// through three ethical lenses; emissions by income tenth; a century of generations with damage discounted to today.
// Colour code: red for what the page is about (the treaty in force, the inspector and the fine, the social cost, the
// open-access fleet, the carbon price, non-use values, the cost, intrinsic value, the lens in use, the richest tenth,
// the damage); blue for a second actor (ozone-destroying chemicals, the NGO, the market, revenue, the cheaper firm,
// use values, discounted benefits, the poorest half, its present value). Every motion loops on its scene's run.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, bars, region, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

export const ST = { treaties: 0, enforce: 40, extern: 80, commons: 120, tax: 160, value: 200, cba: 240, intrinsic: 280, frames: 320, justice: 360, future: 400 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ghost = (pal, opacity) => { const m = shadeMat(pal, { opacity }); m.depthWrite = false; return m; };
const SPH = new THREE.SphereGeometry(1, 16, 12);
const frac1 = x => x - Math.floor(x);
function person(g, at, name, pal = 'paper', s = 1) {
  part(g, cyl(0.3 * s, 1.0 * s, 18, 0.2 * s), { pal, tone: 'mid', pos: [at.x, at.y + 0.5 * s, at.z], name });
  const h = part(g, SPH, { pal, tone: 'mid', pos: [at.x, at.y + 1.3 * s, at.z], name }); h.scale.setScalar(0.25 * s);
}
function factory(g, at, name, pal = 'paper') {
  part(g, box(1.8, 1.2, 1.4, 0.04), { pal, tone: 'mid', pos: [at.x, at.y + 0.6, at.z], name });
  part(g, cyl(0.18, 1.6, 14), { pal: 'dark', tone: 'mid', pos: [at.x + 0.5, at.y + 2, at.z], name: `${name}: 굴뚝` });
  return V(at.x + 0.5, at.y + 2.8, at.z);
}
export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };

  // ---------- HL.a international agreements ----------
  {
    const x0 = ST.treaties, ux = 0.16, uy = 0.04, B = graphBoard(root, { at: [x0 - 4 - 1970 * ux, 0.6, 0], x: [1970, 2020], y: [0, 110], unit: [ux, uy], grid: [10, 20], ticks: [10, 50] });
    const og = asm('ods', root, { title: "전 세계에서 사용된 오존 파괴 화학 물질", sub: "지수, 1987 = 100, 도식적으로 그림: 2010년까지 약 99% 감소" });
    curve(B, og, M.odsIndex, 1970, 2020, { pal: 'blue', tone: 'mid', r: 0.045, name: "오존층을 파괴하는 화학 물질" });
    const cur = mover(og, SPH, { pal: 'blue', tone: 'hi', name: "이 해" }); cur.scale.setScalar(0.14);
    const docs = M.TREATIES.map(t => {
      const g = asm(t.key, root, { title: `${t.name} (${t.year})`, sub: t.what });
      const x = B.P(t.year, 0).x;
      part(g, cyl(0.025, 4.8, 8), { pal: 'dark', tone: 'lo', pos: [x, 3.0, -0.05], name: `${t.name}, ${t.year}` });
      const d = mover(g, box(0.9, 1.15, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: `${t.name}: 조문` });
      const seal = mover(g, cyl(0.16, 0.04, 20).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: `${t.name}: 발효` });
      labels.push(mark(`${t.name}`, () => V(x, 7.0, 0), 'tick'));
      return { x, d, seal };
    });
    labels.push(...B.tickLabels({ xName: 'year', yName: 'index' }));
    ups.push(s => {
      const u = M.U(s, 'treaties'), y = M.yearAt(u), lit = M.treatyAt(u);
      cur.position.copy(B.P(y, M.odsIndex(y), 0.08));
      docs.forEach((t, i) => { const up = i === lit ? 0.35 : 0; t.d.position.set(t.x, 5.9 + up, 0.1); t.seal.position.set(t.x + 0.22, 5.55 + up, 0.15); t.seal.visible = i === lit; });
    });
  }

  // ---------- HL.a national and local law, NGOs and enforcement ----------
  {
    const x0 = ST.enforce - 2, D = M.DETER, tiers = [['local', 9, 0], ['national', 6.4, 0.6], ['international', 3.8, 1.2]];
    const tg = asm('tiers', root, { title: "법의 층위", sub: "국제 조약은 국가를 구속하고, 국가는 국내법을 제정하며, 지방 규칙이 현장에서 이를 적용함" });
    tiers.forEach(([n, w, y], i) => { part(tg, box(w, 0.55, 3.4 - i * 0.7, 0.05), { pal: ['base', 'paper', 'dark'][i], tone: 'mid', pos: [x0, y + 0.27, 0], name: `${n[0].toUpperCase() + n.slice(1)} 법` }); labels.push(mark(n, () => V(x0 - w / 2 + 0.9, y + 0.3, (3.4 - i * 0.7) / 2 + 0.05), 'tick')); });
    const fg = asm('factory', root, { title: "공장", sub: `폐기물을 버리면 $${M.k(D.gain)}를 아낄 수 있음` });
    const top = factory(fg, V(x0 + 3.2, 0.55, 0.6), "공장");
    const ng = asm('ngo', root, { title: "NGO", sub: "지켜보고, 강을 채취해 조사하고, 발표하고, 로비하며, 오염자를 법정에 세울 수 있음" });
    person(ng, V(x0 - 3.6, 0.55, 0.8), "NGO 자원봉사자", 'blue', 1);
    const ig = asm('inspector', root, { title: "감독관", sub: `집행: 여기서는 점검이 위반의 약 ${D.p * 100}%를 적발함` });
    const insp = mover(ig, SPH, { pal: 'red', tone: 'hi', name: "감독관" }); insp.scale.setScalar(0.3);
    // deterrence: the gain against the expected fine, as two columns ($20,000 a unit of height)
    const dg = asm('deter', root, { title: "억제 효과", sub: `벌금은 기대 벌금, 곧 확률 × 벌금이 이득을 이길 때만 억제력이 있음: $${M.k(D.fmin)} 초과` });
    const h = v => v / 20000, xc = x0 + 6.6;
    part(dg, box(0.8, h(D.gain), 0.8, 0.03), { pal: 'blue', tone: 'mid', pos: [xc, h(D.gain) / 2, 0], name: `폐기물 투기의 이득: $${M.k(D.gain)}` });
    const ef = mover(dg, box(0.8, 1, 0.8, 0.03), { pal: 'red', tone: 'mid', name: "예상 벌금" });
    labels.push(mark('gain', () => V(xc, h(D.gain) + 0.4, 0), "vec blue"),
      live(() => V(xc + 1.1, h(D.p * M.fineAt(M.U(now, 'enforce'))) + 0.4, 0), () => `${D.p * 100}% × $${M.k(M.fineAt(M.U(now, 'enforce')))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'enforce'), F = M.fineAt(u), e = h(D.p * F);
      ef.scale.set(1, Math.max(e, 0.01), 1); ef.position.set(xc + 1.1, e / 2, 0);
      // the inspector comes down from the national tier to the factory and back, once a run
      const v = M.sweep(u, 0, 1), a = V(x0, 1.8 + 0.6, 0.4), b = top.clone().add(V(-1.6, -1.6, 0.6));
      insp.position.copy(a.lerp(b, v)).add(V(0, 0.6 * Math.sin(Math.PI * v), 0));
    });
  }

  // ---------- HL.b externalities: a polluting market ----------
  {
    const x0 = ST.extern, K = M.MKT, B = graphBoard(root, { at: [x0 - 3.6, 0.4, 0], x: [0, 60], y: [0, 110], unit: [0.12, 0.045], grid: [10, 20], ticks: [10, 20] });
    const dm = asm('demand', root, { title: "요구", sub: `구매자의 편익: P = ${K.a} − Q` });
    curve(B, dm, q => K.a - q, 0, 60, { pal: 'ink', tone: 'mid', name: "요구" });
    const mp = asm('mpc', root, { title: "사적 비용(공급)", sub: `기업이 부담하는 것: P = ${K.c} + Q` });
    curve(B, mp, q => K.c + q, 0, 60, { pal: 'blue', tone: 'mid', name: "한계 사적 비용" });
    const ms = asm('msc', root, { title: "사회적 비용", sub: `사적 비용에 단위당 $${K.e}의 오염 피해를 더한 것으로, 다른 사람들이 부담` });
    curve(B, ms, q => K.c + K.e + q, 0, 60, { pal: 'red', tone: 'mid', name: "한계사회비용" });
    const dw = asm('dwl', root, { title: "복지 손실", sub: `사회에 드는 비용이 편익을 넘는 생산 단위: $${K.dwl}천` });
    region(B, dw, { pal: 'red', opacity: 0.3, name: "사중손실" }).set(q => K.a - q, q => K.c + K.e + q, K.qs, K.q);
    const tx = asm('ptax', root, { title: "오염세", sub: `단위당 $${K.e}의 세금이 기업이 사회적 비용 전체를 내게 함(피구세)` });
    const tl = rod(tx, { r: 0.03, pal: 'red', name: "세금이 있는 공급" });
    const eq = mover(tx, SPH, { pal: 'red', tone: 'hi', name: "평형" }); eq.scale.setScalar(0.15);
    const m0 = dot(dm, { pal: 'blue', name: "시장 균형" }); m0.position.copy(B.P(K.q, K.p, 0.06));
    labels.push(...B.tickLabels({ xName: 'Q', yName: "P($)" }), mark('demand', () => B.P(55, K.a - 55 + 6), 'tick'), mark("사적 비용", () => B.P(56, K.c + 56 - 8), "vec blue"), mark("사회적 비용", () => B.P(50, K.c + K.e + 50 + 7), "vec red"),
      live(() => B.P(M.qWithTax(M.taxAt(M.U(now, 'extern'))), K.a - M.qWithTax(M.taxAt(M.U(now, 'extern'))), 0.1).add(V(-0.9, 0.35, 0)), () => `세금 $${M.r0(M.taxAt(M.U(now, 'extern')))}`, "vec red"));
    ups.push(s => {
      const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t);
      setRod(tl, B.P(0, K.c + t, 0.05), B.P(60, K.c + t + 60, 0.05)); tl.visible = t > 0.2;
      eq.position.copy(B.P(q, K.a - q, 0.08));
    });
  }

  // ---------- HL.b the commons: an open-access fishery ----------
  {
    const x0 = ST.commons, Fi = M.FISH, B = graphBoard(root, { at: [x0 - 3.5, 1.8, 0], x: [0, 70], y: [0, 260], unit: [0.1, 0.016], grid: [10, 50], ticks: [10, 50] });
    const rv = asm('revenue', root, { title: "어선단의 수입", sub: `어획량은 배가 늘수록 증가하다가 자원이 줄면서 감소하며, 배가 ${Fi.msy}척일 때 가장 큼(최대 지속 가능 수확량)` });
    curve(B, rv, M.revenue, 0, 70, { pal: 'blue', tone: 'mid', name: "총수입" });
    const cs = asm('cost', root, { title: "어선단의 비용", sub: `배 한 척당 연간 $${Fi.c}천` });
    curve(B, cs, M.cost, 0, 65, { pal: 'ink', tone: 'mid', name: "총비용" });
    const fl = asm('fleet', root, { title: "어선단", sub: `자유 이용에서는 배가 수지가 맞는 동안 계속 들어옴: 이윤이 사라지는 ${Fi.open}척까지` });
    part(fl, box(7.6, 0.2, 2.2, 0.04), { pal: 'blue', tone: 'lo', pos: [x0, 0.2, 0], name: "어장", mat: ghost('blue', 0.5) });
    const boats = Array.from({ length: Fi.emax }, (_, i) => mover(fl, box(0.16, 0.1, 0.08, 0.02), { pal: 'red', tone: 'hi', name: "어선" }));
    boats.forEach((b, i) => b.position.set(x0 - 3.6 + (i % 35) * 0.21, 0.36, -0.5 + Math.floor(i / 35) * 0.9));
    const line = rod(fl, { r: 0.025, pal: 'red', name: "현재 어선 수" });
    labels.push(...B.tickLabels({ xName: 'boats', yName: "$ 천" }), mark('revenue', () => B.P(62, M.revenue(62) + 30), "vec blue"), mark('cost', () => B.P(66, M.cost(66) + 18), 'tick'),
      mark(`best ${Fi.best}`, () => B.P(Fi.best, -28), 'tick'), mark(`자유 이용 ${Fi.open}`, () => B.P(Fi.open, -28), 'tick'));
    ups.push(s => {
      const E = M.boatsAt(M.U(s, 'commons'));
      boats.forEach((b, i) => { b.visible = i < Math.round(E); });
      setRod(line, B.P(E, 0, 0.05), B.P(E, Math.max(M.revenue(E), M.cost(E)), 0.05));
    });
  }

  // ---------- HL.b carbon tax and cap-and-trade ----------
  {
    const x0 = ST.tax, Fm = M.FIRMS, B = graphBoard(root, { at: [x0 - 1.2, 0.6, 0], x: [0, 60], y: [0, 120], unit: [0.11, 0.035], grid: [10, 20], ticks: [10, 20] });
    const ga = asm('firmA', root, { title: "기업 A", sub: `정화하기 쌈: 천 톤을 추가로 줄일 때마다 톤당 $${Fm.sa}씩 더 듦` });
    const gb = asm('firmB', root, { title: "기업 B", sub: `정화하기 비쌈: 천 톤을 추가로 줄일 때마다 톤당 $${Fm.sb}씩 더 듦` });
    curve(B, ga, q => Fm.sa * q, 0, 60, { pal: 'blue', tone: 'mid', name: "기업 A의 한계 감축 비용" });
    curve(B, gb, q => Fm.sb * q, 0, 60, { pal: 'ink', tone: 'mid', name: "기업 B의 한계 감축 비용" });
    const tA = factory(ga, V(x0 - 5.2, 0, 0.4), "기업 A"), tB = factory(gb, V(x0 - 2.8, 0, -0.4), "기업 B", 'base');
    const puffs = [[tA, 'blue'], [tB, 'dark']].map(([t, pal], j) => Array.from({ length: 5 }, () => mover(j ? gb : ga, SPH, { pal: 'dark', tone: 'lo', name: "이산화탄소" })).map(m => [m, t]));
    const pg = asm('price', root, { title: "탄소 가격", sub: `톤당 $${Fm.tax}의 세금 또는 감축 ${Fm.cut}천 톤의 한도가 정하는 허가권 가격: 여기서는 같음` });
    const pl = rod(pg, { r: 0.035, pal: 'red', name: "탄소 가격" });
    const dA = mover(pg, SPH, { pal: 'blue', tone: 'hi', name: "기업 A의 감축량" }), dB = mover(pg, SPH, { pal: 'ink', tone: 'hi', name: "기업 B의 감축량" });
    dA.scale.setScalar(0.13); dB.scale.setScalar(0.13);
    labels.push(...B.tickLabels({ xName: "감축량(kt)", yName: "톤당 $" }), mark('A', () => B.P(58, Fm.sa * 58 + 8), "vec blue"), mark('B', () => B.P(52, Fm.sb * 52 + 8), 'tick'),
      live(() => B.P(60, M.priceAt(M.U(now, 'tax')) + 6), () => `$${M.r0(M.priceAt(M.U(now, 'tax')))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'tax'), p = M.priceAt(u), qa = p / Fm.sa, qb = p / Fm.sb;
      setRod(pl, B.P(0, p, 0.05), B.P(60, p, 0.05)); pl.visible = p > 0.5;
      dA.position.copy(B.P(qa, p, 0.08)); dB.position.copy(B.P(qb, p, 0.08));
      puffs.forEach((list, j) => { const left = 1 - (j ? qb : qa) / Fm.emit; list.forEach(([m, t], i) => { const v = frac1(u * 4 + i / 5); m.position.copy(t).add(V(0.3 * Math.sin(TAU * (v + i * 0.3)), v * 2.4, 0)); m.scale.setScalar((0.12 + 0.3 * v) * left * Math.min(1, (1 - v) * 4)); }); });
    });
  }

  // ---------- HL.b valuing a wetland ----------
  {
    const x0 = ST.value, S = 0.12, w = 1.7;
    const wg = asm('wetland', root, { title: "습지", sub: "갈대, 트인 물, 그곳에 둥지를 트는 두루미" });
    part(wg, box(6, 0.24, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 2.6, 0.12, 0], name: "늪지" });
    part(wg, box(3.8, 0.1, 2.2, 0.04), { pal: 'blue', tone: 'mid', pos: [x0 - 2.4, 0.3, 0.2], name: "탁 트인 물" });
    for (let i = 0; i < 26; i++) part(wg, cyl(0.03, 0.7 + (i * 0.37) % 0.6, 5), { pal: 'dark', tone: 'mid', pos: [x0 - 5.3 + (i * 0.61) % 5.6, 0.6, -1.5 + ((i * 0.43) % 0.6)], name: "갈대" });
    let y = 0;
    const blocks = M.TEV.map((t, i) => {
      const g = asm(t.key, root, { title: `${t.name}: 연간 $${t.v}백만`, sub: `${t.eg}. ${t.how}이(가) 가치를 평가함` });
      const m = mover(g, box(w, 1, w, 0.03), { pal: i >= 3 ? 'red' : ['paper', 'base', 'paper'][i], tone: 'mid', name: t.name });
      const y0 = y; y += t.v * S;
      labels.push(mark(`${t.name.toLowerCase()} ${t.v}`, () => V(x0 + 2.8 + w / 2 + 1.5, y0 + t.v * S / 2 + 0.3, 0), i >= 3 ? "vec red" : 'tick'));
      return [m, y0, t.v];
    });
    labels.push(mark('use', () => V(x0 + 2.8 - w / 2 - 0.8, 0.3 + 8 * S, 0), 'tick'), mark('non-use', () => V(x0 + 2.8 - w / 2 - 0.9, 0.3 + 28 * S, 0), "vec red"),
      live(() => V(x0 + 2.8, 0.6 + M.TEV.reduce((a, t) => a + t.v, 0) * S, 0), () => { const n = M.tevAt(M.U(now, 'value')); return `연간 $${M.r0(M.TEV.reduce((a, t, i) => a + t.v * Math.min(Math.max(n - i, 0), 1), 0))}백만`; }, 'mark'));
    ups.push(s => {
      const n = M.tevAt(M.U(s, 'value'));
      blocks.forEach(([m, y0, v], i) => { const t = Math.min(Math.max(n - i, 0), 1); m.visible = t > 0.01; m.scale.set(1, Math.max(v * S * t, 0.001), 1); m.position.set(x0 + 2.8, 0.3 + y0 + v * S * t / 2, 0); });
    });
  }

  // ---------- HL.b cost–benefit analysis and discounting ----------
  {
    const x0 = ST.cba, C = M.CBA, B = graphBoard(root, { at: [x0 - 4.2, 0.6, 0], x: [0, 30], y: [0, 0.1], unit: [0.2, 40], grid: [5, 0.02], ticks: [5, 0.05] });
    const bg = asm('benefits', root, { title: "할인한 매년의 편익", sub: `${C.n}년 동안 해마다 $${C.b * 1000}천, 늦게 올수록 오늘의 가치가 더 작음` });
    const bs = bars(B, bg, C.n, { pal: 'blue', opacity: 0.9, name: "한 해 편익의 현재 가치" });
    const S = 2.2, xc = x0 + 3.4;
    const cg = asm('upfront', root, { title: "비용", sub: `지금 내는 $${C.cost}백만: 할인되지 않음` });
    part(cg, box(0.9, C.cost * S, 0.9, 0.03), { pal: 'red', tone: 'mid', pos: [xc, 0.6 + C.cost * S / 2, 0], name: "현재의 비용" });
    const sg = asm('pvsum', root, { title: "모든 편익의 현재 가치", sub: "파란 막대의 합: 비용을 넘으면 사업이 통과함" });
    const sum = mover(sg, box(0.9, 1, 0.9, 0.03), { pal: 'blue', tone: 'mid', name: "편익의 현재 가치" });
    labels.push(...B.tickLabels({ xName: 'year', yName: "$ 백만" }), mark('cost', () => V(xc, 0.6 + C.cost * S + 0.35, 0), "vec red"),
      live(() => V(xc + 1.1, 0.6 + C.b * M.annuity(M.rateAt(M.U(now, 'cba')), C.n) * S + 0.3, 0), () => `편익 $${M.f(C.b * M.annuity(M.rateAt(M.U(now, 'cba')), C.n), 2)}M`, "vec blue"));
    ups.push(s => {
      const r = M.rateAt(M.U(s, 'cba')), tot = C.b * M.annuity(r, C.n);
      bs.set(Array.from({ length: C.n }, (_, i) => [i + 0.1, i + 0.9, M.pv(C.b, r, i + 1)]));
      sum.scale.set(1, tot * S, 1); sum.position.set(xc + 1.1, 0.6 + tot * S / 2, 0);
    });
  }

  // ---------- HL.c intrinsic and instrumental value: a balance ----------
  {
    const x0 = ST.intrinsic, L = 2.6;
    const fr = asm('balance', root, { title: "저울", sub: "어느 쪽이 더 무거운지는 저울질하는 사람의 가치 체계에 달려 있음" });
    part(fr, box(2.4, 0.2, 1.4, 0.04), { pal: 'base', tone: 'mid', pos: [x0, 0.1, 0], name: "염기" });
    part(fr, cyl(0.12, 3.2, 14), { pal: 'dark', tone: 'mid', pos: [x0, 1.8, 0], name: "기둥" });
    const beam = new THREE.Group(); beam.position.set(x0, 3.4, 0); fr.add(beam);
    part(beam, box(2 * L + 0.4, 0.14, 0.24, 0.03), { pal: 'dark', tone: 'mid', name: "보" });
    const pans = [-1, 1].map(sd => { const g = new THREE.Group(); fr.add(g); part(g, cyl(1.05, 0.08, 30), { pal: 'paper', tone: 'mid', name: "접시" }); return g; });
    const ins = asm('instrumental', root, { title: "도구적 가치", sub: "인간의 목적을 위한 수단으로서의 가치: 목재, 깨끗한 물, 관광, 의약품" });
    let yy = 0.04; const stack = M.INSTR.map(([n, v], i) => { const m = part(ins, box(0.9 - i * 0.1, v * 0.18, 0.9 - i * 0.1, 0.03), { pal: ['paper', 'base', 'paper'][i], tone: 'mid', name: n[0].toUpperCase() + n.slice(1), pos: [0, yy + v * 0.09, 0] }); yy += v * 0.18; m.userData.home = null; return m; });
    const stg = new THREE.Group(); ins.add(stg); stack.forEach(m => stg.add(m));
    const ig = asm('intrinsic', root, { title: "내재적 가치", sub: "그 자체로의 가치, 누구에게 쓸모가 있든 없든: 생태 중심 사고의 핵심" });
    const heart = new THREE.Group(); ig.add(heart);
    part(heart, new THREE.IcosahedronGeometry(0.62, 0), { pal: 'red', tone: 'mid', name: "그 자체의 가치", pos: [0, 0.62, 0] }).userData.home = null;
    labels.push(mark('instrumental', () => stg.position.clone().add(V(0, 2.2, 0)), 'tick'), mark('intrinsic', () => heart.position.clone().add(V(0, 1.75, 0)), "vec red"));
    ups.push(s => {
      const a = 0.22 * M.tiltAt(M.U(s, 'intrinsic'));
      beam.rotation.z = a;
      [-1, 1].forEach((sd, i) => { const p = V(x0 + sd * L * Math.cos(a), 3.4 + sd * L * Math.sin(a) - 1.1, 0); pans[i].position.copy(p); });
      stg.position.copy(pans[0].position).add(V(0, 0.04, 0)); heart.position.copy(pans[1].position).add(V(0, 0.04, 0));
    });
  }

  // ---------- HL.c three ethical frameworks on one dam ----------
  {
    const x0 = ST.frames;
    const dg = asm('dam', root, { title: "제안된 댐", sub: `${M.k(M.DAM.gainers)}명을 위한 전력과 물, 마을 주민 ${M.k(M.DAM.losers)}명의 집이 물에 잠김` });
    part(dg, box(10, 0.3, 4, 0.04), { pal: 'base', tone: 'lo', pos: [x0, 0.15, -1.2], name: "계곡 바닥" });
    part(dg, box(1, 2.6, 4, 0.06), { pal: 'dark', tone: 'mid', pos: [x0 + 1.2, 1.6, -1.2], name: "댐 벽" });
    part(dg, box(4.6, 1.6, 3.6, 0.04), { pal: 'blue', tone: 'mid', pos: [x0 - 1.6, 1.1, -1.2], name: "저수지", mat: ghost('blue', 0.6) });
    for (let i = 0; i < 5; i++) part(dg, box(0.5, 0.45, 0.5, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 - 3.2 + i * 0.75, 0.5, -1.2 + (i % 2) * 0.8], name: "물에 잠긴 마을의 집" });
    const lenses = M.FRAMES.map((fr, i) => {
      const g = asm(fr.key, root, { title: fr.name, sub: `${fr.q}을(를) 묻습니다` });
      const x = x0 - 3.6 + i * 3.6;
      const ring = mover(g, new THREE.TorusGeometry(0.9, 0.09, 10, 48), { pal: 'dark', tone: 'mid', name: `${fr.name} 렌즈` });
      ring.position.set(x, 2.6, 2.2);
      const v = mover(g, box(0.8, 0.8, 0.2, 0.04), { pal: fr.verdict === true ? 'blue' : fr.verdict === false ? 'red' : 'paper', tone: 'mid', name: `${fr.name}: ${fr.verdict === true ? "짓는다" : fr.verdict === false ? "계획대로 짓지 않는다" : "선택의 성격에 달려 있음"}` });
      v.position.set(x, 4.3, 2.2);
      labels.push(mark(fr.name, () => V(x, 1.35, 2.3), 'tick'), mark(fr.verdict === true ? 'yes' : fr.verdict === false ? 'no' : "상황에 따라 다름", () => V(x, 5.1, 2.3), fr.verdict === true ? "vec blue" : fr.verdict === false ? "vec red" : 'tick'));
      return [ring, v, x];
    });
    const red = mover(dg, new THREE.TorusGeometry(0.98, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "사용 중인 관점" });
    ups.push(s => { const i = M.frameAt(M.U(s, 'frames')), [, v, x] = lenses[i]; red.position.set(x, 2.6, 2.25); lenses.forEach(([, b], j) => b.scale.setScalar(j === i ? 1.25 : 1)); void v; });
  }

  // ---------- HL.c environmental justice: who emits ----------
  {
    const x0 = ST.justice, S = 0.09, w = 0.7;
    const pg = asm('poorhalf', root, { title: "세계의 가난한 절반", sub: `소비 배출의 약 ${M.POOR_HALF}%이지만 홍수, 가뭄, 폭염에 가장 많이 노출됨` });
    const rg = asm('richtenth', root, { title: "가장 부유한 십분의 일", sub: `소비 배출의 약 ${M.RICH_TENTH}%` });
    const mg = asm('middle', root, { title: "중간 십분의 사", sub: `배출의 약 ${100 - M.POOR_HALF - M.RICH_TENTH}%` });
    const cols = M.DECILES.map((v, i) => { const g = i < 5 ? pg : i === 9 ? rg : mg; return mover(g, box(w, v * S, w, 0.03), { pal: i < 5 ? 'blue' : i === 9 ? 'red' : 'paper', tone: 'mid', name: `소득 십분위 ${i + 1}: 배출의 ${v}%` }); });
    cols.forEach((m, i) => m.position.set(x0 - 3.6 + i * 0.8, 0.3 + M.DECILES[i] * S / 2, 0));
    part(pg, box(8.6, 0.3, 1.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.0, 0.15, 0], name: "가난한 사람부터 부유한 사람까지 나열한 세계 인구" });
    labels.push(mark(`하위 절반 ${M.POOR_HALF}%`, () => V(x0 - 2, 1.2, 0), "vec blue"), mark(`최상위 십분위 ${M.RICH_TENTH}%`, () => V(x0 + 3.6, 0.3 + 50 * S + 0.4, 0), "vec red"),
      mark('poorest', () => V(x0 - 3.6, -0.3, 0.8), 'tick'), mark('richest', () => V(x0 + 3.6, -0.3, 0.8), 'tick'));
    const hl = mover(pg, box(w + 0.12, 0.08, w + 0.12, 0.02), { pal: 'ink', tone: 'mid', name: "이 십분위" });
    ups.push(s => { const i = M.decileAt(M.U(s, 'justice')); hl.position.set(x0 - 3.6 + i * 0.8, 0.3 + M.DECILES[i] * S + 0.06, 0); });
  }

  // ---------- HL.c intergenerational equity ----------
  {
    const x0 = ST.future, F = M.FUT, S = 0.0042, ts = [0, 25, 50, 75, 100], X = t => x0 - 4.6 + t * 0.092;
    const tg = asm('generations', root, { title: "다섯 세대", sub: "오늘의 사람들, 그리고 오늘의 선택과 함께 살아갈 아직 태어나지 않은 사람들" });
    part(tg, box(10.4, 0.2, 1.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, 0.1, 0], name: "한 세기" });
    ts.forEach((t, i) => { person(tg, V(X(t) - 0.55, 0.2, 0.3), t ? `${t}년 뒤의 한 세대` : "오늘", 'paper', 0.8); labels.push(mark(t ? `+${t} yr` : 'today', () => V(X(t), -0.3, 0.8), 'tick')); });
    const dg = asm('damage', root, { title: "한 세기 뒤의 피해", sub: `${F.years}년째 피해 $${M.k(F.damage)}십억` });
    part(dg, box(0.6, F.damage * S, 0.6, 0.03), { pal: 'red', tone: 'mid', pos: [X(100) + 0.15, 0.2 + F.damage * S / 2, 0], name: "그 해에 발생하는 피해" });
    const vg = asm('pvnow', root, { title: "그 피해가 오늘 갖는 가치", sub: "현재 가치: 할인율이 클수록 미래의 비중이 작아짐" });
    const cols = ts.slice(0, 4).map(t => mover(vg, box(0.6, 1, 0.6, 0.03), { pal: 'blue', tone: 'mid', name: `${t || "0년째"} 뒤에 닿는 $${M.k(F.damage)}십억의 현재 가치` }));
    const now0 = mover(vg, box(0.6, 1, 0.6, 0.03), { pal: 'blue', tone: 'hi', name: "한 세기 피해의 현재 가치" });
    labels.push(mark(`$${M.k(F.damage)} billion`, () => V(X(100) + 0.15, 0.2 + F.damage * S + 0.4, 0), "vec red"),
      live(() => V(X(0) + 0.15, 0.2 + M.pv(F.damage, M.futRateAt(M.U(now, 'future')), F.years) * S + 0.45, 0), () => `${M.f(100 * M.futRateAt(M.U(now, 'future')), 1)}%에서 오늘 $${M.k(M.pv(F.damage, M.futRateAt(M.U(now, 'future')), F.years))}십억`, "vec blue"));
    ups.push(s => {
      const r = M.futRateAt(M.U(s, 'future'));
      // each column: the value, seen from that generation, of the damage due in year 100
      cols.forEach((m, i) => { const t = ts[i], v = M.pv(F.damage, r, F.years - t) * S; m.scale.set(1, Math.max(v, 0.01), 1); m.position.set(X(t) + 0.15, 0.2 + v / 2, 0); m.visible = i > 0; });
      const v0 = M.pv(F.damage, r, F.years) * S; now0.scale.set(1, Math.max(v0, 0.01), 1); now0.position.set(X(0) + 0.15, 0.2 + v0 / 2, 0);
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
