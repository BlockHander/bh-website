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
    strip(root, 14, 5, [X, 0, 0], "पन्ना");
    const tabs = M.AMENDS.map(([n, , ratified, what], i) => {
      const g = asm(`a${n}`, root, { title: `${n}वाँ संशोधन`, sub: `${ratified} को पुष्टि: ${what}` });
      const x = X - 4 + i * 4, m = tablet(g, { w: 2.6, h: 3.6, d: 0.4, pal: 'paper', name: `${n}वाँ संशोधन`, pos: [x, 0.06, 0] });
      m.userData.home = null; m.base = m.position.clone();
      labels.push(mark(`<b>${n}</b>`, () => m.position.clone().add(V(0, 0.4, 0.3))));
      return { m, i };
    });
    labels.push(live(V(X, 5.6, 0), () => { const [n, , r, w] = M.AMENDS[M.amAt(now)]; return `${n}वाँ संशोधन (${r}): ${w}`; }, 'board'));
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
    const land = asm('land', root, { title: "दक्षिण", sub: "पूर्व कॉन्फ़ेडरेट राज्य, कागज़ की उभरी हुई आकृति के रूप में" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.south, 0, { graticule: 5, name: "भूमि" });
    const rg = asm('readmitted', root, { title: "दोबारा शामिल राज्य", sub: "नए संशोधनों की पुष्टि करने के बाद कांग्रेस में लौटे" });
    const dg = asm('redeemed', root, { title: "पुनर्निर्माण खत्म", sub: "पुनर्निर्माण के विरोधी डेमोक्रेट फिर से राज्य के नियंत्रण में" });
    const rows = M.STATES.map(([code, date, y, red]) => ({ y, red, R: map.layer(rg, { where: t => t.state === code, pal: 'red', name: `${code}: ${date} को दोबारा शामिल`, lift: 0.5 }), D: map.layer(dg, { where: t => t.state === code, pal: 'dark', name: `${code}: पुनर्निर्माण ${red} को खत्म`, lift: 0.5 }) }));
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
    strip(root, 14, 6, [X, 0, 0], "भूमि");
    const geo = cyl(0.42, 0.9, 20);
    const G = [asm('owner', root, { title: "ज़मीन-मालिक का हिस्सा", sub: `आधी फ़सल: ${o} गाँठें, ज़मीन, घर और औज़ारों के लिए` }),
      asm('store', root, { title: "दुकान का हिस्सा", sub: `${st} गाँठों के बराबर, उधार पर लिए भोजन और सामान के लिए` }),
      asm('family', root, { title: "परिवार का हिस्सा", sub: `जो बचा: ${M.kept()} गाँठें` })];
    const sw = [swarm(G[0], geo, n, { pal: 'blue', name: "ज़मीन-मालिक के लिए एक गाँठ" }), swarm(G[1], geo, n, { pal: 'dark', name: "दुकान के लिए एक गाँठ" }), swarm(G[2], geo, n, { pal: 'red', name: "एक गाँठ जो परिवार रखता है" })];
    const crop = asm('crop', root, { title: "वर्ष की फ़सल", sub: `${n} गाँठें कपास (एक गढ़ा हुआ उदाहरण)` });
    part(crop, cyl(2.4, 0.06, 40), { pal: 'board', tone: 'faint', name: "कपास का खेत", pos: [X, 0.04, -1.5] });
    const who = i => i < o ? 0 : i < o + st ? 1 : 2, dest = [V(X - 4.5, 0, 1.4), V(X, 0, 1.4), V(X + 4.5, 0, 1.4)];
    const slot = [0, 0, 0], at = Array.from({ length: n }, (_, i) => { const w = who(i), j = slot[w]++; return { w, A: V(X - 1.8 + (i % 5) * 0.9, 0.5, -2.0 + Math.floor(i / 5) * 1.0), B: dest[w].clone().add(V((j % 3) * 0.9 - 0.9, 0.5 + Math.floor(j / 3) * 0.95, 0)) }; });
    labels.push(mark('landowner', dest[0].clone().add(V(0, -0.2, 1.4))), mark('store', dest[1].clone().add(V(0, -0.2, 1.4))), mark('family', dest[2].clone().add(V(0, -0.2, 1.4))),
      mark("एक गढ़ा हुआ उदाहरण", V(X, 0.1, -3.6), 'tick'));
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
