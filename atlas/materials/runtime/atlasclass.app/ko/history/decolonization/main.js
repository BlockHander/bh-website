// Chapter 8 of AP World History: Cold War and decolonization, c. 1900–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x * 1000).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 13,   // open mid-run: Asia and most of Africa independent, Portugal's colonies not yet
  lookKeys: ['emp', 'bloc', 'end', 'salt'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // every run is 30 s; at 22 s each scene's clock is near its end, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.coverYear(c); return `${Math.floor(y)} · ${M.latest(M.MILESTONES, y)}
1945년 이후 독립한 이 지도의 국가: ${NOW.free}`; }
      case 'emp': return `1945 · 전쟁으로 지친 통치자들 아래 최대 판도에 이른 제국들
유엔 창립 회원국: ${M.WW2.unFounding}`;
      case 'bloc': { const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`; }
      case 'arms': { const y = M.armsYear(c); return `${Math.floor(y)} · 핵탄두(추정치): 미국 ${k(M.interp(M.WARHEADS.us, y))} · 소련 ${k(M.interp(M.WARHEADS.su, y))}
${M.latest(M.FIRSTS, y)}`; }
      case 'china': { const y = M.chinaYear(c); return `${M.monthOf(y)} · ${M.latest(M.CHINA_NOTES, y)}`; }
      case 'africa': { const y = M.afYear(c), e = M.afNow(y); return `${Math.floor(y)} · 독립한 아프리카 국가: ${M.afStates(y)}${e ? ` (최근: ${e.c}, ${e.y})` : ''}
유엔 회원국: ${M.unAt(y)}`; }
      case 'part': { const y = M.partYear(c); return `${M.monthOf(y)} · ${M.latest(M.PART_NOTES, y)}`; }
      case 'salt': { const d = M.saltDay(c); return `${M.dateOf(Math.min(d, M.SALT.salt))} · ${d < M.SALT.arrive ? `행진 ${Math.floor((d - M.SALT.start) * 365.25) + 1}일째 (총 24일)` : "간디가 단디에서 소금을 집어 들다"}
${Math.round(M.SALT.km * M.saltU(d))} / ${M.SALT.km} km`; }
      case 'end': { const y = M.endYear(c); return `${M.monthOf(y)} · ${M.latest(M.END_NOTES, y)}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
