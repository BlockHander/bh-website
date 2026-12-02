// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// flowering plant with its roots, an animal body with its organs, a lamp, an apple and an eye, and a child catching a ball.
// Colour code: red for what the page is about (the flower, the beating heart, the light that reaches the eye, the
// message along the nerves); blue for water and air (the water climbing the stem, the breathing lungs, the iris).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import '../engine/colors.js';   // sets PALETTE.glow for the lit bulb
import { V, mark, mover, ends, pawn, ground, ball, ghost, tube, path } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { plant: 0, body: 30, see: 60, react: 90 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const leaf = new THREE.SphereGeometry(1, 20, 10);

  // ---------- opener and 6.1: a plant, from roots to flower ----------
  {
    const x0 = ST.plant, H = 4.2;
    const sl = asm('soil1', root, { title: "मिट्टी", sub: "पानी और पौधे की जड़ों को थामे रखती है" });
    ground(sl, x0, 10, 4, { name: "भूमि" });
    part(sl, box(10, 2.4, 4, 0.02), { pal: 'base', tone: 'faint', pos: [x0, -1.4, 0], name: "मृदा", mat: ghost('base', 0.35) });
    const rt = asm('roots1', root, { title: "जड़ें", sub: "पानी सोखना और पौधे को ज़मीन में थामे रखना" });
    const rootPaths = [[V(0, 0, 0), V(-0.5, -0.8, 0.2), V(-1.4, -1.6, 0.3), V(-1.9, -2.3, 0)], [V(0, 0, 0), V(0.1, -1.0, -0.1), V(0, -2.0, 0.1), V(0.2, -2.5, 0)],
      [V(0, 0, 0), V(0.6, -0.7, -0.2), V(1.4, -1.4, -0.1), V(1.8, -2.1, 0.2)]].map(ps => ps.map(p => p.add(V(x0, 0, 0))));
    rootPaths.forEach(ps => tube(rt, ps, { r: 0.05, pal: 'dark', tone: 'mid', name: "जड़" }));
    const sm = asm('stem1', root, { title: "तना", sub: "पानी ऊपर पहुँचाता है और पत्तों को रोशनी की ओर थामे रखता है" });
    part(sm, cyl(0.1, H, 16), { pal: 'paper', tone: 'mid', pos: [x0, H / 2, 0], name: "तना" });
    const th = asm('thorns1', root, { title: "काँटे", sub: "नुकीली नोकें जो जानवरों को तना खाने से रोकती हैं" });
    for (let i = 0; i < 6; i++) { const y = 0.6 + 0.5 * i, a = i * 2.2; part(th, new THREE.ConeGeometry(0.06, 0.3, 8), { pal: 'ink', tone: 'mid', pos: [x0 + 0.18 * Math.cos(a), y, 0.18 * Math.sin(a)], rot: [Math.sin(a) * 1.5, 0, -Math.cos(a) * 1.5], name: "काँटा" }); }
    const lv = asm('leaves1', root, { title: "पत्तियाँ", sub: "धूप पकड़कर पौधे का भोजन बनाना" });
    for (const [y, s] of [[1.9, 1], [2.9, -1], [3.6, 1]]) { const m = part(lv, leaf, { pal: 'paper', tone: 'mid', pos: [x0 + s * 0.75, y, 0], rot: [0, 0, -s * 0.35], name: "पत्ती" }); m.scale.set(0.75, 0.12, 0.4); }
    const fl = asm('flower1', root, { title: "फूल", sub: "बीज बनाना, ताकि नए पौधे उग सकें" });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * Math.PI, m = part(fl, leaf, { pal: 'red', tone: 'hi', pos: [x0 + 0.45 * Math.cos(a), H + 0.05, 0.45 * Math.sin(a)], rot: [0, -a, 0], name: "पंखुड़ी" }); m.scale.set(0.45, 0.08, 0.22); }
    part(fl, ball, { pal: 'paper', tone: 'mid', pos: [x0, H + 0.12, 0], name: "फूल का बीच का हिस्सा" }).scale.setScalar(0.22);
    // water: in at a root tip, up the stem, out to a leaf
    const wg = asm('water1', root, { title: "जल", sub: "मिट्टी से, जड़ों और तने के रास्ते ऊपर" });
    const wp = path([...rootPaths[0]].reverse().concat([V(x0, 1.2, 0), V(x0, 2.8, 0), V(x0 - 0.8, 2.95, 0)]));
    const drops = [...Array(M.DROPS)].map((_, i) => ({ i, m: mover(wg, ball, { pal: 'blue', tone: 'hi', name: "जल" }) }));
    ups.push(c => drops.forEach(D => { const t = M.dropU(c, D.i); wp.at(t, D.m.position); D.m.position.z += 0.15; D.m.scale.setScalar(0.09 * ends(t, 0.1)); }));
    labels.push(mark('flower', () => V(x0 + 1.2, H + 0.4, 0), 'mark'), mark('leaf', () => V(x0 + 1.9, 1.9, 0), 'mark'), mark('stem', () => V(x0 - 0.7, 1.0, 0.3), 'mark'),
      mark('roots', () => V(x0 + 2.4, -2.0, 0.3), 'mark'), mark('thorn', () => V(x0 + 0.9, 0.6, 0.6), 'tick'));
  }

  // ---------- 6.2 inside an animal: brain, heart, lungs, stomach ----------
  {
    const x0 = ST.body, h = 7;
    const sk = asm('skin2', root, { title: "त्वचा", sub: "बाहरी परत: कीटाणुओं को बाहर और पानी को अंदर रखती है" });
    const body = pawn(sk, { pal: 'paper', h, name: "त्वचा" });
    body.position.set(x0, 0, 0);
    body.children.forEach(m => { m.material = ghost('paper', 0.3); m.userData.tone = m.userData.baseTone = 0.4; });
    const br = asm('brain2', root, { title: "मस्तिष्क", sub: "शरीर को नियंत्रित करना और ज्ञानेंद्रियों से मिली जानकारी को समझना" });
    part(br, ball, { pal: 'base', tone: 'mid', pos: [x0, h * 0.8, 0], name: "मस्तिष्क" }).scale.set(0.62, 0.48, 0.55);
    const lg = asm('lungs2', root, { title: "फेफड़े", sub: "हवा अंदर लेते हैं, ताकि रक्त ऑक्सीजन ले सके" });
    const lungs = [-1, 1].map(s => { const m = mover(lg, ball, { pal: 'blue', tone: 'mid', name: "फेफड़ा" }); m.position.set(x0 + s * 0.42, h * 0.48, -0.05); return m; });
    const ht = asm('heart2', root, { title: "हृदय", sub: "धड़कन-दर-धड़कन पूरे शरीर में रक्त पंप करता है" });
    const heart = mover(ht, ball, { pal: 'red', tone: 'hi', name: "हृदय" }); heart.position.set(x0 + 0.12, h * 0.44, 0.38);
    const st = asm('stomach2', root, { title: "आमाशय", sub: "भोजन को तोड़ना" });
    part(st, ball, { pal: 'base', tone: 'mid', pos: [x0 - 0.15, h * 0.3, 0.2], name: "आमाशय" }).scale.set(0.45, 0.32, 0.3);
    ground(sk, x0, 6, 3, { name: "फ़र्श" });
    ups.push(c => { const b = M.breath(c), k = M.beat(c);
      lungs.forEach(m => m.scale.set(0.34 + 0.06 * b, 0.6 + 0.1 * b, 0.32 + 0.05 * b));
      heart.scale.setScalar(0.25 * (1 + 0.22 * k)); });
    labels.push(mark('brain', () => V(x0 + 1.4, h * 0.82, 0), 'mark'), mark('lungs', () => V(x0 - 1.6, h * 0.5, 0), 'mark'),
      mark('heart', () => V(x0 + 1.5, h * 0.44, 0.4), 'mark'), mark('stomach', () => V(x0 - 1.5, h * 0.28, 0.2), 'mark'), mark('skin', () => V(x0 + 1.3, h * 0.15, 0), 'tick'));
  }

  // ---------- 6.3 seeing: lamp → apple → eye, then the room goes dark ----------
  {
    const x0 = ST.see, LAMP = V(x0 - 4.5, 4, 0), APPLE = V(x0, 1.0, 0), EYE = V(x0 + 4.5, 2.6, 0);
    const tb = asm('table3', root, { title: "सारणी", sub: "सेब इस पर रखा है" });
    ground(tb, x0, 12, 4, { name: "मेज़" });
    const lp = asm('lamp3', root, { title: "लैंप", sub: "अपनी रोशनी खुद देता है" });
    part(lp, cyl(0.06, 4, 10), { pal: 'dark', tone: 'mid', pos: [LAMP.x, 2, 0], name: "दीपक का स्टैंड" });
    part(lp, cyl(0.5, 0.1, 24), { pal: 'dark', tone: 'mid', pos: [LAMP.x, 0.05, 0], name: "दीपक का आधार" });
    const bulb = part(lp, ball, { pal: 'paper', tone: 'mid', pos: [LAMP.x, LAMP.y, 0], name: "बल्ब" }); bulb.scale.setScalar(0.4);
    const ON = shadeMat('glow'), OFF = shadeMat('paper');
    const ap = asm('apple3', root, { title: "सेब", sub: "कोई रोशनी नहीं बनाता: रोशनी उससे टकराकर लौटती है" });
    part(ap, ball, { pal: 'paper', tone: 'mid', pos: [APPLE.x, APPLE.y, 0], name: "सेब" }).scale.setScalar(0.9);
    part(ap, cyl(0.04, 0.4, 8), { pal: 'ink', tone: 'mid', pos: [APPLE.x, APPLE.y + 1, 0], name: "सेब का डंठल" });
    const ey = asm('eye3', root, { title: "आँख", sub: "सेब को तब देखता है जब उससे आई रोशनी आँख में पहुँचती है" });
    part(ey, ball, { pal: 'paper', tone: 'mid', pos: [EYE.x, EYE.y, 0], name: "आँख" }).scale.setScalar(0.7);
    part(ey, cyl(0.3, 0.06, 24), { pal: 'blue', tone: 'mid', pos: [EYE.x - 0.68, EYE.y, 0], rot: [0, 0, Math.PI / 2], name: "आइरिस" });
    part(ey, cyl(0.13, 0.08, 20), { pal: 'ink', tone: 'mid', pos: [EYE.x - 0.7, EYE.y, 0], rot: [0, 0, Math.PI / 2], name: "छात्र" });
    const lt = asm('light3', root, { title: "प्रकाश", sub: "दीपक से चली, सेब से टकराई, और आँख में पहुँची" });
    const legs = [[LAMP.clone(), APPLE.clone().add(V(-0.5, 0.6, 0))], [APPLE.clone().add(V(0.6, 0.6, 0)), EYE.clone().add(V(-0.75, 0, 0))]].map(([a, b]) => path([a, b]));
    legs.forEach(L => tube(lt, L.pts, { r: 0.02, pal: 'dark', tone: 'faint', name: "रोशनी का रास्ता" }));
    const dots = legs.flatMap((L, k) => [...Array(M.DOTS)].map((_, i) => ({ L, k, i, m: mover(lt, ball, { pal: 'red', tone: 'hi', name: "प्रकाश" }) })));
    const dk = asm('dark3', root, { title: "एक अँधेरा कमरा", sub: "कोई रोशनी नहीं: सेब से कुछ नहीं टकराता, इसलिए आँख को कुछ नहीं दिखता" });
    const shade = mover(dk, box(14, 7, 5, 0.05), { pal: 'ink', tone: 'faint', name: "अंधकार", mat: ghost('ink', 0.22) }); shade.position.set(x0, 3.4, 0);
    ups.push(c => { const on = M.lampOn(c);
      bulb.material = on ? ON : OFF; shade.visible = !on;
      // each leg's light only once light has had time to reach it, after the lamp comes on
      dots.forEach(D => { const t = M.lightU(c, D.i); D.L.at(t, D.m.position); D.m.scale.setScalar(on && M.U(c) > 0.02 + D.k * 0.05 ? 0.1 : 0.001); }); });
    labels.push(mark('lamp', () => V(LAMP.x, LAMP.y + 0.9, 0), 'mark'), mark('apple', () => V(APPLE.x, APPLE.y - 1.3, 1), 'mark'), mark('eye', () => V(EYE.x, EYE.y + 1.1, 0), 'mark'),
      mark("अँधेरा: कुछ नहीं दिखता", () => M.lampOn(now) ? null : V(x0, 5.2, 0), "vec red"));
  }

  // ---------- 6.4 senses, brain, response: catching a ball ----------
  {
    const x0 = ST.react, h = 4.4, P = V(x0 + 3, 0, 0);
    const kid = asm('kid4', root, { title: "एक बच्चा", sub: "महसूस करता है, सोचता है, फिर हिलता है" });
    pawn(kid, { pal: 'paper', h, pos: [P.x, 0, 0], name: "बच्चा" }).children.forEach(m => { m.material = ghost('paper', 0.45); });   // see-through, to show the message inside
    ground(kid, x0, 12, 4);
    const eyes = asm('eyes4', root, { title: "आँखें", sub: "आती हुई गेंद को महसूस करती हैं" });
    for (const z of [-0.2, 0.2]) part(eyes, ball, { pal: 'blue', tone: 'mid', pos: [P.x - h * 0.14, h * 0.8, z], name: "आँख" }).scale.setScalar(0.1);
    const arms = asm('arms4', root, { title: "बाँहें और हाथ", sub: "जब मस्तिष्क कहता है तब हिलते हैं" });
    const shoulders = [-0.45, 0.45].map(z => { const g = new THREE.Group(); g.position.set(P.x, h * 0.58, z); arms.add(g);
      part(g, box(0.18, 1.4, 0.18, 0.04), { pal: 'paper', tone: 'mid', pos: [0, -0.7, 0], name: "भुजा" }); return g; });
    const bt = asm('ball4', root, { title: "गेंद", sub: "बच्चे की ओर फेंकी गई" });
    const b = mover(bt, ball, { pal: 'paper', tone: 'hi', name: "गेंद" });
    const ng = asm('nerves4', root, { title: "संदेश", sub: "आँखों से मस्तिष्क तक, फिर मस्तिष्क से बाँहों तक" });
    const nerve = path([V(P.x - h * 0.13, h * 0.8, 0), V(P.x, h * 0.85, 0), V(P.x, h * 0.62, 0), V(P.x, h * 0.58, 0.45), V(P.x - 0.4, h * 0.45, 0.45)]);
    tube(ng, nerve.pts, { r: 0.025, pal: 'red', tone: 'lo', name: "तंत्रिका का रास्ता" });
    const sig = mover(ng, ball, { pal: 'red', tone: 'hi', name: "संदेश" });
    const HAND = V(P.x - 1.3, h * 0.6, 0), START = V(x0 - 5, 1.5, 0);
    ups.push(c => {
      const up = M.handsUp(c); shoulders.forEach(g => { g.rotation.z = -1.4 * up; });
      const u = M.ballU(c); b.position.lerpVectors(START, HAND, u); b.position.y += 2.2 * Math.sin(Math.PI * u); b.scale.setScalar(0.35 * ends(M.U(c), 0.04) + 0.001);
      const s = M.signal(c); sig.visible = s >= 0; if (s >= 0) nerve.at(s, sig.position); sig.scale.setScalar(0.12);
    });
    labels.push(mark('brain', () => V(P.x + 0.9, h * 0.95, 0), 'mark'), mark('eyes', () => V(P.x - 1.2, h * 0.95, 0), 'mark'),
      mark('message', () => M.signal(now) >= 0 ? V(P.x + 0.9, h * 0.62, 0.5) : null, "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
