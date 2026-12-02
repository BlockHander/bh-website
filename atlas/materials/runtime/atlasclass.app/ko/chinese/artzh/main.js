// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const R = M.VISITS.rows;
startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.siteNow(M.U(s, 'map')); return `세계유산 ${M.SITES.length}곳
${k < 0 ? "장소가 차례로 밝아진다" : `${M.SITES[k].en}: ${M.SITES[k].year}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 福到了, 복이 도착했다" : p.b > 0.5 ? "실천: 거꾸로 붙임" : "산물: 福과 종이 오리기"; }
      case 'bars': return `가장 적음: ${R[M.LOW][0]}, ${R[M.LOW][1]} ${M.VISITS.unit}
가장 많음: ${R[M.HIGH][0]}, ×${M.TIMES}`;
      case 'trend': return `${M.TREND.rows[0][1]}% → ${M.TREND.rows.at(-1)[1]}%
×${M.DOUBLE}: 翻了一番`;
      case 'talk': { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PARTS.length} parts\n${k < 0 ? "발표가 시작된다" : `${M.PARTS[k][0]}: ${M.PARTS[k][1]}`}`; }
      case 'link': { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return `${pinyin(l.py)}\n${l.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'shide': { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return `是 + ${e.focus} + 동사 + 的
${e.en}`; }
      case 'poem': return "운: 1, 2, 4행\n대구: 3행과 4행";
      case 'voice': { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return `${pinyin(M.POEM.py[0].split(' ')[k])}: 성조 ${M.LINE.tones[k]}
두 박, 그다음 세 박`; }
      case 'idiom': { const k = M.turn(s, 'idiom', 4).k; return `${pinyin(M.IDIOM.py[k])}: ${M.IDIOM.en[k]}\n${M.IDIOM.means}`; }
      case 'research': return `주장 ${M.RESEARCH.claims.length}개, 출처 ${M.RESEARCH.sources.length}개
모든 주장이 묶여 있다`;
      case 'rubric': { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return `${r[0]}: ${M.POINTS} 중 ${r[1]}
준비 ${M.PREP}분 · 발표 ${M.SPEAK}분`; }
      case 'frq': return `과제 ${M.FRQ.length}개 · 점수의 50%
말하기 ${M.FRQ[0].weight + M.FRQ[1].weight}% · 쓰기 ${M.FRQ[2].weight + M.FRQ[3].weight}%`;
    }
    return '';
  },
});
