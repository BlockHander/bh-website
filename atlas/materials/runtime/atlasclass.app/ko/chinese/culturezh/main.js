// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `하나의 언어, 두 가지 문자
${k < 0 ? "장소가 차례로 밝아진다" : `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].script}`}`; }
      case 'build': { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return `${c.glosses.join(' + ')}\n= ${pinyin(c.py)}, ${c.en}`; }
      case 'sound': { const r = M.QING.rows[M.turn(s, 'sound', M.QING.rows.length).k]; return `${r.radEn} + qing
= ${pinyin(r.py)}, ${r.en}`; }
      case 'simp': { const r = M.SIMP[M.simpU(M.U(s, 'simp')).k]; return `${r.en}: ${r.trad} → ${r.simp}\n${r.eg.map(e => `${e[0]} → ${e[1]}`).join(' · ')}`; }
      case 'read': return page.lit === 'ad' ? `독자: ${M.AD.audience.map(i => i + 1).join(' and ')}행
${M.AD.ages[0]}–${M.AD.ages[1]}세` : `다른 견해: ${M.COLUMN.other[0] + 1}문장
글쓴이의 견해: ${M.COLUMN.own[0] + 1}–${M.COLUMN.own.at(-1) + 1}`;
      case 'door': return M.doorU(M.U(s, 'door')).fu > 0.5 ? "福倒了 → 福到了\ndào = dào" : "양쪽의 대련\n위의 가로 족자";
      case 'input': return `입력: ${M.INPUT.py}
선택: ${M.INPUT.cands[M.INPUT.want]}(${M.INPUT.word})`;
      case 'register': { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return `to ${r.to}\n${r.formal ? "您: 공손한 말" : "你: 평범한 말"}`; }
      case 'idiom': { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'punct': { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return `${pinyin(m[1])}\n${m[2]}`; }
      case 'email': return `${M.EMAIL.length} parts\n${M.EMAIL.map(e => e.part).join(' · ')}`;
      case 'write': return `둘 합쳐 ${M.WRITING.minutes}분
${M.WRITING.story.points} + ${M.WRITING.email.points}점`;
    }
    return '';
  },
});
