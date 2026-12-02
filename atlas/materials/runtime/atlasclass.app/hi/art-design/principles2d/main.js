// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "सजाई गई: एक केंद्र-बिंदु, एक लय, एक पदानुक्रम\nवही छह आकृतियाँ" : "बिखरी: कोई केंद्र-बिंदु नहीं, कोई समूह नहीं\nवही छह आकृतियाँ";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${M.UNI_N} टाइलों में से ${k} भिन्न
${M.uniZone(k)} (उदाहरणार्थ)`; }
      case 'sym': return `सममित: अक्ष के आर-पार प्रतिबिंबित
अरीय: ${M.RADIAL.n} दोहराव, ${M.RAD_STEP}° के अंतर पर`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `बायाँ ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · दायाँ ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (भार क्षेत्रफल से गिना गया)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `${m.name} से बल
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `${c.name} का विरोधाभास: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `आँख ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} सिर ऊँची
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · दर्शक ${M.VIEWER} in`;
      case 'fg': return `उलटने योग्य: ${M.fgSide(M.U(s, 'fg'))} आधा आकृति के रूप में पढ़ा जाता है
स्थिर · उलटने योग्य · संदिग्ध`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} बिखरी
संबंध: एक लाल रेखा दोनों कृतियों के आर-पार`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "नौ बराबर खंड: कोई पदानुक्रम नहीं" : l < 0 ? `${M.LEVELS.length} levels` : `स्तर ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `डैश वृत्त के ${pc(M.cloCover(M.U(s, 'closure')))} को ढकते हैं
आँख अंतराल पूरे करती है और रेखा का अनुसरण करती है`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `पोर्टफ़ोलियो ${p.key} (काल्पनिक): पंक्ति D का स्कोर ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
