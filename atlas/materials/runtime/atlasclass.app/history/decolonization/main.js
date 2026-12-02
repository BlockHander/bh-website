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
      case 'world': { const y = M.coverYear(c); return `${Math.floor(y)} · ${M.latest(M.MILESTONES, y)}\nstates on this map independent since 1945: ${NOW.free}`; }
      case 'emp': return `1945 · the empires at their widest, their rulers drained by the war\nthe UN’s founding members: ${M.WW2.unFounding}`;
      case 'bloc': { const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`; }
      case 'arms': { const y = M.armsYear(c); return `${Math.floor(y)} · warheads (estimates): US ${k(M.interp(M.WARHEADS.us, y))} · USSR ${k(M.interp(M.WARHEADS.su, y))}\n${M.latest(M.FIRSTS, y)}`; }
      case 'china': { const y = M.chinaYear(c); return `${M.monthOf(y)} · ${M.latest(M.CHINA_NOTES, y)}`; }
      case 'africa': { const y = M.afYear(c), e = M.afNow(y); return `${Math.floor(y)} · independent African states: ${M.afStates(y)}${e ? ` (latest: ${e.c}, ${e.y})` : ''}\nUN members: ${M.unAt(y)}`; }
      case 'part': { const y = M.partYear(c); return `${M.monthOf(y)} · ${M.latest(M.PART_NOTES, y)}`; }
      case 'salt': { const d = M.saltDay(c); return `${M.dateOf(Math.min(d, M.SALT.salt))} · ${d < M.SALT.arrive ? `the march, day ${Math.floor((d - M.SALT.start) * 365.25) + 1} of 24` : 'Gandhi picks up salt at Dandi'}\n${Math.round(M.SALT.km * M.saltU(d))} of ${M.SALT.km} km`; }
      case 'end': { const y = M.endYear(c); return `${M.monthOf(y)} · ${M.latest(M.END_NOTES, y)}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
