// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `${M.ENGINE.strokes / M.RUN * 60} strokes a minute (shown)\n${r ? `British coal, ${r[0]}: about ${r[1]} million tons` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}: share of world manufacturing\nBritain ${pc(M.shareAt('uk', y))} · U.S. ${pc(M.shareAt('usa', y))}\nChina ${pc(M.shareAt('china', y))} · India ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? 'Egypt: Muhammad Ali’s state mills' : y >= M.MEIJI.y ? 'Japan: the Meiji state industrializes' : ' '}${y >= M.WITTE.transsib ? `\nTrans-Siberian: ${Math.round(100 * M.transsibU(y))}% built` : ''}`; }
      case 'capital': return 'capital: shareholders → exchange → company\nreturns: dividends back to the shareholders';
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}: legal week for ages 13–18, ${h ? `${h} hours` : 'no limit'}\n${M.strikeOut(c) > 0.5 ? 'the workers are out on strike' : 'the mill is running'}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}: Manchester, about ${Math.round(M.manchAt(y))},000 people`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
