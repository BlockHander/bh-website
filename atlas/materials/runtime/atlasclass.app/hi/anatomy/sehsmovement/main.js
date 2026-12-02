// Chapter 10: movement and levers, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'position': { const d = M.DIRS[M.cycle(s, 'position', M.DIRS.length).k]; return `${d.pair.join(' / ').toLowerCase()}\n${d.is}`; }
      case 'planes': { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return `${p.name.toLowerCase()} · ${p.axis}\n${p.ex}`; }
      case 'flex': { const t = M.flexAt(s); return `${t.j.joint}: ${t.verb} ${Math.round(Math.abs(t.ang))}°
सैजिटल तल`; }
      case 'abduct': { const t = M.abductAt(s); return t.j.key === 'circum' ? "कंधे का वृत्ताकार घुमाव\nहाथ एक वृत्त बनाता है" : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'other': { const t = M.otherAt(s); return t.j.key === 'elev' ? `${t.verb}
कंधे की मेखला का` : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'squat': { const t = M.squatAt(s); return `कूल्हा ${Math.round(t.hip)}° · घुटना ${Math.round(t.knee)}° · टखना ${Math.round(t.ankle)}°
${t.down ? "नीचे: उत्केंद्री" : "ऊपर: संकेंद्री"}`; }
      case 'anthro': { const p = M.PCTS[M.cycle(s, 'anthro', M.PCTS.length).k]; return `${p}वाँ शतमक: ${f(M.statureAt(p), 1)} cm
माध्य ${M.STAT.mean} cm, SD ${M.STAT.sd} cm (काल्पनिक)`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', 3).k]; return `${c.name.toLowerCase()}: ${c.order}\n${c.body}`; }
      case 'ma': { const x = M.fulcrumAt(M.U(s, 'ma')); return `प्रयास भुजा ${f((M.BEAM.len - x) * M.BEAM.cm)} cm ÷ भार भुजा ${f(x * M.BEAM.cm)} cm = MA ${f(M.maAt(x), 2)}
${M.BEAM.load} N के भार के लिए प्रयास ${f(M.effortAt(x), 1)} N`; }
      case 'neck': return `${f(M.NECK_E, 1)} N × ${M.NECK.effort} cm = ${f(M.NECK_W, 1)} N × ${M.NECK.load} cm
MA ${f(M.NECK_MA)} · काल्पनिक`;
      case 'calf': return `${f(M.CALF_E, 1)} N × ${M.CALF.effort} cm = ${f(M.CALF_W)} N × ${M.CALF.load} cm
MA ${f(M.CALF_MA, 2)} · काल्पनिक`;
      case 'curl': return `कोहनी ${Math.round(M.curlAt(M.U(s, 'curl')))}° · ${f(M.CURL_E)} N × ${M.CURL.effort} cm = ${f(M.CURL_W, 1)} N × ${M.CURL.load} cm
MA ${f(M.CURL_MA, 3)}; हाथ ${f(M.CURL_SPEED, 2)} × अधिक दूरी चलता है`;
    }
    return '';
  },
});
