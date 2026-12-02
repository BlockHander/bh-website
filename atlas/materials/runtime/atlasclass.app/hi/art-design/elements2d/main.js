// Chapter 1: the elements of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}
बिंदु → रेखा → आकृति → वैल्यू`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
${M.ELEMENTS.length} तत्व · ${M.PRINCIPLES.length} सिद्धांत`; }
      case 'point': { const u = M.U(s, 'point'); return `पंक्ति: ${M.ROW_N} में से ${M.rowShown(u)} बिंदु · स्टिपल: ${M.STIP.n} में से ${M.stipShown(u)} बिंदु
एक क्षेत्र में अधिक बिंदु: अधिक गहरा स्वर`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `दबाव ${pc(M.pressure(x))}: अर्ध-चौड़ाई ${M.weightAt(x).toFixed(2)}
रेखा ${Math.round(a)}° पर: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `ज्यामितीय से जैविक की ओर ${pc(m)} रास्ता
केवल किनारा बदलता है`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "धनात्मक आकृति उठा ली गई\nरिक्त आकृति बची रही: वह भी एक आकृति है" : "धनात्मक और रिक्त आकृतियाँ\nहर किनारा साझा करती हैं";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} तल, अलग खींचे गए
सामने वाला बीच वाले को ढकता है, बीच वाला पीछे वाले को` : `${M.LAYERS.length} तल, समतल दबाए गए
एक चित्र-तल`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `प्रकाश ${t > 95 ? "ऊपर बाईं ओर" : t < 85 ? "ऊपर दाईं ओर" : 'above'} से
वैल्यू: चरण ${M.SPHERE.highlight} से ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `आकृति चरण ${M.CONTRAST.fig} · पृष्ठभूमि चरण ${g}
अंतर: पैमाने पर ${c}`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
${M.STEPS} में से चरण ${a}–${b}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "स्पर्श से अनुभव: सतह सचमुच उठती है" : "देखी हुई, छुई नहीं: सतह समतल है"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `गहरा अवकाश
संकेत: ${M.CUES.join(', ')}` : "उथला अवकाश\nकोई गहराई-संकेत नहीं: आकृतियाँ सतह पर बैठी हैं";
      case 'trans': return `सामने का तल ${pc(M.opAt(M.U(s, 'trans')))} अपारदर्शी
फ़िल्म: 1 शीट ${pc(M.cover(1))}, 2 ${pc(M.cover(2))}, 3 ${pc(M.cover(3))}`;
      case 'time': return `फ़्रेम ${M.FRAMES} में से ${M.cycle(s, 'time', M.FRAMES).k + 1}
निहित गति: ${M.GHOSTS} धुँधलाती पुनरावृत्तियाँ`;
    }
    return '';
  },
});
