// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
प्रेरक घटना (exigence) → लेखक → संदेश → श्रोता-वर्ग, संदर्भ में`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "प्रेरक घटना: एक घटना\nजिसका अभी उत्तर नहीं दिया गया" : "प्रेरक घटना लेखक तक पहुँचती है\nएक पाठ शुरू होता है";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `उद्देश्य ${M.AIMS.length} में से ${t.k + 1}: ${M.AIMS[t.k].name}
पिछले उद्देश्य पूरे हुए रहते हैं`; }
      case 'crowd': return page.look.appeal ? `${M.CROWD_N} में से ${M.SHARE} उस मूल्य को मानते हैं जिसकी अपील की गई
वे संदेश की ओर मुड़ते हैं` : `${M.GROUPS.length} समूहों में ${M.CROWD_N} लोग
साझा मूल्य और व्यक्तिगत मूल्य`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "यह टिकता है: संदेश पार हो जाता है" : "टिकने को कुछ नहीं: यह गिर जाता है"}`; }
      case 'two': return `एक दावा
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "और फिर से";
      case 'objection': { const k = M.objAt(s).k; return `आपत्ति ${M.OBJ.n} में से ${k + 1}: “${M.OBJECTIONS[k]}”
उत्तर: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `आज़माया जा रहा (${M.CANDS[i]})
${i === M.FIT_KEY ? "उद्देश्य और श्रोता-वर्ग के अनुकूल" : "एक अच्छा वाक्य, गलत काम के लिए"}`; }
    }
    return '';
  },
});
