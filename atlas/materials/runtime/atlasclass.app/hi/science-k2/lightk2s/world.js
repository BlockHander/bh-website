// The figure: one scene per idea along +x, the camera flying between them page by page. A drum hit with grains
// jumping on its skin, a plucked string shaking, a ball in a dark box lit by a flashlight, three sheets slid into a
// beam, a mirror turned to send a beam to a target, and a cup-and-string telephone beside a blinking flashlight.
// Colour code: red is the shaking thing or the light (the beam, the lit patch, the blinking lamp); blue the sound
// spreading out (rings). Every number comes from model.js.
import * as THREE from 'three';
import { ball, ground, stroke, setStroke, swarm, mark, live, mover, pop, rng, fadeMat, ghost, liveTube, V, TAU } from '../k2s.js';
import { part, box, cyl, xAxis, zAxis, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, string: 40, see: 80, block: 120, mirror: 160, phone: 200 };
const D2R = Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  // sound rings: n flat rings around c in the page's plane, growing outward while loud(t) > 0
  const rings = (parent, c, n, name) => {
    const rs = Array.from({ length: n }, () => { const m = mover(parent, new THREE.TorusGeometry(1, 0.035, 6, 64), { pal: 'blue', tone: 'mid', name, mat: fadeMat('blue', 0) }); m.position.copy(c); return m; });
    return (phase, loud) => rs.forEach((m, i) => { const k = M.frac(phase + i / n), s = 0.6 + k * 2.4; m.scale.set(s, s, 1); m.material.uniforms.uOpacity.value = loud * (1 - k) * 0.9; m.visible = loud > 0.02; });
  };
  // a flashlight lying along +x, its lens at `at`
  const torch = (parent, at, name = "टॉर्च") => {
    part(parent, xAxis(cyl(0.22, 1.3, 24)), { pal: 'dark', tone: 'mid', name, pos: [at.x - 0.85, at.y, at.z] });
    part(parent, xAxis(cyl(0.34, 0.4, 24, 0.24)), { pal: 'dark', tone: 'mid', name, pos: [at.x - 0.1, at.y, at.z] });
    return part(parent, xAxis(cyl(0.3, 0.04, 24)), { pal: 'paper', tone: 'mid', name: `${name}, लेंस`, pos: [at.x + 0.11, at.y, at.z] });
  };
  // a beam of light: a red rod from A to B (shown with opacity k)
  const beam = (parent, name = "प्रकाश की किरण") => { const m = stroke(parent, { r: 0.07, pal: 'red', tone: 'hi', name, mat: fadeMat('red', 1) }); return m; };
  const eye = (parent, at, name = "आँख") => {
    const g = new THREE.Group(); g.position.copy(at); parent.add(g);
    part(g, new THREE.SphereGeometry(0.4, 28, 18), { pal: 'paper', tone: 'mid', name }).scale.set(1, 0.6, 0.6);
    part(g, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'ink', tone: 'mid', name: `${name}, पुतली`, pos: [-0.3, 0, 0.1] });
    return g;
  };

  // ---------- opener: hit a drum, the skin shakes, grains jump, sound spreads ----------
  {
    const ox = ST.open, R = 1.6, top = 1.4;
    const dg = asm('drum0', root, { title: "एक ढोल", sub: `एक चक्कर में ${M.HITS0} बार चोट करती है; हर बार उसकी खाल काँपती है` });
    part(dg, cyl(R, top, 48), { pal: 'paper', tone: 'mid', name: "ड्रम", pos: [ox, top / 2, 0] });
    const skin = mover(dg, cyl(R * 0.98, 0.06, 48), { pal: 'red', tone: 'hi', name: "ढोल की खाल" }); skin.position.set(ox, top + 0.03, 0);
    const sg = asm('stick0', root, { title: "डंडी", sub: "छड़ी खाल पर चोट करती है" });
    const stick = new THREE.Group(); stick.position.set(ox + 2.6, top + 1.6, 0); sg.add(stick);
    const sm = part(stick, cyl(0.06, 2.2, 10), { pal: 'dark', tone: 'mid', name: "छड़ी", pos: [-1.0, 0, 0] }); sm.rotation.z = Math.PI / 2; sm.userData.home = null;
    part(stick, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'dark', tone: 'mid', name: "छड़ी", pos: [-2.1, 0, 0] }).userData.home = null;
    const gg = asm('grains0', root, { title: "चावल के दाने", sub: "खाल के काँपने पर वे उछलते हैं" });
    const N = 22, r = rng(5), spots = Array.from({ length: N }, () => { const a = r() * TAU, d = Math.sqrt(r()) * R * 0.8; return [Math.cos(a) * d, Math.sin(a) * d, 0.4 + r() * 0.6]; });
    const gr = swarm(gg, new THREE.SphereGeometry(0.07, 8, 6).scale(1.6, 1, 1), N, { pal: 'paper', name: "चावल के दाने" });
    const ring = rings(root, V(ox, top + 0.3, 0), 3, "चारों ओर फैलती ध्वनि");
    labels.push(live(() => V(ox, top + 3.3, 0), () => M.shake0(now) > 0.1 ? "काँपना: ध्वनि!" : "स्थिर: शांति", 'num'));
    ups.push(t => {
      const b = M.beat0(t), j = M.jump0(t);
      stick.rotation.z = b > 0.85 ? -(b - 0.85) / 0.15 * 0.45 : b < 0.05 ? -0.45 * (1 - b / 0.05) : 0;   // the stick comes down on the beat
      skin.scale.set(1, 1 + 4 * M.shake0(t) * Math.abs(Math.sin(TAU * 8 * b)), 1);
      spots.forEach(([x, z, h], i) => gr.place(i, ox + x, top + 0.1 + j * h * 1.2, z, 1)); gr.done();
      ring(b, M.shake0(t));
    });
  }

  // ---------- 4.1 a plucked string shakes; while it shakes, it sounds ----------
  {
    const ox = ST.string, L = 6, y = 1.6;
    const pg = asm('posts1', root, { title: "दो खंभे", sub: "वे डोरी को कसकर थामे रखते हैं" });
    ground(pg, ox - L / 2 - 1, ox + L / 2 + 1, { d: 2 });
    for (const sd of [-1, 1]) part(pg, box(0.3, y + 0.3, 0.3, 0.04), { pal: 'dark', tone: 'mid', name: "खंभा", pos: [ox + sd * L / 2, (y + 0.3) / 2, 0] });
    const sg = asm('string1', root, { title: "एक कसी हुई डोरी", sub: "छेड़ने पर: वह आगे-पीछे काँपती है" });
    const n = 40, geo = liveTube(n, 0.05, 8), sm = part(sg, geo, { pal: 'red', tone: 'hi', name: "डोरी" }); sm.userData.home = null;
    const pts = Array.from({ length: n + 1 }, () => V());
    const ring = rings(root, V(ox, y, -0.1), 3, "चारों ओर फैलती ध्वनि");
    labels.push(live(() => V(ox, y + 2.6, 0), () => M.sounding1(now) ? "काँपना: तुम्हें सुनाई देता है" : "स्थिर: कोई आवाज़ नहीं", 'num'));
    ups.push(t => {
      const a = M.swing1(t) * 0.5 + (M.U(t) < 0.1 ? 0.5 * M.pluck1(t) : 0);
      for (let i = 0; i <= n; i++) { const f = i / n; pts[i].set(ox - L / 2 + L * f, y + a * Math.sin(Math.PI * f), 0); }
      geo.update(pts);
      ring(M.frac(M.U(t) * 8), M.ring1(t));
    });
  }

  // ---------- 4.2 a ball in a dark box: you see it only when light shines on it ----------
  {
    const ox = ST.see, W = 4, Hh = 2.6, D = 2;
    const bx = asm('box2', root, { title: "एक बंद डिब्बा", sub: "अंदर कोई प्रकाश नहीं: वहाँ अँधेरा है" });
    part(bx, box(W, Hh, 0.1, 0.03), { pal: 'ink', tone: 'mid', name: "डिब्बे का पिछला हिस्सा", pos: [ox, Hh / 2, -D / 2] });
    part(bx, box(W, 0.1, D, 0.03), { pal: 'ink', tone: 'mid', name: "डिब्बे का फ़र्श", pos: [ox, 0, 0] });
    part(bx, box(W, 0.1, D, 0.03), { pal: 'ink', tone: 'mid', name: "झाँकने के छेद वाला ढक्कन", pos: [ox, Hh, 0], mat: ghost('ink', 0.3) });
    part(bx, box(0.1, Hh, D, 0.03), { pal: 'ink', tone: 'mid', name: "डिब्बे की बग़ल", pos: [ox + W / 2, Hh / 2, 0] });
    part(bx, box(0.1, 1.0, D, 0.03), { pal: 'ink', tone: 'mid', name: "छेद वाली बग़ल", pos: [ox - W / 2, 0.5, 0] }); part(bx, box(0.1, Hh - 1.6, D, 0.03), { pal: 'ink', tone: 'mid', name: "छेद वाली बग़ल", pos: [ox - W / 2, (Hh + 1.6) / 2, 0] });
    const bg = asm('ball2', root, { title: "एक गेंद", sub: "तुम उसे तभी देखते हो जब प्रकाश उससे टकराकर तुम्हारी आँख तक आता है" });
    const b = ball(bg, 0.55, { pal: 'paper', name: "गेंद", moving: false }); b.position.set(ox + 0.6, 0.6, 0);
    const lg = asm('light2', root, { title: "टॉर्च", sub: "उसकी रोशनी गेंद पर पड़ती है" });
    torch(lg, V(ox - W / 2 - 0.6, 1.3, 0));
    const ray = beam(lg), back = stroke(lg, { r: 0.04, pal: 'red', tone: 'hi', name: "आँख तक उछलता प्रकाश", mat: fadeMat('red', 1) });
    const e = eye(root, V(ox - 1.2, Hh + 1.7, 0.6), "तुम्हारी आँख");
    const dark = shadeMat('ink'), lit = shadeMat('paper');
    labels.push(live(() => V(ox + 2.6, Hh + 1.4, 0), () => M.on2(now) > 0.5 ? "रोशनी जली: तुम गेंद को देखते हो" : "अँधेरा: तुम्हें कुछ नहीं दिखता", 'num'));
    labels.push(mark("तुम्हारी आँख", e.position.clone().add(V(0, 0.6, 0))));
    ups.push(t => {
      const k = M.on2(t); b.material = k > 0.5 ? lit : dark;
      ray.material.uniforms.uOpacity.value = k; ray.visible = k > 0.02; if (ray.visible) setStroke(ray, V(ox - W / 2 + 0.2, 1.3, 0), V(ox + 0.6 - 0.5, 0.75, 0));
      back.material.uniforms.uOpacity.value = k; back.visible = k > 0.5; if (back.visible) setStroke(back, V(ox + 0.4, 1.05, 0.3), e.position.clone().add(V(0.2, -0.2, 0)));
    });
  }

  // ---------- 4.3 clear, cloudy, opaque: how much light gets through to the wall ----------
  {
    const ox = ST.block, y = 1.6;
    const lg = asm('torch3', root, { title: "टॉर्च", sub: "दीवार पर रोशनी डालना" });
    torch(lg, V(ox - 3.6, y, 0));
    const ray1 = beam(lg, "प्रकाश की किरण"), ray2 = beam(lg, "आर-पार निकलने वाला प्रकाश");
    const wg = asm('wall3', root, { title: "दीवार", sub: "जहाँ प्रकाश पड़ता है वहाँ एक चमकीला धब्बा" });
    part(wg, box(0.15, 3.6, 2.6, 0.04), { pal: 'board', tone: 'lo', name: "दीवार", pos: [ox + 3.6, 1.8, 0] });
    const spot = mover(wg, zAxis(cyl(0.6, 0.04, 40)).rotateZ(Math.PI / 2), { pal: 'red', tone: 'hi', name: "प्रकाश का धब्बा", mat: fadeMat('red', 1) }); spot.position.set(ox + 3.5, y, 0);
    const sg = asm('sheet3', root, { title: "किरण में एक चादर", sub: M.SHEETS3.map(s => `${s.name.toLowerCase()}: ${s.kind}`).join(' · ') });
    const mats = [ghost('paper', 0.25), ghost('paper', 0.75), shadeMat('dark')];
    const sheet = mover(sg, box(0.1, 2.2, 2.0, 0.02), { pal: 'paper', tone: 'mid', name: "चादर" });
    labels.push(live(() => V(ox, y + 2.6, 0), () => { const s = M.SHEETS3[M.which3(now)]; return M.slide3(now) > 0.9 ? `${s.name}: ${s.kind}` : ''; }, 'num'));
    labels.push(live(() => V(ox + 3.6, y + 2.3, 0), () => { const p = M.passNow3(now); return p > 0.9 ? 'bright' : p > 0.2 ? 'dim' : 'shadow'; }, "num red"));
    ups.push(t => {
      const i = M.which3(t), s = M.slide3(t), p = M.passNow3(t);
      sheet.material = mats[i]; sheet.userData.part = M.SHEETS3[i].name; sheet.position.set(ox, y + (1 - s) * 3.5, 0); sheet.visible = s > 0.02;
      setStroke(ray1, V(ox - 3.4, y, 0), V(s > 0.5 ? ox - 0.06 : ox + 3.45, y, 0));
      ray2.material.uniforms.uOpacity.value = p; ray2.visible = s > 0.5 && p > 0.05; if (ray2.visible) setStroke(ray2, V(ox + 0.06, y, 0), V(ox + 3.45, y, 0));
      spot.material.uniforms.uOpacity.value = 0.1 + 0.9 * p;
    });
  }

  // ---------- 4.4 a mirror turned to send the beam to a target ----------
  {
    const ox = ST.mirror, y = 1.2, mx = ox + 2.6, Lr = 5;
    const lg = asm('torch4', root, { title: "टॉर्च", sub: "दर्पण की ओर इशारा करता हुआ" });
    torch(lg, V(ox - 3.2, y, 0));
    const inn = beam(lg), out = beam(lg, "उछला हुआ प्रकाश");
    const mg = asm('mirror4', root, { title: "एक दर्पण", sub: "प्रकाश इससे उछलता है; प्रकाश को निशाने पर भेजने के लिए इसे घुमाओ" });
    const mir = new THREE.Group(); mir.position.set(mx, y, 0); mg.add(mir);
    part(mir, box(0.12, 1.8, 1.2, 0.02), { pal: 'paper', tone: 'hi', name: "दर्पण" }).userData.home = null;
    part(mir, box(0.1, 1.9, 1.3, 0.02), { pal: 'dark', tone: 'mid', name: "दर्पण का पिछला हिस्सा", pos: [0.1, 0, 0] }).userData.home = null;
    part(mg, box(0.4, y - 0.9, 0.4, 0.03), { pal: 'dark', tone: 'lo', name: "स्टैंड", pos: [mx + 0.2, (y - 0.9) / 2, 0] });
    const a2 = 2 * M.AIM4 * D2R, aimDir = V(-Math.cos(a2), -Math.sin(a2), 0), tgt = V(mx, y, 0).addScaledVector(aimDir, Lr);
    const tg = asm('target4', root, { title: "लक्ष्य", sub: `दर्पण ${-M.AIM4}° घुमाने पर उस तक पहुँचता है` });
    part(tg, zAxis(cyl(0.55, 0.1, 40)), { pal: 'paper', tone: 'mid', name: "लक्ष्य", pos: [tgt.x, tgt.y, -0.1] });
    const bull = part(tg, zAxis(cyl(0.25, 0.14, 32)), { pal: 'red', tone: 'hi', name: "निशाने का बीच", pos: [tgt.x, tgt.y, -0.05] });
    labels.push(live(() => V(ox + 0.4, y + 3.6, 0), () => M.onTarget4(now) ? "निशाने पर!" : `दर्पण ${Math.round(-M.TURN4(now))}° घुमाया गया`, 'num'));
    ups.push(t => {
      const th = M.TURN4(t) * D2R; mir.rotation.z = th;
      setStroke(inn, V(ox - 2.9, y, 0), V(mx - 0.08, y, 0));
      const dir = V(-Math.cos(2 * th), -Math.sin(2 * th), 0);
      setStroke(out, V(mx - 0.08, y, 0.02), V(mx, y, 0).addScaledVector(dir, Lr - 0.3).setZ(0.02));
      pop(bull, M.onTarget4(t) ? 1.15 : 1);
    });
  }

  // ---------- 4.5 talking far away: a cup-and-string telephone, and a flashlight blinking a message ----------
  {
    const ox = ST.phone, L = 7, yP = 2.6, yL = -0.4;
    const cg = asm('phone5', root, { title: "कप और डोरी वाला टेलीफ़ोन", sub: "तुम्हारी आवाज़ डोरी को काँपा देती है; यह कंपन ध्वनि को आगे ले जाता है" });
    for (const sd of [-1, 1]) { const m = part(cg, xAxis(new THREE.CylinderGeometry(0.45, 0.3, 0.8, 24, 1, true)), { pal: 'paper', tone: 'mid', name: sd < 0 ? "जिस कप में तुम बोलते हो" : "जिस कप से तुम्हारा दोस्त सुनता है", pos: [ox + sd * (L / 2 + 0.4), yP, 0] }); m.rotation.z = sd < 0 ? Math.PI : 0; m.material = (() => { const q = shadeMat('paper').clone(); q.side = THREE.DoubleSide; return q; })(); }
    const n = 50, geo = liveTube(n, 0.03, 6), sm = part(cg, geo, { pal: 'red', tone: 'hi', name: "डोरी" }); sm.userData.home = null;
    const pts = Array.from({ length: n + 1 }, () => V());
    const lg = asm('lamp5', root, { title: "टॉर्च का संकेत", sub: `${M.BLINKS5} बार जलना-बुझना: एक संदेश, जो दूर से दिख सकता है` });
    torch(lg, V(ox - L / 2, yL, 0));
    const lamp = mover(lg, new THREE.SphereGeometry(0.32, 24, 16), { pal: 'red', tone: 'hi', name: "रोशनी जली" }); lamp.position.set(ox - L / 2 + 0.2, yL, 0);
    const ray = beam(lg, "प्रकाश की झलक");
    eye(root, V(ox + L / 2 + 0.5, yL, 0), "दोस्त की आँख");
    labels.push(mark('talk', V(ox - L / 2 - 0.4, yP + 1.0, 0))); labels.push(mark('listen', V(ox + L / 2 + 0.4, yP + 1.0, 0)));
    labels.push(live(() => V(ox, yL - 1.2, 0), () => M.blinksSeen5(now) ? `blinks: ${M.blinksSeen5(now)}` : '', "num red"));
    ups.push(t => {
      const k = M.talk5(t);
      for (let i = 0; i <= n; i++) { const f = i / n; pts[i].set(ox - L / 2 + L * f, yP + k * 0.18 * Math.sin(TAU * (6 * f - 24 * M.U(t))) * Math.sin(Math.PI * f), 0); }
      geo.update(pts);
      const on = M.blink5(t); pop(lamp, on, 1); ray.visible = on > 0.5; if (ray.visible) setStroke(ray, V(ox - L / 2 + 0.5, yL, 0), V(ox + L / 2, yL, 0));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
