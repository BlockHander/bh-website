// World History 6–7, chapter 2: Mesopotamia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 11 : clock }),   // 11 s: the canals running, Babylon on the map, a full tablet row
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { if (!(page.look.emp > 0.5)) return "दजला और फ़रात\nउपजाऊ अर्धचंद्र"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
लगभग ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `नदी पर वर्ष: ${M.yearStep(c)}`;
      case 'city': return `एक सुमेरी नगर-राज्य
उसके बीच में ${M.ZIG.tiers} मंज़िलों वाला जिगुरात`;
      case 'tablet': return page.lit === 'law' ? `लगभग ${M.HAMMURABI.laws} में से कानून ${M.lawNow(c).n}` : `दबाई गई कीलें: ${M.WEDGES} में से ${Math.max(0, M.pressed(c))}`;
      default: return '';
    }
  },
});
