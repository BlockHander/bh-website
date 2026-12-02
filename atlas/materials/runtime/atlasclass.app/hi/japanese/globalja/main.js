// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.SITES.length} प्राकृतिक विश्व धरोहर स्थल
${k < 0 ? "सूचीबद्ध होने के क्रम में चिह्नित" : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: もったいない" : p.b > 0.5 ? "व्यवहार: दोबारा उपयोग" : "उपज: 風呂敷"; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} वयस्क (काल्पनिक)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}% · थैलों पर शुल्क ${M.BAG} से`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `पंक्ति ${k + 1}: ${M.SPEAKERS[t.who].en}
${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : "समस्या · कारण · प्रयास · दृष्टिकोण"; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。
${c.en} के अनुसार`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}: ${l.ja}
से ${l.to}`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v} (${k.en})
सम्मानसूचक ${k.son} · विनम्रतासूचक ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : "より · のほうが · 一番"}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic}
जापान: ${M.COMPARE[k - 1].jp} · अमेरिका: ${M.COMPARE[k - 1].us}` : "जापान और अमेरिका, चार बिंदु"; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : "जापान और दुनिया"; }
      case 'qa': return `प्रश्न ${M.qaU(M.U(s, 'qa')).k + 1} में से ${M.QA.qs.length}
${M.QA.plays} बार सुना · उत्तर के लिए ${M.QA.seconds} s`;
    }
    return '';
  },
});
