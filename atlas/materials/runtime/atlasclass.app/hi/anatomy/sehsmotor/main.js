// Chapter 13: motor learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ability': { const k = M.SKILLS[M.cycle(s, 'ability', M.SKILLS.length).k]; return `${k.name}
${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')} पर निर्भर`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "निवेश → प्रत्यक्षण → निर्णय → निर्गत\nफ़ीडबैक निवेश तक लौटता है";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
सरल RT ${f(M.rt(1), 2)} s`; }
      case 'memory': return `संवेदी: एक सेकंड से कम · STM: ${M.STM_ITEMS} ± 2 मद, 20–30 s
LTM: व्यावहारिक रूप से असीमित`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} सत्र: ${M.STAGES[M.stageOf(n)].name.toLowerCase()} अवस्था
प्रदर्शन अधिकतम का ${f(100 * M.perfAt(n))}% (उदाहरण)`; }
      case 'practice': return `सामूहिक ${M.total(M.MASSED)} min · वितरित ${M.DIST.blocks} × ${M.DIST.work} min
${M.DIST.rest} min के विश्राम के साथ (कुल ${M.total(M.DIST)} min)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR: ${f(100 * M.PUTT.short)} cm कम
KP: प्रहार के समय फलक ${M.PUTT.face}° खुला`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} प्रासंगिक संकेत गुज़रते हैं
${M.CUES.filter(c => !c.on).length} अप्रासंगिक संकेत छन जाते हैं`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
