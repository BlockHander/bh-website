// The figure: three scenes along +x, the camera flying between them page by page.
// A balance of the states: free states (blue) on one pan, slave states (red) on the other, a block added as each
// state joins, 1789–1861; the beam tips toward the side with more. The enslaved population by census, 1790–1860, as
// bars. The map in 1860: free states, slave states, the Missouri Compromise line; on the last page, secession.
// Colour code: red is slavery's side (slave states, the enslaved population, states that seceded); blue the free states.
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { fitMap, proj, balance, bar, strip, swarm, own, grow, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

export const ST = { balance: 0, census: 36, map: 76 };
export const NA = { crop: [-126, -66, 24, 50], W: 28 };
export const NP = proj('na', NA.crop, NA.W, ST.map);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the balance of free and slave states ----------
  {
    const X = ST.balance;
    const bg = asm('scales', root, { title: "राज्यों का तराज़ू", sub: "बाएँ पलड़े पर स्वतंत्र राज्य, दाएँ पर दास राज्य" });
    const B = balance(bg, { span: 7, h: 4.2, name: "तराज़ू", at: [X, 0, 0], pan: 2.6 });
    const geo = box(0.36, 0.36, 0.36, 0.04);
    const fg = asm('free', root, { title: "स्वतंत्र राज्य", sub: "वे राज्य जहाँ दासता प्रतिबंधित थी या समाप्त की जा रही थी" }), sg = asm('slave', root, { title: "दास राज्य", sub: "वे राज्य जहाँ दासता कानूनी थी" });
    const free = swarm(fg, geo, 20, { pal: 'blue', name: "एक मुक्त राज्य" }), slave = swarm(sg, geo, 16, { pal: 'red', name: "एक दास राज्य" });
    labels.push(live(() => B.panTop(-1).add(V(0, 2.6, 0)), () => `free: ${M.countBy(M.balYear(now), 'F')}`, "vec blue"),
      live(() => B.panTop(1).add(V(0, 2.6, 0)), () => `slave: ${M.countBy(M.balYear(now), 'S')}`, "vec red"),
      live(V(X, 6.2, 0), () => `${Math.floor(M.balYear(now))}`, 'board'));
    const stack = (sw, P, n, k) => { for (let i = 0; i < n; i++) { const s = i === n - 1 ? k : 1; sw.put(P.x - 0.84 + (i % 5) * 0.42, P.y + 0.24 + Math.floor(i / 5) * 0.4, P.z, s); } };
    ups.push(s => {
      const y = M.balYear(s.c), f = M.balFade(s.c);
      const nf = M.countBy(y, 'F'), ns = M.countBy(y, 'S');
      // the newest block of each side grows in over its first months
      const lastF = M.STATES.filter(r => r[2] === 'F' && r[1] <= y).pop(), lastS = M.STATES.filter(r => r[2] === 'S' && r[1] <= y).pop();
      B.set(0.05 * (ns - nf) * f);
      free.begin(); stack(free, B.panTop(-1), Math.round(nf * f), lastF ? smooth(lastF[1], lastF[1] + 0.6, y) : 1); free.end();
      slave.begin(); stack(slave, B.panTop(1), Math.round(ns * f), lastS ? smooth(lastS[1], lastS[1] + 0.6, y) : 1); slave.end();
    });
  }

  // ---------- the enslaved population, census by census ----------
  {
    const X = ST.census, n = M.ENSLAVED.length, gap = 1.5, x0 = X - (n - 1) * gap / 2, H = 1.6;   // world units per million
    const cg = asm('census', root, { title: "संयुक्त राज्य अमेरिका में दास बनाए गए लोग", sub: "जनगणना के अनुसार, मिलियन में (अमेरिकी जनगणना, पूर्णांकित)" });
    strip(cg, n * gap + 1.4, 3, [X, 0, 0], "ग्राफ़ पेपर");
    for (let m = 1; m <= 4; m++) { part(cg, box(n * gap + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: "एक मिलियन", pos: [X, 0.06 + m * H, -0.6] }); labels.push(mark(`${m} million`, V(x0 - 0.9, 0.06 + m * H, -0.6), 'tick')); }
    const bars = M.ENSLAVED.map(([y, v], i) => { labels.push(mark(`${y}`, V(x0 + i * gap, 0, 1.4), 'tick'), mark(`${v}`, () => M.barK(now, i) > 0.95 ? V(x0 + i * gap, v * H + 0.5, 0) : null)); return bar(cg, { w: 0.9, d: 0.9, pal: 'red', name: `${y}: लगभग ${v} मिलियन`, x: x0 + i * gap, y: 0.06 }); });
    const gg = asm('gin', root, { title: "कॉटन जिन, 1793", sub: "कपास को तेज़ी से साफ़ करती थी: कपास, और दासता, पश्चिम में फैली" });
    part(gg, box(0.06, 7, 0.06, 0.01), { pal: 'ink', tone: 'hi', name: "कॉटन जिन, 1793", pos: [x0 + (M.GIN - 1790) / 10 * gap, 3.5, 0.6] });
    labels.push(mark("कॉटन जिन, 1793", V(x0 + 0.3 * gap + 0.2, 7.2, 0.6)));
    ups.push(s => bars.forEach((b, i) => b.set(M.ENSLAVED[i][1] * H * M.barK(s.c, i))));
  }

  // ---------- the map: free and slave states, the line of 1820, Kansas, and secession ----------
  {
    const land = asm('land', root, { title: "उत्तरी अमेरिका", sub: "ज़मीन, कागज़ की उभरी हुई आकृति के रूप में" });
    const map = fitMap(land, 'na', NA.crop, NA.W, ST.map, 0, { graticule: 10, name: "भूमि" });
    const kind = Object.fromEntries(M.STATES.map(s => [s[0], s[2]])); kind.WV = 'S'; kind.ME = 'F';
    const FG = asm('freestates', root, { title: "स्वतंत्र राज्य, 1861", sub: "उन्नीस, अधिकतर उत्तर में" }), SG = asm('slavestates', root, { title: "दास राज्य, 1861", sub: "पंद्रह, सभी दक्षिण में" });
    const fL = map.layer(FG, { where: t => kind[t.state] === 'F' && t.state !== 'KS', pal: 'blue', name: "स्वतंत्र राज्य", lift: 0.4, grow: 0 });
    const sL = map.layer(SG, { where: t => kind[t.state] === 'S' && !M.SECEDE.some(r => r[0] === t.state), pal: 'red', name: "दास राज्य जो संघ में ही रहे", lift: 0.4, grow: 0 });
    const kg = asm('kansas', root, { title: "कैन्सस", sub: "“ब्लीडिंग कैनसस”: स्वतंत्र-राज्य और दास-समर्थक बसने वाले इस पर लड़े, 1854–1859" });
    const kL = map.layer(kg, { where: t => t.state === 'KS', pal: 'blue', name: "कैन्सस", lift: 0.4 });
    const cg = asm('confederacy', root, { title: "अलग होने वाले राज्य", sub: "ग्यारह राज्य जिन्होंने संघ छोड़ा, दिसंबर 1860 – जून 1861" });
    const rows = M.SECEDE.map(([code, date, y]) => ({ y, L: map.layer(cg, { where: t => t.state === code, pal: 'red', name: `${code}, ${date}`, lift: 0.4 }) }));
    const lg = asm('line', root, { title: "मिसौरी समझौते की रेखा, 1820", sub: "36°30′: लुइज़ियाना ख़रीद में इसके उत्तर में दासता प्रतिबंधित (1854 में रद्द)" });
    const line = map.route(lg, [[-94.6, 36.5], [-98, 36.5], [-103, 36.5]], { pal: 'ink', r: 0.07, lift: 0.5, name: "36°30′ उत्तर" });
    labels.push(mark('36°30′', V(...NP(-104.5, 36.5)).setY(1.2), 'tick'), mark("स्वतंत्र राज्य", V(...NP(-84, 43)).setY(1.2), "vec blue"), mark("दास राज्य", V(...NP(-86, 33)).setY(1.2), "vec red"),
      mark("कैन्सस", V(...NP(-98.5, 38.5)).setY(1.3)), live(V(...NP(-125, 49)).setY(1), () => (secOn ? M.monthOf(M.secYear(now)) : '1860'), 'board'));
    let secOn = false;
    ups.push((s, look) => {
      secOn = (look.secede ?? 0) > 0.5;
      fL.all(1); sL.all(1); line.visible = !secOn;
      const ks = (look.kansas ?? 0) > 0.5 ? 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(2 * Math.PI * s.c / 6)) : 1;
      kL.all(ks);
      const y = M.secYear(s.c), f = M.secFade(s.c);
      for (const r of rows) r.L.all(secOn ? 1 + 1.5 * smooth(r.y, r.y + 0.02, y) * f : 1);
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
