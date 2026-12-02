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
${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} dari ${M.UNIT.works} karya`; }
      case 'crown': return `lembaran emas dan giok, tinggi ${M.CROWN.cm} cm
abad kelima hingga keenam M`;
      case 'vases': return `porselen, masing-masing sekitar ${M.VASES.cm} cm
bertanggal ${M.VASES.year}`;
      case 'sukju': return "tinta dan warna pada sutra\nkemungkinan 1455";
      case 'korin': return `setiap layar ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% terbuka rata`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
biru Prusia, impor`;
      case 'sanchi': return `lebar ${M.SANCHI.d} m, tinggi ${M.SANCHI.h} m
berjalan ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% mengelilingi`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} dari ${M.PARTS.length} bagian terpasang
lebih dari ${M.n0(M.ARMY.figures)} figur seluruhnya`; }
      case 'dai': return `sutra berlukis, panjang ${M.DAI.cm} cm
alam bawah · bumi · surga`;
      case 'todaiji': return `aula selebar sekitar ${M.TODAI.wide} m (yang pertama: ${M.TODAI.wideOld} m)
Buddha sekitar ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `diresmikan ${M.LAK.year} M
${i ? M.LAK.roofs[i - 1] : "pelataran"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
tinta dan warna pada sutra`;
      case 'nataraja': return "perunggu cor, lilin hilang\ndinasti Chola, Tamil Nadu";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
dibaca ${Math.round(100 * M.scrollU(u))}%, dari kanan ke kiri`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} juta salinan
dari sekitar ${M.MAO.copies / 1e6} juta`;
      case 'longmen': return `Vairocana ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} gua dan relung`;
      case 'borobudur': { const v = M.climb(u); return `tingkat ${v.lvl + 2} dari 9
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "dataran"}
menara pusat sekitar ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
cat air, emas, dan tinta pada kertas`;
      case 'taj': return `dibangun ${M.TAJ.from}–${M.TAJ.to}
sekitar ${M.TAJ.h} m hingga puncak`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} dari ${M.RYO.rocks} batu terlihat
${h} tersembunyi dari tempat duduk ini`; }
    }
    return '';
  },
});
