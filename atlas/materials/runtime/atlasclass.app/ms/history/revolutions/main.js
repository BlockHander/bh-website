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
      case 'engine': { const r = M.coalShown(c); return `${M.ENGINE.strokes / M.RUN * 60} lejang seminit (ditunjukkan)
${r ? `Arang batu Britain, ${r[0]}: kira-kira ${r[1]} juta tan` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}: bahagian pembuatan dunia
Britain ${pc(M.shareAt('uk', y))} · A.S. ${pc(M.shareAt('usa', y))}
China ${pc(M.shareAt('china', y))} · India ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "Mesir: kilang-kilang negara Muhammad Ali" : y >= M.MEIJI.y ? "Jepun: kerajaan Meiji menjalankan perindustrian" : ' '}${y >= M.WITTE.transsib ? `
Trans-Siberia: ${Math.round(100 * M.transsibU(y))}% siap dibina` : ''}`; }
      case 'capital': return "modal: pemegang saham → bursa → syarikat\nulangan: dividen kembali kepada pemegang saham";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}: seminggu bekerja yang sah untuk umur 13–18, ${h ? `${h} hours` : "tanpa had"}
${M.strikeOut(c) > 0.5 ? "para pekerja sedang mogok" : "kilang sedang beroperasi"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}: Manchester, kira-kira ${Math.round(M.manchAt(y))},000 orang`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
