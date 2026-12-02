// Chapter 4 of AP African American Studies: Movements and Debates, 1940s–2000s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),   // every run is 30 s: 0.8 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.worldYear(c), l = M.linkNow(y); return `${Math.round(y)} · merdeka sejak 1950: ${M.independentBy(y)}${l ? `\n${l.y}: ${l.what}` : ''}`; }
      case 'war': return `Pinjaman VA, 13 bandar Mississippi, ${M.LOANS.year}: ${n(M.loansShown(c))} daripada ${n(M.LOANS.total)}
kepada veteran kulit hitam: ${M.LOANS.black}`;
      case 'brown': { const y = M.brownYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'city': return "A “Best” · B “Still Desirable”\nC “Definitely Declining” · D “Hazardous”";
      case 'orgs': { const y = M.orgYear(c), r = M.REG.find(q => q.st === 'Miss.'); return `${Math.round(y)}
Mississippi, pendaftaran kulit hitam: ${r.before}% (1965) → ${r.after}% (1967)`; }
      case 'women': return `Boikot sekolah New York City, ${M.WOMEN.boycott}
${n(M.boycottShown(c) * M.BOYCOTT_PER)} daripada ${n(M.WOMEN.boycotters)} pelajar`;
      case 'songs': return M.callU(c) < 0.5 ? "seruan: pemimpin melaungkan baris ayat" : "sahutan: paduan suara menjawab";
      case 'power': { const r = M.rowNow(c); return `${r.name}
hak sivil: ${r.cr}
Kuasa Hitam: ${r.bp}`; }
      case 'inter': return M.meet(c) > 0.95 ? "bangsa × jantina × kelas: tempat ketiganya bertemu" : "bangsa, jantina, kelas";
      case 'data': return `median kekayaan keluarga, ${M.WEALTH.y}: $${n(M.WEALTH.black)} (Kulit Hitam), $${n(M.WEALTH.white)} (Kulit Putih)
Pegawai terpilih Kulit Hitam: ~${n(M.OFFICIALS[0][1])} (${M.OFFICIALS[0][0]}) → ~${n(M.OFFICIALS[1][1])} (${M.OFFICIALS[1][0]})`;
      case 'culture': { const y = M.musicYear(c), g = M.GENRES.filter(q => q.y <= y).pop(); return `${Math.round(y)}${g ? `\nnewest: ${g.name}` : ''}`; }
      case 'future': { const y = M.futureYear(c), e = M.sciAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
