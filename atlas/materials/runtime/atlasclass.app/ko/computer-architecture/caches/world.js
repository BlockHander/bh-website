// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The memory
// hierarchy as a stack of levels; an array walked word by word through cache blocks; an address split into its
// fields; tiny caches filling access by access; the cost of misses as bars; writes; and the translation of a
// virtual address through a page table and a TLB.
// Color code: red is what the page is about (a miss, the index, the dirty line, the page number); blue the second
// quantity (a hit, the offset, the forwarded write).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { bitRow, unit, mover } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { hier: 0, locality: 40, split: 80, dm: 120, assoc: 160, amat: 200, writes: 240, vm: 280, tlb: 320 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const FPAL = { tag: 'base', index: 'red', offset: 'blue' };
const short = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the hierarchy ----------
  {
    const X = ST.hier, y = j => 4.2 - j * 1.45;
    const g = asm('levels', root, { title: "메모리 계층", sub: "맨 위는 작고 빠르며, 아래로 갈수록 크고 느리다" });
    const bl = M.LEVELS.map(([nm, lat, size, w], j) => {
      labels.push(mark(nm, V(X, y(j), 0.35), 'val'), mark(lat, V(X - 7.6, y(j), 0), 'tick'), mark(size, V(X + 7.6, y(j), 0)));
      return part(g, box(w, 1.1, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: `${nm}: ${lat}, ${size}`, pos: [X, y(j), 0] });
    });
    labels.push(mark('latency', V(X - 7.6, y(-1) - 0.3, 0), 'tick'), mark('size', V(X + 7.6, y(-1) - 0.3, 0)));
    ups.push(s => { const k = M.hierAt(M.T(s, 'hier')).k; bl.forEach((m, j) => { m.material = shadeMat(j === k ? 'red' : 'paper'); }); });
  }

  // ---------- 7.1 spatial locality ----------
  {
    const X = ST.locality;
    const g = asm('array', root, { title: "메모리 속의 배열", sub: `${M.ARR_N}워드, 블록당 ${M.WORDS_PER_BLOCK}개` });
    const row = bitRow(g, M.ARR_N, V(X, 2.0, 0), { w: 0.9, h: 0.9, group: M.WORDS_PER_BLOCK, ggap: 0.5, name: "단어" });
    M.LOC.forEach(({ i }) => labels.push(mark(`a[${i}]`, V(row.x(i), 0.95, 0), 'val')));
    const cg = asm('blocks', root, { title: "캐시", sub: "미스가 나면 블록 전체가 들어온다" });
    const nb = M.ARR_N / M.WORDS_PER_BLOCK, blocks = [...Array(nb)].map((_, b) => mover(cg, box(3.6, 1.0, 0.4, 0.05), { pal: 'paper', name: `블록 ${b}: a[${b * 4}]부터 a[${b * 4 + 3}]까지`, pos: [row.x(b * 4 + 1.5) , -1.4, 0] }));
    blocks.forEach((m, b) => labels.push(live(() => (m.visible ? V(m.position.x, -1.4, 0.3) : null), () => `a[${b * 4}..${b * 4 + 3}]`, 'val')));
    labels.push(mark('memory', V(row.x(0) - 0.8, 2.0, 0), 'tick'), mark('cache', V(row.x(0) - 0.8, -1.4, 0), 'tick'));
    let k = 0;
    labels.push(live(() => V(X, -3.0, 0), () => { const m = M.LOC.slice(0, k + 1).filter(x => !x.hit).length; return `읽기: ${k + 1} · <span class="r">미스: ${m}</span> · <span class="b">적중: ${k + 1 - m}</span>`; }, 'val'));
    ups.push(s => {
      k = M.localityAt(M.T(s, 'locality')).k;
      row.cells.forEach((m, i) => { m.material = shadeMat(i > k ? 'paper' : M.LOC[i].hit ? 'blue' : 'red'); m.position.z = i === k ? 0.3 : 0; });
      blocks.forEach((m, b) => { m.visible = k >= b * M.WORDS_PER_BLOCK; });
    });
  }

  // ---------- 7.2 an address split into tag, index and offset ----------
  {
    const X = ST.split;
    const g = asm('addr', root, { title: `주소 ${M.hex(M.ADDR)}`, sub: `태그 ${M.TAG_BITS}비트, 인덱스 ${M.IDX_BITS}비트, 오프셋 ${M.OFF_BITS}비트` });
    const row = bitRow(g, M.ABITS, V(X, 4.4, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "주소 비트" });
    row.set(Array(M.ABITS).fill(1), i => FPAL[M.field(i)], 0);
    M.bitsOf(M.ADDR, M.ABITS).forEach((b, i) => labels.push(mark(`${b}`, row.at(i), 'val')));
    const mid = (a, b) => (row.x(a) + row.x(b)) / 2;
    labels.push(mark(`태그 = ${M.SPLIT.tag}`, V(mid(0, M.TAG_BITS - 1), 5.3, 0)), mark(`인덱스 = ${M.SPLIT.idx}`, V(mid(M.TAG_BITS, M.TAG_BITS + M.IDX_BITS - 1), 5.3, 0)),
      mark(`오프셋 = ${M.SPLIT.off}`, V(mid(M.ABITS - M.OFF_BITS, M.ABITS - 1) + 0.6, 5.3, 0)));
    const cg = asm('dmcache', root, { title: "직접 사상 캐시", sub: `세트 ${M.SETS}개 × ${M.BLOCK}바이트 블록 = ${M.CAP}바이트` });
    const ry = j => 2.6 - j * 0.85, rows = [...Array(M.SETS)].map((_, j) => [
      mover(cg, box(0.7, 0.7, 0.4, 0.04), { pal: 'paper', name: `세트 ${j}: 유효 비트`, pos: [X - 3.6, ry(j), 0] }),
      mover(cg, box(2.4, 0.7, 0.4, 0.04), { pal: 'paper', name: `세트 ${j}: 태그`, pos: [X - 1.9, ry(j), 0] }),
      mover(cg, box(4.6, 0.7, 0.4, 0.04), { pal: 'paper', name: `세트 ${j}: 데이터 ${M.BLOCK}바이트`, pos: [X + 1.8, ry(j), 0] })]);
    rows.forEach((r, j) => labels.push(mark(`${j}`, V(X - 4.2, ry(j), 0), 'tick')));
    labels.push(mark('set', V(X - 4.2, ry(-1) + 0.1, 0), 'tick'), mark('V', V(X - 3.6, ry(-1) + 0.1, 0)), mark('tag', V(X - 1.9, ry(-1) + 0.1, 0)), mark('data', V(X + 1.8, ry(-1) + 0.1, 0)));
    let k = 0;
    labels.push(live(() => (k >= 1 ? V(X - 1.9, ry(M.SPLIT.idx), 0.3) : null), () => `${M.SPLIT.tag}`, 'val'), live(() => (k >= 1 ? V(X - 3.6, ry(M.SPLIT.idx), 0.3) : null), () => '1', 'val'),
      live(() => (k >= 2 ? V(X + 1.8, ry(M.SPLIT.idx), 0.3) : null), () => `byte ${M.SPLIT.off}`, 'val'),
      live(() => V(X, ry(M.SETS) - 0.4, 0), () => ["주소", `인덱스 ${M.SPLIT.idx}이(가) 세트를 고른다`, `태그 ${M.SPLIT.tag} 일치: 적중, ${M.SPLIT.off}번 바이트`][k], "val 빨간색"));
    ups.push(s => {
      k = Math.min(2, Math.floor(M.T(s, 'split') / M.RUN.split * 3));
      rows.forEach((r, j) => r.forEach((m, c) => { m.material = shadeMat(j === M.SPLIT.idx && k >= 1 ? (c === 2 ? (k >= 2 ? 'blue' : 'paper') : 'red') : 'paper'); }));
    });
  }

  // ---------- 7.3–7.4 a tiny cache, access by access ----------
  const tiny = (key, X, sim, ways, title, sub) => {
    const g = asm(`c_${key}`, root, { title, sub });
    const n = M.TRACE.length, ty = i => 4.0 - i * 1.0, sets = 4 / ways, sy = j => 2.4 - j * 1.5;
    const acc = M.TRACE.map((a, i) => mover(g, box(1.6, 0.8, 0.4, 0.04), { pal: 'paper', name: `접근 ${i + 1}: ${short(a)}`, pos: [X - 6.5, ty(i), 0] }));
    M.TRACE.forEach((a, i) => labels.push(mark(short(a), V(X - 6.5, ty(i), 0.3), 'val'), live(() => (i <= k ? V(X - 4.2, ty(i), 0) : null), () => (sim.steps[i].kind === 'hit' ? "<span class=\"b\">적중</span>" : `<span class="r">${sim.steps[i].kind}</span>`), 'val')));
    const way = [...Array(sets)].map((_, j) => [...Array(ways)].map((_, w) => mover(g, box(2.4, 1.1, 0.4, 0.05), { pal: 'paper', name: `세트 ${j}, 웨이 ${w}`, pos: [X + 0.6 + w * 2.8, sy(j), 0] })));
    way.forEach((ws, j) => { labels.push(mark(`set ${j}`, V(X - 0.9, sy(j), 0), 'tick')); ws.forEach((m, w) => labels.push(live(() => V(m.position.x, sy(j), 0.3), () => { const c = sim.steps[k].sets[j][w]; return c === undefined ? '–' : `mem[${short(c)}]`; }, 'val'))); });
    labels.push(mark('accesses', V(X - 6.5, ty(-1) + 0.2, 0)), mark(ways === 1 ? "캐시: 세트 4개 × 웨이 1개" : "캐시: 세트 2개 × 웨이 2개", V(X + 0.6 + (ways - 1) * 1.4, ty(-1) + 0.2, 0)),
      live(() => V(X + 2, sy(sets) + 0.2 - (ways === 2 ? 1.5 : 0), 0), () => { const h = sim.steps.slice(0, k + 1).filter(x => x.kind === 'hit').length; return `적중: ${h}/${k + 1}`; }, "val 빨간색"));
    let k = 0;
    ups.push(s => {
      k = M.traceAt(M.T(s, key), key).k; const st = sim.steps[k];
      acc.forEach((m, i) => { m.material = shadeMat(i === k ? (st.kind === 'hit' ? 'blue' : 'red') : 'paper'); });
      way.forEach((ws, j) => ws.forEach((m, w) => { const c = st.sets[j][w]; m.material = shadeMat(j === st.set && c === st.a ? (st.kind === 'hit' ? 'blue' : 'red') : c === undefined ? 'base' : 'paper'); }));
    });
  };
  tiny('dm', ST.dm, M.DM, 1, 'Direct-mapped', `${M.TRACE.length}번 중 적중 ${M.DM.hits}번`);
  tiny('assoc', ST.assoc, M.SA, 2, "2웨이 집합 연관", `${M.TRACE.length}번 중 적중 ${M.SA.hits}번`);

  // ---------- 7.5 average memory access time ----------
  {
    const X = ST.amat, x0 = X - 5, sc = 2;
    const rows = [["L1만", 1.6, [[M.A1.hit, 'paper', "적중 시간"], [M.A1.miss * M.A1.penalty, 'red', `${M.A1.miss} × ${M.A1.penalty}`]], M.AMAT1],
      ["L1 + L2", -0.8, [[M.A1.hit, 'paper', "적중 시간"], [M.A1.miss * M.L2_TIME, 'blue', `${M.A1.miss} × ${M.L2_TIME}`]], M.AMAT2]];
    const bars = rows.map(([nm, y, segs, tot], r) => {
      const g = asm(r ? 'amat2' : 'amat1', root, { title: nm, sub: `AMAT = ${tot}사이클` });
      let acc = 0;
      const ms = segs.map(([v, pal, lab]) => { const w = v * sc, m = part(g, box(w - 0.04, 1.1, 0.4, 0.04), { pal, tone: 'mid', name: `${nm}: ${lab} = ${v}사이클`, pos: [x0 + acc + w / 2, y, 0] }); labels.push(mark(lab, V(x0 + acc + w / 2, y + 0.95, 0), 'tick')); acc += w; return m; });
      labels.push(mark(nm, V(x0 - 0.3, y, 0), 'tick'), mark(`${tot} cycles`, V(x0 + acc + 1.4, y, 0), 'val'));
      return ms;
    });
    labels.push(mark("평균 메모리 접근 시간(사이클)", V(x0 + 6, -2.6, 0), 'tick'));
    ups.push(s => { const k = M.amatAt(M.T(s, 'amat')).k; bars.forEach((ms, r) => ms.forEach(m => { m.position.z = r === k ? 0.25 : 0; })); });
  }

  // ---------- 7.6 writes ----------
  {
    const X = ST.writes, rows = [['write-through', 2.0], ['write-back', -1.6]];
    const parts = rows.map(([nm, y], r) => {
      const g = asm(r ? 'wb' : 'wt', root, { title: nm, sub: r ? "쫓겨날 때 메모리에 한 번만 씀" : "저장할 때마다 메모리에도 간다" });
      const line = unit(g, V(X - 4.5, y, 0), [3.0, 1.4], `${nm}: 캐시 라인`);
      unit(g, V(X + 4.5, y, 0), [3.0, 1.4], "주 메모리", { pal: 'base' });
      const tok = mover(g, box(0.6, 0.4, 0.3, 0.04), { pal: 'blue', name: "메모리 쓰기 한 번" });
      labels.push(mark(nm, V(X - 6.3, y, 0), 'tick'), mark('cache', V(X - 4.5, y + 1.1, 0)), mark('memory', V(X + 4.5, y + 1.1, 0)));
      return { line, tok, y };
    });
    let st = M.writesAt(0);
    labels.push(live(() => V(X, parts[0].y - 1.3, 0), () => `메모리 쓰기: ${st.stores}번`, 'val'), live(() => V(X, parts[1].y - 1.3, 0), () => `메모리 쓰기: ${st.evicted ? M.WB_WRITES : 0}번`, 'val'),
      live(() => V(X - 4.5, parts[1].y, 0.4), () => (st.stores > 0 && !st.evicted ? 'dirty' : st.evicted ? 'evicted' : 'clean'), 'val'),
      live(() => V(X, 4.4, 0), () => (st.evicted ? "쫓겨난 라인" : `저장 ${M.STORES}번 중 ${Math.max(1, st.stores)}번째`), "val 빨간색"));
    ups.push(s => {
      const t = M.T(s, 'writes'), u = t / (M.RUN.writes * 0.9) * (M.STORES + 2), f = Math.min(1, (u - Math.floor(u)) / 0.6); st = M.writesAt(t);
      const [wt, wb] = parts;
      wt.tok.visible = st.k >= 1 && st.k <= M.STORES; wt.tok.position.set(X - 3 + 6 * f, wt.y, 0.5);
      wt.line.material = shadeMat(st.k >= 1 && st.k <= M.STORES ? 'red' : 'paper');
      wb.line.material = shadeMat(st.stores > 0 && !st.evicted ? 'red' : 'paper');
      wb.tok.visible = st.evicted; wb.tok.position.set(X - 3 + 6 * f, wb.y, 0.5);
    });
  }

  // ---------- 7.7 virtual memory ----------
  {
    const X = ST.vm, fpal = i => (i < M.VPN_BITS ? 'red' : 'blue');
    const g = asm('va', root, { title: `가상 주소 ${M.hex(M.VA)}`, sub: `페이지 번호 ${M.VPN_BITS}비트, 오프셋 ${M.PO_BITS}비트` });
    const va = bitRow(g, 32, V(X, 4.2, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "가상 주소 비트" });
    va.set(Array(32).fill(1), fpal, 0);
    M.bitsOf(M.VA, 32).forEach((b, i) => labels.push(mark(`${b}`, va.at(i), 'val')));
    labels.push(mark(`가상 페이지 ${M.hex(M.VPN, 5)}`, V((va.x(0) + va.x(19)) / 2, 5.1, 0)), mark(`offset ${M.hex(M.PO, 3)}`, V((va.x(20) + va.x(31)) / 2, 5.1, 0)));
    const pg = asm('ptable', root, { title: "페이지 테이블", sub: "가상 페이지 → 물리 페이지(가상의 항목)" });
    const ENT = [[M.VPN - 2, 0x0A7], [M.VPN - 1, 0x3C1], [M.VPN, M.PPN], [M.VPN + 1, 0x0B8], [M.VPN + 2, 0x2E5]];
    const ey = j => 2.2 - j * 0.85, ents = ENT.map(([v, p], j) => { labels.push(mark(`${M.hex(v, 5)} → ${M.hex(p, 5)}`, V(X, ey(j), 0.3), 'val')); return mover(pg, box(6.0, 0.7, 0.4, 0.04), { pal: 'paper', name: `페이지 테이블 항목 ${M.hex(v, 5)}`, pos: [X, ey(j), 0] }); });
    const ppg = asm('pa', root, { title: `물리 주소 ${M.hex(M.PA)}`, sub: "같은 오프셋, 새 페이지 번호" });
    const pa = bitRow(ppg, 32, V(X, -3.0, 0), { w: 0.46, h: 0.7, gap: 0.06, name: "물리 주소 비트" });
    M.bitsOf(M.PA, 32).forEach((b, i) => labels.push(live(() => (k >= 2 ? pa.at(i) : null), () => `${b}`, 'val')));
    labels.push(live(() => (k >= 2 ? V((pa.x(0) + pa.x(19)) / 2, -3.9, 0) : null), () => `물리 페이지 ${M.hex(M.PPN, 5)}`), live(() => (k >= 2 ? V((pa.x(20) + pa.x(31)) / 2, -3.9, 0) : null), () => `offset ${M.hex(M.PO, 3)}`));
    let k = 0;
    ups.push(s => { k = M.vmAt(M.T(s, 'vm')).k; ents.forEach((m, j) => { m.material = shadeMat(k >= 1 && ENT[j][0] === M.VPN ? 'red' : 'paper'); }); pa.set(Array(32).fill(k >= 2 ? 1 : 0), fpal, 0); });
  }

  // ---------- 7.8 the TLB ----------
  {
    const X = ST.tlb, n = M.PAGES_TRACE.length, cw = 1.3, x0 = X - (n * cw) / 2, cx = i => x0 + (i + 0.5) * cw;
    const g = asm('vpns', root, { title: "사용된 페이지 번호", sub: `메모리 접근 ${n}번` });
    const acc = M.PAGES_TRACE.map((v, i) => { labels.push(mark(M.hex(v, 3), V(cx(i), 2.6, 0.3), 'val')); return mover(g, box(cw - 0.12, 0.8, 0.4, 0.04), { pal: 'paper', name: `접근 ${i + 1}: 페이지 ${M.hex(v, 3)}`, pos: [cx(i), 2.6, 0] }); });
    const tg = asm('tlbt', root, { title: "TLB", sub: `항목 ${M.TLB_N}개, 가장 오래 쓰지 않은 것을 교체` });
    const ents = [...Array(M.TLB_N)].map((_, j) => mover(tg, box(2.6, 1.0, 0.4, 0.05), { pal: 'paper', name: `TLB 항목 ${j}`, pos: [X - 4.5 + j * 3, -0.6, 0] }));
    let k = 0;
    ents.forEach((m, j) => labels.push(live(() => V(m.position.x, -0.6, 0.3), () => { const v = M.TLB.steps[k].E[j]; return v === undefined ? '–' : `page ${M.hex(v, 3)}`; }, 'val')));
    M.PAGES_TRACE.forEach((v, i) => labels.push(live(() => (i <= k ? V(cx(i), 1.7, 0) : null), () => (M.TLB.steps[i].hit ? "<span class=\"b\">적중</span>" : "<span class=\"r\">미스</span>"), 'val')));
    labels.push(live(() => V(X, -2.2, 0), () => { const h = M.TLB.steps.slice(0, k + 1).filter(x => x.hit).length; return `${k + 1}번 중 적중 ${h}번`; }, "val 빨간색"));
    ups.push(s => {
      k = M.tlbAt(M.T(s, 'tlb')).k; const st = M.TLB.steps[k];
      acc.forEach((m, i) => { m.material = shadeMat(i === k ? (st.hit ? 'blue' : 'red') : 'paper'); });
      ents.forEach((m, j) => { m.material = shadeMat(st.E[j] === st.v ? (st.hit ? 'blue' : 'red') : st.E[j] === undefined ? 'base' : 'paper'); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
