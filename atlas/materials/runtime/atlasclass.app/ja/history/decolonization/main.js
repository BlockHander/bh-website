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
1945年以降に独立したこの地図上の国:${NOW.free}`; }
      case 'emp': return `1945年 · 帝国は最大の版図に達したが、その支配者は戦争で疲弊していた
国連の原加盟国:${M.WW2.unFounding}`;
      case 'bloc': { const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`; }
      case 'arms': { const y = M.armsYear(c); return `${Math.floor(y)} · 核弾頭数(推定):米${k(M.interp(M.WARHEADS.us, y))} · ソ連${k(M.interp(M.WARHEADS.su, y))}
${M.latest(M.FIRSTS, y)}`; }
      case 'china': { const y = M.chinaYear(c); return `${M.monthOf(y)} · ${M.latest(M.CHINA_NOTES, y)}`; }
      case 'africa': { const y = M.afYear(c), e = M.afNow(y); return `${Math.floor(y)} · アフリカの独立国:${M.afStates(y)}${e ? `(最新:${e.c}、${e.y})` : ''}
国連加盟国:${M.unAt(y)}`; }
      case 'part': { const y = M.partYear(c); return `${M.monthOf(y)} · ${M.latest(M.PART_NOTES, y)}`; }
      case 'salt': { const d = M.saltDay(c); return `${M.dateOf(Math.min(d, M.SALT.salt))} · ${d < M.SALT.arrive ? `行進${Math.floor((d - M.SALT.start) * 365.25) + 1}日目(全24日)` : "ガンディー、ダンディーで塩をつかむ"}
${M.SALT.km} kmのうち${Math.round(M.SALT.km * M.saltU(d))}`; }
      case 'end': { const y = M.endYear(c); return `${M.monthOf(y)} · ${M.latest(M.END_NOTES, y)}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
