// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const T = M.TREND;
startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? `कला के ${M.SITES.length} स्थान` : `${M.SITES[k].name}\n${M.SITES[k].where}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? `दृष्टिकोण: कला और शिल्प एक के रूप में, ${M.BAUHAUS.unity}` : p.b > 0.5 ? "प्रथा: कार्यशाला में सीखना" : `उत्पाद: एक ट्यूबुलर-स्टील कुर्सी, ${M.BAUHAUS.chair}`; }
      case 'chart': return `Vienna के ${M.SURVEY.n} युवा (काल्पनिक)
${M.SURVEY.rows[0][0]} ${M.SURVEY.rows[0][1]}% · ${M.SURVEY.rows[M.CHART_KEY][0]} ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'trend': return `निम्न: ${T.years[M.lowest()]}, ${T.v[M.lowest()]} हज़ार
${T.years[M.passed()]} में फिर ${T.years[0]} से ऊपर`;
      case 'article': { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return `वाक्य ${k + 1}: ${M.ARTICLE.roles[k][0]}
${M.ARTICLE.roles[k][1]}`; }
      case 'poem': { const k = M.turn(s, 'poem', 3).k; return `Rilke, Der Panther · छंद ${k + 1}
${M.POEM.roles[k][1]}`; }
      case 'poster': return "शीर्षक · ब्योरे · कार्रवाई का आह्वान\nAtlas के लिए लिखा गया";
      case 'rel': { const p = M.relU(M.U(s, 'rel')); return p.go > 0.5 ? `${M.REL.joined}
क्रिया अंत में जाती है` : `${M.REL.a}\n${M.REL.b}`; }
      case 'comp': { const k = M.turn(s, 'comp', M.COMP.rights.length).k; return `${M.COMP.sentences[k]}\n${M.COMP.en[k]}`; }
      case 'reg': { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return `${r.who} के लिए: ${r.form}
${r.de}`; }
      case 'research': return `${M.RESEARCH.sources.length} स्रोत → ${M.RESEARCH.factors.length} कारक
${M.RESEARCH.topic}`;
      case 'pres': { const f = M.presU(M.U(s, 'pres')); let k = -1; f.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PRES.talk} मिनट · ${M.PRES.points} अंक
${k < 0 ? 'prepare: ' + M.PRES.prep + ' minutes' : `${M.PRES.parts[k][0]}: ${M.PRES.parts[k][1]}`}`; }
      case 'inton': return M.tonU(M.U(s, 'inton')) > 0.5 ? `${M.TONE.forms[1]}
अंत में चढ़ता है: एक प्रश्न` : `${M.TONE.forms[0]}
अंत में गिरता है: एक कथन`;
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: ${w.syl[w.at]} पर बल
${w.why}`; }
    }
    return '';
  },
});
