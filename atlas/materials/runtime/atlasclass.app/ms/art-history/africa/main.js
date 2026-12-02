// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} M
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} daripada ${M.UNIT.works} karya`; }
      case 'djenne': return `${M.monthOf(u)}
pelantar ${M.DJENNE.plat} m di atas pasar`;
      case 'benin': return `ketua ${Math.round(M.RANKS[0].h * 100)}%, pahlawan ${Math.round(M.RANKS[1].h * 100)}%
pengiring ${Math.round(M.RANKS[2].h * 100)}% daripada ketinggian`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "di sisinya, di atas bangkunya sendiri" : "turun dari langit"}
tidak pernah diduduki, tidak pernah di atas tanah`;
      case 'ndop': return `${M.NDOP.cm} cm
kepala kira-kira sepertiga daripada figura`;
      case 'nkisi': return `satu paku untuk setiap sumpah
${M.NKISI.cm} cm`;
      case 'pwo': return "wajah seorang wanita\nditarikan oleh seorang lelaki";
      case 'ikenga': return "tanduk: dorongan\npisau: tangan kanan";
      case 'aka': return "manik: kekayaan\ngajah dan harimau bintang: raja";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "topeng dan modelnya\nsebuah potret dalam persembahan";
      case 'sowei': return "dipakai oleh wanita\npemulaan Sande";
      case 'lukasa': return `manik ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} daripada ${M.LUKASA.stops}
dibaca dengan lantang, tidak pernah sama dua kali`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `dinding ${M.ZIMB.h} m tinggi, ${M.ZIMB.len} m panjang
menara ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
