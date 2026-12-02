// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · sekitar ${k(Math.round(M.trackAt(y) / 1000) * 1000)} mil rel kereta api`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} mil rel kereta api
ternak ke utara menuju stasiun pemuatan · tambang dan kota ledakan`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 juta (perkiraan)" : y >= M.BISON.y1 ? `sekitar 1,000 (hitungan ${M.BISON.y1})` : "menurun (tidak dihitung)";
        return `bison, ${yr(y)}: ${herd}
alotmen, ${yr(d)}: ${pct(M.dawesKeep(T('bison')))} dari reservasi masih dimiliki orang Indian${L ? ` (${L.left} dari ${L.total} bidang)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "menanam kapas" : u < 0.5 ? `dipetik: ${M.CROP.bales} bal` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} bal untuk pemilik tanah (separuh)` : u < 0.86 ? `${M.CROP.lien} bal untuk pedagang sebagai pelunasan gadai panen` : "tak tersisa apa pun: utang terbawa ke tahun berikutnya";
        return `${st}
Louisiana: ${k(M.LA_REG[0][1])} pemilih kulit hitam (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
Baja AS: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} juta ton, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: Standard Oil menyuling sekitar ${pct(M.stdShare(y))} minyak AS
Carnegie: satu pemilik dari bijih sampai rel`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} imigran
lama ${k(M.oldN(d))} · baru ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: dari Tiongkok ${k(M.CHN[d])} · dari Jepang ${k(M.JPN[d])}
Undang-Undang Pengucilan ${M.EXCL.y}; Hull House ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
mahasiswa: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `penghuni: ${M.tenN(T('tenement'))} (${M.TEN.floors} lantai × ${M.TEN.apts} apartemen)
Riis, ${M.RIIS.y}: tiga perempat warga New York tinggal di rumah susun`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `suara elektoral: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (224 untuk menang)
1 oz emas vs ${v.oz} oz perak: seimbang di sekitar ${Math.round(M.MARKET_RATIO)}, bukan ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
