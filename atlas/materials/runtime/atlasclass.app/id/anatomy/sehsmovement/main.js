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
bidang sagital`; }
      case 'abduct': { const t = M.abductAt(s); return t.j.key === 'circum' ? "sirkumduksi bahu\ntangan menggambar lingkaran" : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'other': { const t = M.otherAt(s); return t.j.key === 'elev' ? `${t.verb}
pada gelang bahu` : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'squat': { const t = M.squatAt(s); return `pinggul ${Math.round(t.hip)}° · lutut ${Math.round(t.knee)}° · pergelangan kaki ${Math.round(t.ankle)}°
${t.down ? "turun: eksentrik" : "naik: konsentrik"}`; }
      case 'anthro': { const p = M.PCTS[M.cycle(s, 'anthro', M.PCTS.length).k]; return `persentil ke-${p}: ${f(M.statureAt(p), 1)} cm
rata-rata ${M.STAT.mean} cm, SD ${M.STAT.sd} cm (hipotetis)`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', 3).k]; return `${c.name.toLowerCase()}: ${c.order}\n${c.body}`; }
      case 'ma': { const x = M.fulcrumAt(M.U(s, 'ma')); return `lengan usaha ${f((M.BEAM.len - x) * M.BEAM.cm)} cm ÷ lengan beban ${f(x * M.BEAM.cm)} cm = KM ${f(M.maAt(x), 2)}
usaha ${f(M.effortAt(x), 1)} N untuk beban ${M.BEAM.load} N`; }
      case 'neck': return `${f(M.NECK_E, 1)} N × ${M.NECK.effort} cm = ${f(M.NECK_W, 1)} N × ${M.NECK.load} cm
KM ${f(M.NECK_MA)} · hipotetis`;
      case 'calf': return `${f(M.CALF_E, 1)} N × ${M.CALF.effort} cm = ${f(M.CALF_W)} N × ${M.CALF.load} cm
KM ${f(M.CALF_MA, 2)} · hipotetis`;
      case 'curl': return `siku ${Math.round(M.curlAt(M.U(s, 'curl')))}° · ${f(M.CURL_E)} N × ${M.CURL.effort} cm = ${f(M.CURL_W, 1)} N × ${M.CURL.load} cm
KM ${f(M.CURL_MA, 3)}; tangan bergerak ${f(M.CURL_SPEED, 2)} × lebih jauh`;
    }
    return '';
  },
});
