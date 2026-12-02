// The figure: paper models of a small economy, one scene per idea along +x, the ground in the xz plane. Colour code: red
// is what the page reads (the good being made and sold, the resource named, the choice made, the bracelets, the money
// saved); blue is the second thing (the service, the coins paid, the thing given up, the cards). Every number comes
// from model.js; the people and prices are made up.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { house, pawn } from '../maps.js';
import * as M from './model.js';

export const ST = { market: 0, res: 30, choice: 60, trade: 90, money: 120 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const board = (g, x, w, d, name = "Mặt đất") => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });
const MAT = { red: shadeMat('red') };
const paint = (g, on) => g.traverse(o => { if (o.isMesh && o.userData.mat0) o.material = on ? MAT.red : o.userData.mat0; });
const remember = g => g.traverse(o => { if (o.isMesh) o.userData.mat0 = o.material; });
const coinGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.05, 20);
const loafGeo = new THREE.SphereGeometry(0.22, 16, 10).scale(1.4, 0.7, 0.9);
const lerp = (a, b, t) => a + (b - a) * t;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover and 7.1 a market street: a bakery sells loaves, a barber cuts hair ----------
  {
    const X = ST.market, st = asm('street', root, { title: "Một con phố chợ", sub: "người sản xuất và người tiêu dùng" });
    board(st, X, 14, 8, "Phố");
    const bk = asm('bakery', root, { title: "Tiệm bánh: một người sản xuất hàng hóa", sub: `bánh mì, $${M.PRICE} một ổ` });
    const shop = house(bk, { w: 2.6, d: 1.6, h: 1.4, name: "Tiệm bánh" }); shop.position.set(X - 3.2, 0, -1.6);
    part(bk, box(2.4, 0.7, 0.6, 0.03), { pal: 'paper', tone: 'mid', name: "Lòng chữ", pos: [X - 3.2, 0.35, -0.4] });
    pawn(bk, { pal: 'red', s: 2.4, name: "Thợ làm bánh (người sản xuất)" }).position.set(X - 3.6, 0, -1.0);
    const loaves = Array.from({ length: M.BUYERS }, (_, i) => loose(part(bk, loafGeo, { pal: 'red', tone: 'hi', name: "Ổ bánh mì (một hàng hóa)" })));
    const buyers = Array.from({ length: M.BUYERS }, () => { const p = pawn(bk, { pal: 'paper', s: 2.2, name: "Khách hàng (người tiêu dùng)" }); p.children.forEach(loose); return p; });
    const coins = Array.from({ length: M.BUYERS }, () => loose(part(bk, coinGeo, { pal: 'blue', tone: 'hi', name: `đã trả $${M.PRICE}` })));
    const sv = asm('barber', root, { title: "Thợ cắt tóc: một người sản xuất dịch vụ", sub: "cắt tóc là công việc làm cho người khác" });
    const bs = house(sv, { w: 2.2, d: 1.6, h: 1.4, name: "Tiệm cắt tóc", roof: 'dark' }); bs.position.set(X + 3.4, 0, -1.6);
    part(sv, cyl(0.35, 0.5, 16), { pal: 'paper', tone: 'mid', name: "Ghế cắt tóc", pos: [X + 3.4, 0.25, -0.2] });
    pawn(sv, { pal: 'paper', s: 2.2, name: "Khách hàng (người tiêu dùng)" }).position.set(X + 3.4, 0.5, -0.2);
    const barber = pawn(sv, { pal: 'blue', s: 2.4, name: "Thợ cắt tóc (người sản xuất)" }); barber.children.forEach(loose);
    remember(sv);
    ups.push(c => {
      const n = M.sold(c), t = M.step(c);
      // the line waits to the right of the counter; each buyer steps up, pays, and goes off to the left with a loaf
      const done = i => V(X - 5.4 - i * 0.5, 0, 1.6), wait = k => V(X - 2.4 + k * 0.9, 0, 0.5);
      buyers.forEach((p, i) => { const k = i - n; p.position.copy(k < 0 ? done(i) : k === 0 ? wait(1).lerp(wait(0), M.smooth(0, 0.4, t)) : wait(k + 1)); });
      loaves.forEach((m, i) => { if (i >= n) m.position.set(X - 3.9 + i * 0.45, 0.82, -0.4); else m.position.copy(done(i)).add(V(0.25, 0.75, 0)); });
      coins.forEach((m, i) => { m.visible = i < n || (i === n && t > 0.5); m.position.set(X - 2.3 + 0.05 * i, 0.73 + 0.06 * i, -0.4); });
      barber.position.set(X + 3.4 + 0.5 * Math.cos(M.snip(c)), 0, -0.2 + 0.5 * Math.sin(M.snip(c)));
    });
    labels.push(mark('bakery', () => V(X - 3.2, 2.6, -1.6)), mark('barbershop', () => V(X + 3.4, 2.6, -1.6)), mark("ổ bánh mì (hàng hóa)", () => V(X - 4.6, 1.2, 0.2), 'vec red'),
      mark("cắt tóc (một dịch vụ)", () => V(X + 3.4, 1.6, 0.4), "vec blue"), mark("khách hàng (người tiêu dùng)", () => V(X - 0.2, 1.3, 1.3)));
  }

  // ---------- 7.2 resources: trees, a carpenter and a workshop make a table ----------
  {
    const X = ST.res, g = asm('workshop', root, { title: "Từ cây đến bàn", sub: "ba loại tài nguyên đang làm việc" });
    board(g, X, 13, 7, "Mặt đất");
    const nat = asm('natural', root, { title: "Tài nguyên thiên nhiên", sub: "những cái cây, từ thiên nhiên" });
    for (const [dx, dz, s] of [[-5, -1.4, 1], [-4.2, -2.2, 0.85], [-5.3, 0.6, 0.9], [-4.4, -0.4, 0.8]]) { part(nat, cyl(0.08, 0.5 * s, 8), { pal: 'dark', tone: 'mid', name: "Cây", pos: [X + dx, 0.25 * s, dz] }); part(nat, new THREE.ConeGeometry(0.5 * s, 1.5 * s, 14), { pal: 'paper', tone: 'mid', name: "Cây", pos: [X + dx, 1.2 * s, dz] }); }
    const cap = asm('capital', root, { title: "Tài nguyên vốn", sub: "cái xưởng và cái cưa: được làm ra để làm ra những thứ khác" });
    const ws = house(cap, { w: 3, d: 2, h: 1.4, name: "Xưởng" }); ws.position.set(X, 0, -1.8);
    part(cap, box(1.4, 0.6, 0.7, 0.03), { pal: 'paper', tone: 'mid', name: "Bàn làm việc", pos: [X, 0.3, 0.2] });
    part(cap, cyl(0.35, 0.04, 24), { pal: 'dark', tone: 'hi', name: "Lưỡi cưa", pos: [X - 0.3, 0.75, 0.2], rot: [Math.PI / 2, 0, 0] });
    const hum = asm('human', root, { title: "Nhân sự", sub: "công sức và kỹ năng của người thợ mộc" });
    const cp = pawn(hum, { pal: 'paper', s: 2.4, name: "Thợ mộc" }); cp.position.set(X + 0.2, 0, 0.9);
    const out = asm('table', root, { title: "Hàng hóa: một cái bàn", sub: "những gì các tài nguyên đã làm ra" });
    const log = loose(part(out, cyl(0.15, 1.2, 12).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Khúc gỗ" }));
    const top = loose(part(out, box(1.4, 0.1, 0.9, 0.03), { pal: 'red', tone: 'hi', name: "Mặt bàn" }));
    const legM = [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]].map(([dx, dz]) => { const m = loose(part(out, cyl(0.05, 0.7, 8), { pal: 'red', tone: 'hi', name: "Mặt bàn" })); m.userData.d = [dx, dz]; return m; });
    const R = [nat, hum, cap]; R.forEach(remember);
    ups.push(c => {
      const u = M.made(c), k = M.resAt(c);
      R.forEach((g2, i) => paint(g2, i === k));
      log.visible = u < 0.55; log.position.set(lerp(X - 4.4, X, M.smooth(0, 0.5, u)), 0.15 + 0.7 * M.smooth(0.4, 0.5, u), lerp(0.8, 0.2, M.smooth(0, 0.5, u)));
      const t = M.smooth(0.55, 1, u); top.visible = u >= 0.55; top.position.set(lerp(X, X + 3.8, t), 0.75, lerp(0.2, 0.6, t));
      legM.forEach(m => { m.visible = u >= 0.55; m.position.set(top.position.x + m.userData.d[0], 0.35, top.position.z + m.userData.d[1]); });
      cp.position.x = X + 0.2 + 0.15 * Math.sin(2 * Math.PI * 6 * M.U(c));
    });
    labels.push(mark('trees', () => V(X - 4.8, 2.4, -1)), mark("xưởng và cái cưa", () => V(X, 2.6, -1.8)), mark('carpenter', () => V(X + 0.9, 1.4, 1.1)), mark('table', () => M.made(now) > 0.6 ? top.position.clone().add(V(0, 0.6, 0)) : null, 'vec red'));
  }

  // ---------- 7.3 scarcity: $10, a book and a kite; choosing one gives up the other ----------
  {
    const X = ST.choice, g = asm('wallet', root, { title: "Tiền của Maya", sub: `$${M.MONEY}` });
    board(g, X, 10, 6, "Mặt bàn");
    const coins = Array.from({ length: M.MONEY }, (_, i) => loose(part(g, coinGeo, { pal: 'paper', tone: 'hi', name: "Đồng xu $1" })));
    const bk = asm('book', root, { title: "Quyển sách: lựa chọn của bạn ấy", sub: `$${M.BOOK}` });
    part(bk, box(0.3, 0.6, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "Bệ đỡ", pos: [X - 2.6, 0.3, -0.8] });
    const book = new THREE.Group(); bk.add(book); book.position.set(X - 2.6, 0.6, -0.8);
    part(book, box(1.0, 0.22, 1.3, 0.03), { pal: 'red', tone: 'hi', name: "Quyển sách" });
    const kt = asm('kite', root, { title: "Con diều: thứ bạn ấy từ bỏ", sub: `chi phí cơ hội, $${M.KITE}` });
    const kite = new THREE.Group(); kt.add(kite); kite.position.set(X + 2.6, 1.4, -0.8);
    const dia = new THREE.Shape([[0, 0.8], [0.5, 0], [0, -1.1], [-0.5, 0]].map(([a, b]) => new THREE.Vector2(a, b)));
    const kf = loose(part(kite, new THREE.ExtrudeGeometry(dia, { depth: 0.05, bevelEnabled: false }), { pal: 'blue', tone: 'hi', name: "Con diều" }));
    loose(part(kite, cyl(0.015, 1.4, 6), { pal: 'dark', tone: 'mid', name: "Dây diều", pos: [0, -1.6, 0] }));
    const ghost = shadeMat('blue', { opacity: 0.999 });
    ups.push(c => {
      const t = M.chose(c);
      coins.forEach((m, i) => { const s = M.smooth(i / M.MONEY * 0.6, i / M.MONEY * 0.6 + 0.4, t); m.position.set(lerp(X - 0.4 + (i % 5) * 0.2, X - 2.6, s), lerp(0.05 + Math.floor(i / 5) * 0.06, 0.75 + i * 0.05, s), lerp(1.4 + Math.floor(i / 5) * 0.4, -0.8, s)); });
      ghost.uniforms.uOpacity.value = 1 - 0.75 * t; kf.material = t > 0.02 ? ghost : kf.material;
      kite.rotation.z = 0.15 * Math.sin(2 * Math.PI * 2 * M.U(c));
    });
    labels.push(mark(`$${M.MONEY}`, () => V(X, 0.6, 1.9), 'vec'), mark(`sách $${M.BOOK}`, () => V(X - 2.6, 1.4, -0.8), 'vec red'), mark(`diều $${M.KITE}`, () => V(X + 2.6, 2.5, -0.8), "vec blue"),
      mark("bị từ bỏ", () => M.chose(now) > 0.8 ? V(X + 2.6, 0.2, 0.2) : null, "vec blue"));
  }

  // ---------- 7.4 specialization and trade: Ana's bracelets, Ben's cards ----------
  {
    const X = ST.trade, g = asm('tables', root, { title: "Hai người làm ra sản phẩm", sub: "Ana và Ben, một giờ" });
    board(g, X, 12, 7, "Căn phòng");
    for (const dx of [-3, 3]) part(g, box(3.2, 0.7, 1.6, 0.03), { pal: 'paper', tone: 'mid', name: dx < 0 ? "Bàn của Ana" : "Bàn của Ben", pos: [X + dx, 0.35, -0.6] });
    pawn(g, { s: 2.4, name: "Ana" }).position.set(X - 3, 0, -2.0); pawn(g, { s: 2.4, name: "Ben" }).position.set(X + 3, 0, -2.0);
    const br = asm('bracelets', root, { title: "Vòng tay", sub: `Ana làm ${M.ANA.bracelets} một giờ` });
    const cd = asm('cards', root, { title: "Thiệp", sub: `Ben làm ${M.BEN.cards} một giờ` });
    const B = Array.from({ length: M.SPEC.bracelets }, () => loose(part(br, new THREE.TorusGeometry(0.16, 0.05, 8, 20).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Vòng tay" })));
    const C = Array.from({ length: M.SPEC.cards }, () => loose(part(cd, box(0.28, 0.04, 0.4, 0.01), { pal: 'blue', tone: 'hi', name: "Tấm thẻ" })));
    ups.push(c => {
      const n = Math.floor(M.SPEC.bracelets * M.making(c) + 1e-6), s = M.swap(c);
      B.forEach((m, i) => { m.visible = i < n; const moved = i >= M.SPEC.bracelets - M.TRADE ? s : 0; m.position.set(lerp(X - 4 + (i % 3) * 0.5, X + 3.2 + (i % 3) * 0.5, moved), 0.74 + 0.6 * Math.sin(Math.PI * moved), lerp(-0.9 + Math.floor(i / 3) * 0.5, 0.0, moved)); });
      C.forEach((m, i) => { m.visible = i < n; const moved = i >= M.SPEC.cards - M.TRADE ? s : 0; m.position.set(lerp(X + 2 + (i % 3) * 0.5, X - 3.8 + (i % 3) * 0.5, moved), 0.72 + 0.6 * Math.sin(Math.PI * moved), lerp(-0.9 + Math.floor(i / 3) * 0.5, 0.0, moved)); });
    });
    labels.push(mark("Ana", () => V(X - 3, 1.5, -2.0)), mark("Ben", () => V(X + 3, 1.5, -2.0)), mark('bracelets', () => V(X - 3.5, 1.3, -1.2), 'vec red'), mark('cards', () => V(X + 2.5, 1.3, -1.2), "vec blue"),
      mark('trade', () => M.swap(now) > 0.2 && M.swap(now) < 0.95 ? V(X, 1.8, -0.3) : null, 'board'));
  }

  // ---------- 7.5 saving: $3 a week into a jar ----------
  {
    const X = ST.money, g = asm('jar', root, { title: "Một lọ tiết kiệm", sub: `$${M.WEEKLY} một tuần` });
    board(g, X, 9, 6, "Kệ");
    part(g, cyl(1.0, 2.4, 32), { pal: 'paper', tone: 'mid', name: "Lọ", pos: [X - 1.6, 1.2, 0], mat: shadeMat('paper', { opacity: 0.25 }) });
    const sv = asm('saved', root, { title: "Tiền đã tiết kiệm", sub: `$${M.SAVED} sau ${M.WEEKS} tuần` });
    const coins = Array.from({ length: M.SAVED }, (_, i) => loose(part(sv, coinGeo, { pal: 'red', tone: 'hi', name: "Đồng xu $1", pos: [X - 1.6 + 0.35 * Math.cos(i * 2.4), 0.06 + i * 0.1, 0.35 * Math.sin(i * 2.4)] })));
    const bank = asm('bank', root, { title: "Một ngân hàng", sub: "giữ tiền an toàn, và trả một ít tiền lãi" });
    const bh = house(bank, { w: 2.2, d: 1.6, h: 1.2, name: "Bờ", roof: 'dark' }); bh.position.set(X + 2.4, 0, -0.6);
    for (let i = 0; i < 4; i++) part(bank, cyl(0.07, 1.0, 10), { pal: 'paper', tone: 'mid', name: "Các cột của ngân hàng", pos: [X + 1.7 + i * 0.45, 0.5, 0.35] });
    ups.push(c => { const n = M.week(c) * M.WEEKLY; coins.forEach((m, i) => { m.visible = i < n; }); });
    labels.push({ cls: 'vec red', html: '', at: () => V(X - 1.6, 2.9, 0), text: () => `tuần ${M.week(now)}: $${M.week(now) * M.WEEKLY}` }, mark('bank', () => V(X + 2.4, 2.2, -0.6)));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
