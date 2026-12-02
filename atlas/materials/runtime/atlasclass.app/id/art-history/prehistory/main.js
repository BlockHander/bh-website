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
skala logaritmik: tahun sebelum sekarang`;
      case 'strata': return `${M.SLABS} lempeng bercat
lapisan berusia ${M.STRATA[2].bp}`;
      case 'ambum': return `greywacke, sekitar ${M.AMBUM.cm} cm
c. 1500 SM`;
      case 'tlatilco': return "keramik, dibuat dengan tangan\n1200–900 SM";
      case 'sacrum': return "tulang unta yang telah punah\n14,000–7000 SM";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "Sahara hijau" : 'desert'}`; }
      case 'beaker': return `tinggi ${M.BEAKER.h} cm, lebar ${M.BEAKER.d} cm
4200–3500 SM`;
      case 'stele': return "batu pasir\nmilenium keempat SM";
      case 'cong': return `giok: Mohs ${M.CONG.mohsJade}
besi: Mohs ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} dari ${M.LAPITA.length} tempat tercapai`;
      case 'lascaux': return `aurochs terbesar sekitar ${M.LASCAUX.bull} m
15,000–13,000 SM`;
      case 'henge': return `${M.monthOf(u)}: matahari terbit pada ${Math.round(M.sunBearing(u))}°
sumbu ${M.HENGE.axis}°`;
    }
    return '';
  },
});
