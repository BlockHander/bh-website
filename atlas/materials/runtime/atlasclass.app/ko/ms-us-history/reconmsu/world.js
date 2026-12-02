// The figure: three scenes along +x, the camera flying between them page by page.
// The Reconstruction amendments as three tablets, rising in turn. The former Confederate states readmitted to Congress
// one by one (red), then, on the last page, falling back under Democratic governments (dark). A sharecropper's
// hypothetical year: ten bales of cotton divided between the landowner, the store and the family.
// Colour code: red is what the page is about (the amendment in focus, readmitted states, the family's share); blue the
// landowner's share; dark the store's share, and states where Reconstruction had ended.
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { fitMap, proj, tablet, strip, swarm, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

export const ST = { amend: 0, south: 36, share: 92 };
export const NA = { crop: [-107, -74, 24, 40], W: 26 };
export const NP = proj('na', NA.crop, NA.W, ST.south);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the three amendments, each rising in its third of the run ----------
  {
    const X = ST.amend, red = shadeMat('red'), paper = shadeMat('paper');
    strip(root, 14, 5, [X, 0, 0], "쪽");
    const tabs = M.AMENDS.map(([n, , ratified, what], i) => {
      const g = asm(`a${n}`, root, { title: `수정헌법 제${n}조`, sub: `${ratified} 비준: ${what}` });
      const x = X - 4 + i * 4, m = tablet(g, { w: 2.6, h: 3.6, d: 0.4, pal: 'paper', name: `수정헌법 제${n}조`, pos: [x, 0.06, 0] });
      m.userData.home = null; m.base = m.position.clone();
      labels.push(mark(`<b>${n}</b>`, () => m.position.clone().add(V(0, 0.4, 0.3))));
      return { m, i };
    });
    labels.push(live(V(X, 5.6, 0), () => { const [n, , r, w] = M.AMENDS[M.amAt(now)]; return `수정헌법 제${n}조(${r}): ${w}`; }, 'board'));
    ups.push((s, look) => {
      const k = M.amAt(s.c), fixed = [13, 14, 15].find(n => (look[`f${n}`] ?? 0) > 0.5);
      for (const t of tabs) {
        const on = fixed ? M.AMENDS[t.i][0] === fixed || (fixed === 14 && t.i === 2) : t.i === k;
        const lift = fixed ? (on ? 0.6 : 0) : 0.6 * M.amRise(s.c, t.i) * (t.i === k ? 1 : 0);
        t.m.position.copy(t.m.base).setY(t.m.base.y + lift);
        t.m.material = on ? red : paper;
      }
    });
  }

  // ---------- the South: readmission, and the end of Reconstruction ----------
  {
    const land = asm('land', root, { title: "남부", sub: "종이 부조로 만든 예전 남부연합 주들" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.south, 0, { graticule: 5, name: "육지" });
    const rg = asm('readmitted', root, { title: "복귀한 주들", sub: "새 수정헌법을 비준한 뒤 의회로 돌아왔어요" });
    const dg = asm('redeemed', root, { title: "재건이 끝남", sub: "재건에 반대한 민주당이 주의 주도권을 되찾았어요" });
    const rows = M.STATES.map(([code, date, y, red]) => ({ y, red, R: map.layer(rg, { where: t => t.state === code, pal: 'red', name: `${code}: ${date} 복귀`, lift: 0.5 }), D: map.layer(dg, { where: t => t.state === code, pal: 'dark', name: `${code}: ${red} 재건 끝남`, lift: 0.5 }) }));
    for (const [code] of M.STATES) { const ts = map.tiles.filter(t => t.state === code), c = V(); for (const t of ts) c.add(V(t.x, 0, t.z)); c.multiplyScalar(1 / ts.length); labels.push(mark(code, c.setY(1.2), 'tick')); }
    labels.push(live(V(...NP(-106, 39)).setY(1), () => `${Math.floor(M.reYear(now))}`, 'board'));
    ups.push((s, look) => {
      const endOn = (look.end ?? 0) > 0.5;
      const y = M.reYear(s.c), f = M.reFade(s.c);
      for (const r of rows) {
        const up = smooth(r.y, r.y + 0.2, y) * f, gone = endOn ? smooth(r.red + 0.1, r.red + 0.35, y) : 0;
        r.R.all(gone > 0.5 ? 0 : up); r.D.all(gone > 0.5 ? up : 0);
      }
      map.flush();
    });
  }

  // ---------- sharecropping: ten bales divided (hypothetical) ----------
  {
    const X = ST.share, n = M.SHARE.bales, o = M.ownerBales(), st = M.SHARE.store;
    strip(root, 14, 6, [X, 0, 0], "땅");
    const geo = cyl(0.42, 0.9, 20);
    const G = [asm('owner', root, { title: "땅 주인의 몫", sub: `수확물의 절반: 땅, 집, 도구 값으로 ${o}포` }),
      asm('store', root, { title: "가게의 몫", sub: `외상으로 산 식량과 물건 값으로 ${st}포어치` }),
      asm('family', root, { title: "가족의 몫", sub: `남은 것: ${M.kept()}포` })];
    const sw = [swarm(G[0], geo, n, { pal: 'blue', name: "땅 주인 몫의 한 포" }), swarm(G[1], geo, n, { pal: 'dark', name: "가게 몫의 한 포" }), swarm(G[2], geo, n, { pal: 'red', name: "가족이 가지는 한 포" })];
    const crop = asm('crop', root, { title: "한 해의 수확", sub: `면화 ${n}포(지어낸 예)` });
    part(crop, cyl(2.4, 0.06, 40), { pal: 'board', tone: 'faint', name: "목화밭", pos: [X, 0.04, -1.5] });
    const who = i => i < o ? 0 : i < o + st ? 1 : 2, dest = [V(X - 4.5, 0, 1.4), V(X, 0, 1.4), V(X + 4.5, 0, 1.4)];
    const slot = [0, 0, 0], at = Array.from({ length: n }, (_, i) => { const w = who(i), j = slot[w]++; return { w, A: V(X - 1.8 + (i % 5) * 0.9, 0.5, -2.0 + Math.floor(i / 5) * 1.0), B: dest[w].clone().add(V((j % 3) * 0.9 - 0.9, 0.5 + Math.floor(j / 3) * 0.95, 0)) }; });
    labels.push(mark('landowner', dest[0].clone().add(V(0, -0.2, 1.4))), mark('store', dest[1].clone().add(V(0, -0.2, 1.4))), mark('family', dest[2].clone().add(V(0, -0.2, 1.4))),
      mark("지어낸 예", V(X, 0.1, -3.6), 'tick'));
    const P = V();
    ups.push(s => {
      const k = M.SPLIT(s.c);
      for (const q of sw) q.begin();
      at.forEach((b, i) => { const u = smooth(i * 0.04, 0.6 + i * 0.04, k); P.lerpVectors(b.A, b.B, u); P.y += 0.8 * Math.sin(Math.PI * u); sw[b.w].put(P.x, P.y, P.z, 1); });
      for (const q of sw) q.end();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
