// Unit 8 of AP Art History: South, East, and Southeast Asia, 300 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} daripada ${M.UNIT.works} karya`; }
      case 'crown': return `kepingan emas dan jed, tinggi ${M.CROWN.cm} cm
abad kelima hingga keenam M`;
      case 'vases': return `porselin, kira-kira ${M.VASES.cm} cm setiap satu
bertarikh ${M.VASES.year}`;
      case 'sukju': return "dakwat dan warna di atas sutera\nkemungkinan 1455";
      case 'korin': return `setiap skrin ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% dibuka rata`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
biru Prusia, import`;
      case 'sanchi': return `${M.SANCHI.d} m lebar, ${M.SANCHI.h} m tinggi
dilalui ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% daripada keliling`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} daripada ${M.PARTS.length} bahagian terpasang
lebih ${M.n0(M.ARMY.figures)} figura kesemuanya`; }
      case 'dai': return `sutera berwarna, ${M.DAI.cm} cm panjang
dunia bawah · bumi · syurga`;
      case 'todaiji': return `dewan kira-kira ${M.TODAI.wide} m lebar (pertama: ${M.TODAI.wideOld} m)
Buddha kira-kira ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `ditahbiskan ${M.LAK.year} M
${i ? M.LAK.roofs[i - 1] : "pelantar"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
dakwat dan warna di atas sutera`;
      case 'nataraja': return "gangsa tuang, lilin hilang\nDinasti Chola, Tamil Nadu";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
dibaca ${Math.round(100 * M.scrollU(u))}%, dari kanan ke kiri`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} juta salinan
daripada kira-kira ${M.MAO.copies / 1e6} juta`;
      case 'longmen': return `Vairocana ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} gua dan ceruk`;
      case 'borobudur': { const v = M.climb(u); return `aras ${v.lvl + 2} daripada 9
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "dataran"}
menara tengah kira-kira ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
warna air, emas dan dakwat di atas kertas`;
      case 'taj': return `dibina ${M.TAJ.from}–${M.TAJ.to}
kira-kira ${M.TAJ.h} m hingga finial`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} daripada ${M.RYO.rocks} batu kelihatan
${h} tersembunyi dari tempat duduk ini`; }
    }
    return '';
  },
});
