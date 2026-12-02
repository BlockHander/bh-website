// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const lit = r => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'years': { const k = lit(M.yearsU(M.U(s, 'years'))); return `${M.YEARS.from}–${M.YEARS.to}\n${k < 0 ? "표지가 차례로 올라온다" : M.EVENTS[k].en}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 왜 하는가" : p.b > 0.5 ? "관행: 무엇을 하는가" : "산물: 무엇을 만드는가"; }
      case 'story': return `단서: ${M.STORY.clue.map(i => i + 1).join(', ')}문장
암시: ${M.STORY.infer + 1}문장`;
      case 'mail': return `답: ${M.MAIL.turn + 1}문장
${M.MAIL.soft.map(i => i + 1).join(' and ')}로 부드러워진다`;
      case 'chart': return `학생 ${M.SURVEY.n}명(가상)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'guide': { const k = lit(M.guideU(M.U(s, 'guide'))); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "요리가 먼저" : `${k + 1}단계: ${M.GUIDE.steps[k][1]}`}`; }
      case 'dance': return "광장무\n건강과 어울림 · 소음";
      case 'aspect': { const a = M.ASPECT.find(x => x.key === page.lit) ?? M.ASPECT[0]; return `${a.p} ${pinyin(a.py)}\n${a.name}`; }
      case 'compare': { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return `${c.form}\n${c.en}`; }
      case 'de': { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return `${pinyin(d.py)}\n${d.en}`; }
      case 'qa': return `${M.QA.qs.length}문제 중 ${M.qaU(M.U(s, 'qa')).k + 1}번
${M.QA.plays}번 듣고 · 답하는 시간 ${M.QA.seconds}초`;
      case 'speak': return `준비 ${M.SPEAK.prep}분 · 발표 ${M.SPEAK.talk}분
그다음 답 4개 × ${M.SPEAK.answer * 60}초`;
    }
    return '';
  },
});
