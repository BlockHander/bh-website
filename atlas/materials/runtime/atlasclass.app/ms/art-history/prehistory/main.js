// Unit 1 of AP Art History: global prehistory, 30,000–500 BCE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
skala log: tahun sebelum kini`;
      case 'strata': return `${M.SLABS} papak bercat
lapisan bertarikh ${M.STRATA[2].bp}`;
      case 'ambum': return `grauwake, kira-kira ${M.AMBUM.cm} cm
k. 1500 SM`;
      case 'tlatilco': return "seramik, dibuat dengan tangan\n1200–900 SM";
      case 'sacrum': return "tulang camelid yang telah pupus\n14,000–7000 SM";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "Sahara hijau" : 'desert'}`; }
      case 'beaker': return `${M.BEAKER.h} cm tinggi, ${M.BEAKER.d} cm lebar
4200–3500 SM`;
      case 'stele': return "batu pasir\nmilenium keempat SM";
      case 'cong': return `jed: Mohs ${M.CONG.mohsJade}
besi: Mohs ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} daripada ${M.LAPITA.length} tempat dicapai`;
      case 'lascaux': return `aurochs terbesar kira-kira ${M.LASCAUX.bull} m
15,000–13,000 SM`;
      case 'henge': return `${M.monthOf(u)}: matahari terbit pada ${Math.round(M.sunBearing(u))}°
paksi ${M.HENGE.axis}°`;
    }
    return '';
  },
});
