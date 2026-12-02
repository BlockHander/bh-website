// Chapter 4: social psychology and personality, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} निर्णायक उत्तर समूह के साथ गए
अकेले में, ${pc(M.ASCH.alone)} से कम गलत`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "किसी और की व्याख्या: व्यक्ति" : "अपनी व्याख्या: परिस्थिति";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "निराशावादी: आंतरिक, स्थायी, व्यापक" : "आशावादी: बाहरी, अस्थायी, विशिष्ट"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `आपका वेतन $${M.COMP.you}k
उनका औसतन $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "अंतः-समूह: विविध\nपर-समूह: सब एक-जैसे दिखते हैं";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\nकितना आनंददायक, −5 से +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "केंद्रीय मार्ग: तर्कों को तौला जाता है\nबदलाव टिकता है" : "परिधीय मार्ग: संकेत\nबदलाव मिट जाता है";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.MIL.n} में से ${M.milLeft(v)} अब भी आज्ञा मान रहे`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\nदौरा खत्म होने से पहले मदद की";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `पक्ष में औसत: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
विपक्ष में औसत: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `आप ${a} · वे ${b} वर्ष
(काल्पनिक भुगतान)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "अपूर्ण आवश्यकताएँ"; }
      case 'triad': return "व्यक्ति ⇄ व्यवहार ⇄ पर्यावरण";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `उत्तेजन ${x.toFixed(1)} / 10
कठिन ${pc(M.ydPerf(x, M.YD.hard))} · आसान ${pc(M.ydPerf(x, M.YD.easy))} / सर्वोत्तम`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
