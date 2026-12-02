// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `표준 중국어: ${M.PLACES.filter(p => p.official).length}곳에서 공용어
${k < 0 ? "장소가 차례로 밝아진다" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 왜 하는가" : p.b > 0.5 ? "관행: 무엇을 하는가" : "산물: 무엇을 만드는가"; }
      case 'read': return `목적: ${M.LETTER.main + 1}문장
세부 사항: ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}문장`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "목적이 먼저" : `${k + 1}단계: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `가족 ${M.SURVEY.n}곳(가상)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `${m.tone}성, 음높이 ${m.chao}` : "경성"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `표기 ${pinyin(e.py.join(' '))}
발음 ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "주어 · 시간 · 장소 · 누구와 · 동사";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
문장은 계속된다` : "그에 맞는 낱말이 없다\n설명하라"; }
      case 'qa': return `${M.QA.qs.length}문제 중 ${M.qaU(M.U(s, 'qa')).k + 1}번
${M.QA.plays}번 듣고 · 답하는 시간 ${M.QA.seconds}초`;
      case 'sets': return `${M.EXAM.sets}묶음 × ${M.EXAM.per}문제
듣기 ${M.EXAM.listening.n} · 읽기 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
